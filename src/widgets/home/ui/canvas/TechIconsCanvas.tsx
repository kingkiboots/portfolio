"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { clamp01, lerp } from "@/shared/lib/motion";
import { PALETTE } from "@/shared/lib/palette";
import type { ToolkitGroup } from "../../model/toolkit-groups";

/** 텍스처 한 장의 크기(px). 위에 아이콘 타일, 아래에 이름(최대 두 줄) */
const TEX_W = 384;
const TEX_H = 480;
const TILE = 232;
/** 이름 글자 크기(텍스처 px). 화면에서는 1440에서 약 20px, 1024에서 약 15px이 된다 */
const LABEL_PX = 46;
/** 화면에서의 폭(px, 깊이 0 기준): 화면 폭의 12%, 132~176px */
const spriteWidth = (viewportPx: number) =>
  Math.min(176, Math.max(132, viewportPx * 0.12));

/** 묶음 구분색의 테두리 (app/globals.css의 --tone / --tone-edge와 같은 값) */
const TONE_EDGE: Record<ToolkitGroup["tone"], string> = {
  front: "#2f5bff",
  build: "#18a9b8",
  quality: "#f0b23e",
  etc: "#8b877a",
};

function backOut(t: number, overshoot = 1.70158) {
  const u = t - 1;
  return 1 + (overshoot + 1) * u * u * u + overshoot * u * u;
}

/** 윗줄·아랫줄의 높이(화면 반높이 대비)와 깊이. 윗줄은 조금 뒤, 아랫줄은 조금 앞이다 */
const HIGH = { y: 0.5, z: -0.45 };
const LOW = { y: 0.23, z: 0.35 };

/**
 * 열린 폴더의 아이콘 자리: 전체 폭에 고르게 놓되 한 칸씩 위아래로 엇갈리고, 양 끝으로 갈수록 조금 내려오는 완만한 아치를 그린다
 * (가운데 위는 내비가 있어 더 올리지 않고, 양 끝 아래는 폴더가 없어 비어 있다).
 * 깊이 차이는 작게 둔다(이름 글자가 원근 때문에 못 읽을 만큼 작아지지 않게).
 * 묶음마다 높은 줄에서 시작할지 낮은 줄에서 시작할지를 바꿔 같은 모양이 반복되지 않게 한다.
 */
function scatter(count: number, groupIndex: number) {
  // 항목이 적으면 가운데로 모아 간격이 휑하지 않게 한다
  const spread = count >= 6 ? 0.82 : 0.2 + count * 0.1;
  return Array.from({ length: count }, (_, k) => {
    const x = count > 1 ? -spread + (2 * spread * k) / (count - 1) : 0;
    const row = (k + groupIndex) % 2 === 0 ? HIGH : LOW;
    const droop = (x / 0.82) ** 2 * 0.09;
    return { x, y: row.y - droop, z: row.z };
  });
}

function wrapLabel(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  if (ctx.measureText(text).width <= maxWidth) return [text];
  const words = text.split(/(?<=[\s-])/);
  const lines: string[] = [];
  let line = "";
  words.forEach((word) => {
    if (line && ctx.measureText(line + word).width > maxWidth) {
      lines.push(line.trim());
      line = word;
    } else {
      line += word;
    }
  });
  if (line) lines.push(line.trim());
  return lines.slice(0, 2);
}

/** 아이콘 타일과 이름을 2D 캔버스에 그려 텍스처로 만든다 */
function createIconTexture(
  item: ToolkitGroup["items"][number],
  edge: string,
  fontFamily: string,
) {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const left = (TEX_W - TILE) / 2;
  const top = 24;
  const radius = 56;

  // 타일: 흰 둥근 사각형 + 부드러운 그림자 + 묶음 색 테두리
  ctx.save();
  ctx.shadowColor = "rgba(42, 45, 52, 0.28)";
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = PALETTE.white;
  ctx.beginPath();
  ctx.roundRect(left, top, TILE, TILE, radius);
  ctx.fill();
  ctx.restore();
  ctx.lineWidth = 5;
  ctx.strokeStyle = edge;
  ctx.beginPath();
  ctx.roundRect(left, top, TILE, TILE, radius);
  ctx.stroke();

  // 아이콘: 24 격자의 path를 타일 가운데에 키워 그린다
  const iconSize = 124;
  const scale = iconSize / 24;
  ctx.save();
  ctx.translate(left + (TILE - iconSize) / 2, top + (TILE - iconSize) / 2);
  ctx.scale(scale, scale);
  const path = new Path2D(item.icon.path);
  if (item.icon.kind === "brand") {
    ctx.fillStyle = item.icon.hex;
    ctx.fill(path);
  } else {
    ctx.strokeStyle = PALETTE.slate;
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke(path);
  }
  ctx.restore();

  // 이름
  ctx.font = `600 ${LABEL_PX}px ${fontFamily}`;
  ctx.fillStyle = PALETTE.slate;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  wrapLabel(ctx, item.name, TEX_W - 16).forEach((line, index) => {
    ctx.fillText(line, TEX_W / 2, top + TILE + 30 + index * (LABEL_PX + 8));
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export interface TechIconsCanvasProps {
  groups: ToolkitGroup[];
  /** 묶음별 열린 정도(0~1). 스크롤 연출이 매 프레임 채운다 */
  opensRef: RefObject<number[]>;
  /** 묶음별 폴더 가운데의 화면 좌표(px, 무대 기준). 아이콘이 여기서 튀어나온다 */
  originsRef: RefObject<Array<{ x: number; y: number }>>;
  onReady: () => void;
}

interface SpriteSpec {
  groupIndex: number;
  order: number;
  target: { x: number; y: number; z: number };
  phase: number;
  texture: THREE.Texture | null;
}

function IconField({ groups, opensRef, originsRef, onReady }: TechIconsCanvasProps) {
  const spriteRefs = useRef<(THREE.Sprite | null)[]>([]);
  const invalidate = useThree((state) => state.invalidate);

  const specs = useMemo<SpriteSpec[]>(() => {
    const fontFamily = getComputedStyle(document.body).fontFamily;
    return groups.flatMap((group, groupIndex) => {
      const slots = scatter(group.items.length, groupIndex);
      return group.items.map((item, itemIndex) => ({
        groupIndex,
        order: itemIndex,
        target: slots[itemIndex],
        phase: groupIndex * 1.7 + itemIndex * 0.9,
        texture: createIconTexture(item, TONE_EDGE[group.tone], fontFamily),
      }));
    });
  }, [groups]);

  useEffect(() => {
    onReady();
    invalidate();
    return () => specs.forEach((spec) => spec.texture?.dispose());
  }, [specs, onReady, invalidate]);

  useFrame(({ viewport, size, clock }) => {
    const time = clock.elapsedTime;
    const unit = viewport.height / size.height; // px → 월드 단위 (깊이 0 기준)
    specs.forEach((spec, index) => {
      const sprite = spriteRefs.current[index];
      if (!sprite) return;
      const open = opensRef.current[spec.groupIndex] ?? 0;
      const raw = clamp01((open * 1.7 - spec.order * 0.08) / 0.8);
      sprite.visible = raw > 0;
      if (!sprite.visible) return;

      const travel = 1 - Math.pow(1 - raw, 3);
      const pop = Math.max(0, backOut(raw, 2.2));
      const origin = originsRef.current[spec.groupIndex] ?? {
        x: size.width / 2,
        y: size.height,
      };
      const originX = (origin.x / size.width - 0.5) * viewport.width;
      const originY = (0.5 - origin.y / size.height) * viewport.height;
      const targetX = spec.target.x * (viewport.width / 2);
      const targetY = spec.target.y * (viewport.height / 2);
      // 잔잔한 부유: 자리마다 박자가 다르다
      const floatX = Math.cos(time * 0.5 + spec.phase) * 0.035 * raw;
      const floatY = Math.sin(time * 0.7 + spec.phase) * 0.06 * raw;

      sprite.position.set(
        lerp(originX, targetX, travel) + floatX,
        lerp(originY, targetY, travel) + floatY,
        spec.target.z * travel,
      );
      const width = spriteWidth(size.width) * unit * pop;
      sprite.scale.set(width, width * (TEX_H / TEX_W), 1);
      const material = sprite.material;
      material.opacity = clamp01(raw * 3);
      material.rotation = Math.sin(time * 0.4 + spec.phase) * 0.03 * raw;
    });
  });

  return (
    <>
      {specs.map((spec, index) => (
        <sprite
          key={index}
          ref={(node) => {
            spriteRefs.current[index] = node;
          }}
          visible={false}
        >
          <spriteMaterial
            map={spec.texture}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </sprite>
      ))}
    </>
  );
}

/**
 * 기술 섹션 위쪽 공간 전체에 흩어지는 아이콘(텍스처 스프라이트).
 * 열린 폴더의 아이콘만 폴더에서 튀어나와 폭 전체에 높이와 깊이를 달리해 자리 잡고, 잔잔히 떠 있는다.
 * 장식 층이다: 같은 목록이 DOM(.fo-items)에 있어 보조기술은 그쪽을 읽는다.
 */
export default function TechIconsCanvas(props: TechIconsCanvasProps) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 30 }}
      gl={{ alpha: true, antialias: true }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <IconField {...props} />
    </Canvas>
  );
}
