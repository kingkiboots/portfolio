"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import {
  clamp01,
  easeInOut,
  easeOut,
  lerp,
  range,
} from "@/shared/lib/motion";
import { PALETTE } from "@/shared/lib/palette";
import { heroLayers, heroSpread, heroTilt } from "../../model/hero-layers";
import {
  getIntroState,
  INTRO_TIMING,
  subscribeIntro,
} from "../../model/intro-state";

const PLATE_W = 1.6;
const PLATE_H = 1;
const PLATE_T = 0.03;
const STACK_GAP = 0.034;
const SPREAD_GAP = 0.4;
const PLATE_COUNT = heroLayers.length;
/** 포인터 기울임 최대 각도(라디안, 약 3.5도) */
const POINTER_TILT_MAX = 0.08;

/** 인트로 1~2단계: 화면 가운데에 비스듬히 쌓인 자세 */
const INTRO_POSE = {
  posXRatio: 0,
  posYRatio: 0.02,
  rotX: -0.54,
  rotY: -0.18,
  rotZ: 0.24,
  widthShare: 0.34,
  heightShare: 0.42,
  glassOpacity: 0.46,
};

/** 히어로 기본(p=0) 자세 */
const HERO_REST_POSE = {
  posXRatio: 0.17,
  posYRatio: 0.13,
  rotX: 0,
  rotY: 0,
  rotZ: 0,
  widthShare: 0.31,
  heightShare: 0.36,
  glassOpacity: 0.3,
};

interface PoseSnapshot {
  posXRatio: number;
  posYRatio: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  widthShare: number;
  heightShare: number;
  glassOpacity: number;
}

export interface PointerTilt {
  targetX: number;
  targetY: number;
  x: number;
  y: number;
}
/** 라벨 사이 최소 세로 간격(px). 라벨은 최대 3줄 */
const LABEL_MIN_GAP = 104;

interface Part {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  opacity: number;
}

const row = (y: number, opacity: number): Part => ({
  x: 0.15,
  y,
  w: 1.18,
  h: 0.05,
  color: PALETTE.slate,
  opacity,
});

/**
 * 판마다 자기 레이어의 화면 조각만 가진다. 겹쳐서 정면으로 보면 관리자 화면 한 장이 된다.
 * heroLayers와 같은 순서(위 → 아래).
 */
const PLATE_PARTS: Part[][] = [
  // 공유 컴포넌트: 검색 필드와 버튼
  [
    { x: -0.29, y: 0.14, w: 0.3, h: 0.08, color: PALETTE.white, opacity: 0.96 },
    { x: 0.05, y: 0.14, w: 0.3, h: 0.08, color: PALETTE.white, opacity: 0.96 },
    { x: 0.66, y: 0.14, w: 0.16, h: 0.08, color: PALETTE.accent, opacity: 1 },
  ],
  // 데이터: 표의 머리행과 행
  [
    row(0.02, 0.6),
    row(-0.07, 0.26),
    row(-0.16, 0.16),
    row(-0.25, 0.26),
    row(-0.34, 0.16),
    row(-0.43, 0.26),
  ],
  // 라우팅과 탭: MDI 탭 줄
  [
    { x: -0.34, y: 0.28, w: 0.2, h: 0.07, color: PALETTE.accent, opacity: 1 },
    { x: -0.12, y: 0.28, w: 0.2, h: 0.07, color: PALETTE.slate, opacity: 0.35 },
    { x: 0.1, y: 0.28, w: 0.2, h: 0.07, color: PALETTE.slate, opacity: 0.35 },
  ],
  // 앱 셸: 헤더와 사이드바
  [
    { x: 0, y: 0.42, w: 1.52, h: 0.09, color: PALETTE.slate, opacity: 0.95 },
    { x: -0.63, y: -0.07, w: 0.26, h: 0.78, color: PALETTE.slate, opacity: 0.85 },
  ],
];

function createPlateGeometry() {
  const r = 0.07;
  const w = PLATE_W / 2;
  const h = PLATE_H / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(w, h - r);
  shape.absarc(w - r, h - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-w + r, h);
  shape.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-w, -h + r);
  shape.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: PLATE_T,
    bevelEnabled: false,
    curveSegments: 8,
  });
  geometry.translate(0, 0, -PLATE_T / 2);
  return geometry;
}

export interface HeroPlatesCanvasProps {
  /** 히어로 스크롤 진행도 0~1 */
  progressRef: RefObject<number>;
  /** 레이어 라벨 DOM. 판의 화면 좌표에 맞춰 transform을 써 준다 */
  labelEls: RefObject<(HTMLElement | null)[]>;
  /** 진행도가 바뀔 때 바깥에서 한 프레임을 요청하는 함수를 받아 간다 */
  invalidateRef: RefObject<(() => void) | null>;
  /** 포인터 기울임 목표·현재 값(-1~1). 없으면 기울이지 않는다 */
  pointerRef?: RefObject<PointerTilt>;
  onReady: () => void;
}

function PlateStack({
  progressRef,
  labelEls,
  invalidateRef,
  pointerRef,
  onReady,
}: HeroPlatesCanvasProps) {
  const groupRef = useRef<THREE.Group>(null);
  const plateRefs = useRef<(THREE.Group | null)[]>([]);
  const glassRefs = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);
  const partMatRefs = useRef<(THREE.MeshBasicMaterial | null)[][]>(
    PLATE_PARTS.map(() => []),
  );
  const lastPoseRef = useRef<PoseSnapshot>({ ...INTRO_POSE });
  const skipFromRef = useRef<PoseSnapshot>({ ...INTRO_POSE });
  const skipCapturedAtRef = useRef<number>(-1);
  const invalidate = useThree((state) => state.invalidate);
  const geometry = useMemo(createPlateGeometry, []);
  const anchor = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    onReady();
    const unsub = subscribeIntro(() => invalidate());
    return () => {
      unsub();
      invalidateRef.current = null;
    };
  }, [invalidate, invalidateRef, onReady]);

  useFrame(({ viewport, size, camera }) => {
    const group = groupRef.current;
    if (!group) return;

    const intro = getIntroState();
    const inIntro3d =
      intro.mode === "3d" &&
      intro.phase !== "idle" &&
      intro.phase !== "done";

    if (inIntro3d) {
      const now = performance.now();
      const elapsed = Math.max(0, now - intro.phaseStartedAt);
      let pose: PoseSnapshot = INTRO_POSE;

      if (intro.phase === "waiting") {
        pose = INTRO_POSE;
        plateRefs.current.forEach((plate, index) => {
          if (!plate) return;
          const order = PLATE_COUNT - 1 - index;
          plate.position.set(0, 0.42, order * STACK_GAP + 1.15);
          const glass = glassRefs.current[index];
          if (glass) glass.opacity = 0;
          partMatRefs.current[index]?.forEach((mat) => {
            if (mat) mat.opacity = 0;
          });
        });
      } else if (intro.phase === "stacking") {
        const t = clamp01(elapsed / INTRO_TIMING.stackMs);
        pose = INTRO_POSE;
        plateRefs.current.forEach((plate, index) => {
          if (!plate) return;
          const order = PLATE_COUNT - 1 - index; // 0 = 맨 아래(앱 셸)부터 위로 쌓인다
          const start = order * 0.16;
          const end = start + 0.48;
          const pt = range(t, start, end);
          const eased = easeOut(pt);
          plate.position.set(
            0,
            (1 - eased) * 0.42,
            order * STACK_GAP + (1 - eased) * 1.15,
          );
          const alpha = clamp01(pt * 2.2);
          const glass = glassRefs.current[index];
          if (glass) glass.opacity = pose.glassOpacity * alpha;
          const parts = PLATE_PARTS[index];
          partMatRefs.current[index]?.forEach((mat, partIndex) => {
            if (mat && parts[partIndex]) {
              mat.opacity = parts[partIndex].opacity * alpha;
            }
          });
        });
        invalidate();
      } else if (intro.phase === "sentence") {
        pose = INTRO_POSE;
        plateRefs.current.forEach((plate, index) => {
          if (!plate) return;
          const order = PLATE_COUNT - 1 - index;
          plate.position.set(0, 0, order * STACK_GAP);
          const glass = glassRefs.current[index];
          if (glass) glass.opacity = pose.glassOpacity;
          const parts = PLATE_PARTS[index];
          partMatRefs.current[index]?.forEach((mat, partIndex) => {
            if (mat && parts[partIndex]) {
              mat.opacity = parts[partIndex].opacity;
            }
          });
        });
      } else if (intro.phase === "moving") {
        const m = easeInOut(clamp01(elapsed / INTRO_TIMING.moveMs));
        pose = {
          posXRatio: lerp(INTRO_POSE.posXRatio, HERO_REST_POSE.posXRatio, m),
          posYRatio: lerp(INTRO_POSE.posYRatio, HERO_REST_POSE.posYRatio, m),
          rotX: lerp(INTRO_POSE.rotX, HERO_REST_POSE.rotX, m),
          rotY: lerp(INTRO_POSE.rotY, HERO_REST_POSE.rotY, m),
          rotZ: lerp(INTRO_POSE.rotZ, HERO_REST_POSE.rotZ, m),
          widthShare: lerp(INTRO_POSE.widthShare, HERO_REST_POSE.widthShare, m),
          heightShare: lerp(INTRO_POSE.heightShare, HERO_REST_POSE.heightShare, m),
          glassOpacity: lerp(INTRO_POSE.glassOpacity, HERO_REST_POSE.glassOpacity, m),
        };
        plateRefs.current.forEach((plate, index) => {
          if (!plate) return;
          const order = PLATE_COUNT - 1 - index;
          plate.position.set(0, 0, order * STACK_GAP);
          const glass = glassRefs.current[index];
          if (glass) glass.opacity = pose.glassOpacity;
          const parts = PLATE_PARTS[index];
          partMatRefs.current[index]?.forEach((mat, partIndex) => {
            if (mat && parts[partIndex]) {
              mat.opacity = parts[partIndex].opacity;
            }
          });
        });
        invalidate();
      } else if (intro.phase === "skipping") {
        if (skipCapturedAtRef.current !== intro.phaseStartedAt) {
          skipCapturedAtRef.current = intro.phaseStartedAt;
          skipFromRef.current = { ...lastPoseRef.current };
        }
        const from = skipFromRef.current;
        const m = easeOut(clamp01(elapsed / INTRO_TIMING.skipMs));
        pose = {
          posXRatio: lerp(from.posXRatio, HERO_REST_POSE.posXRatio, m),
          posYRatio: lerp(from.posYRatio, HERO_REST_POSE.posYRatio, m),
          rotX: lerp(from.rotX, HERO_REST_POSE.rotX, m),
          rotY: lerp(from.rotY, HERO_REST_POSE.rotY, m),
          rotZ: lerp(from.rotZ, HERO_REST_POSE.rotZ, m),
          widthShare: lerp(from.widthShare, HERO_REST_POSE.widthShare, m),
          heightShare: lerp(from.heightShare, HERO_REST_POSE.heightShare, m),
          glassOpacity: lerp(from.glassOpacity, HERO_REST_POSE.glassOpacity, m),
        };
        plateRefs.current.forEach((plate, index) => {
          if (!plate) return;
          const order = PLATE_COUNT - 1 - index;
          plate.position.set(0, 0, order * STACK_GAP);
          const glass = glassRefs.current[index];
          if (glass) glass.opacity = pose.glassOpacity;
          const parts = PLATE_PARTS[index];
          partMatRefs.current[index]?.forEach((mat, partIndex) => {
            if (mat && parts[partIndex]) {
              mat.opacity = parts[partIndex].opacity;
            }
          });
        });
        invalidate();
      }

      lastPoseRef.current = pose;

      const scale = Math.min(
        (viewport.width * pose.widthShare) / PLATE_W,
        (viewport.height * pose.heightShare) / PLATE_H,
      );
      group.scale.setScalar(scale);
      group.position.set(
        viewport.width * pose.posXRatio,
        viewport.height * pose.posYRatio,
        0,
      );
      group.rotation.set(pose.rotX, pose.rotY, pose.rotZ);
      group.updateMatrixWorld(true);
      return;
    }

    const p = progressRef.current;
    const tilt = heroTilt(p);

    // 정면일 때는 크게(화면 한 장), 눕힌 뒤에는 라벨 자리를 남기려고 조금 작게
    const widthShare = lerp(HERO_REST_POSE.widthShare, 0.27, tilt);
    const scale = Math.min(
      (viewport.width * widthShare) / PLATE_W,
      (viewport.height * lerp(HERO_REST_POSE.heightShare, 0.5, tilt)) / PLATE_H,
    );
    group.scale.setScalar(scale);
    // 정면일 때는 오른쪽 위(그라디언트 한가운데), 눕힌 뒤에는 가운데 쪽으로 온다
    group.position.set(
      viewport.width * lerp(HERO_REST_POSE.posXRatio, 0.03, tilt),
      viewport.height * lerp(HERO_REST_POSE.posYRatio, 0.03, tilt),
      0,
    );
    // 데스크톱 포인터 기울임: 목표값으로 조금씩 다가가고, 아직 움직이는 중이면 다음 프레임을 요청한다
    let pointerX = 0;
    let pointerY = 0;
    const pointer = pointerRef?.current;
    if (pointer) {
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      if (
        Math.abs(pointer.targetX - pointer.x) > 0.001 ||
        Math.abs(pointer.targetY - pointer.y) > 0.001
      ) {
        invalidate();
      } else {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointerX = pointer.x;
      pointerY = pointer.y;
    }
    group.rotation.set(
      -1.0 * tilt + pointerY * POINTER_TILT_MAX,
      pointerX * POINTER_TILT_MAX,
      0.52 * tilt,
    );

    // 정면에서는 유리를 옅게 해서 아래 판의 조각까지 비쳐 화면 한 장으로 읽히게 한다
    const glassOpacity = lerp(HERO_REST_POSE.glassOpacity, 0.62, tilt);
    glassRefs.current.forEach((glass) => {
      if (glass) glass.opacity = glassOpacity;
    });

    plateRefs.current.forEach((plate, index) => {
      if (!plate) return;
      const order = PLATE_COUNT - 1 - index; // 0 = 맨 아래
      const spread = heroSpread(p, index);
      plate.position.set(
        0,
        0,
        order * STACK_GAP + (order - (PLATE_COUNT - 1) / 2) * SPREAD_GAP * spread,
      );
      const parts = PLATE_PARTS[index];
      partMatRefs.current[index]?.forEach((mat, partIndex) => {
        if (mat && parts[partIndex]) {
          mat.opacity = parts[partIndex].opacity;
        }
      });
    });

    group.updateMatrixWorld(true);

    // 좁은 화면에서 라벨끼리 겹치지 않도록 위에서부터 최소 간격을 둔다
    let previousY = -Infinity;
    plateRefs.current.forEach((plate, index) => {
      const label = labelEls.current[index];
      if (!plate || !label) return;
      anchor.set(PLATE_W / 2, -PLATE_H / 2, 0);
      plate.localToWorld(anchor).project(camera);
      const x = (anchor.x * 0.5 + 0.5) * size.width + 28;
      const y = Math.max(
        (-anchor.y * 0.5 + 0.5) * size.height,
        previousY + LABEL_MIN_GAP,
      );
      previousY = y;
      label.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translateY(-50%)`;
    });
  });

  return (
    <group ref={groupRef}>
      {PLATE_PARTS.map((parts, index) => {
        const order = PLATE_COUNT - 1 - index;
        return (
          <group
            key={heroLayers[index].key}
            ref={(node) => {
              plateRefs.current[index] = node;
            }}
          >
            <mesh geometry={geometry} renderOrder={order * 2}>
              <meshPhysicalMaterial
                ref={(node) => {
                  glassRefs.current[index] = node;
                }}
                color={PALETTE.glass}
                transparent
                opacity={0.3}
                depthWrite={false}
                roughness={0.18}
                metalness={0.25}
                clearcoat={1}
                clearcoatRoughness={0.1}
                iridescence={1}
                iridescenceIOR={1.6}
                iridescenceThicknessMinimum={180}
                iridescenceThicknessMaximum={520}
                envMapIntensity={1.6}
                side={THREE.DoubleSide}
              />
            </mesh>
            {parts.map((part, partIndex) => (
              <mesh
                key={partIndex}
                position={[part.x, part.y, PLATE_T / 2 + 0.004]}
                renderOrder={order * 2 + 1}
              >
                <planeGeometry args={[part.w, part.h]} />
                <meshBasicMaterial
                  ref={(node) => {
                    if (!partMatRefs.current[index]) {
                      partMatRefs.current[index] = [];
                    }
                    partMatRefs.current[index][partIndex] = node;
                  }}
                  color={part.color}
                  transparent
                  opacity={part.opacity}
                  depthWrite={false}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

/** 히어로의 이리데센트 유리판 스택. 텍스트는 그리지 않는다(라벨은 DOM). */
export default function HeroPlatesCanvas(props: HeroPlatesCanvasProps) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[2, 4, 5]} intensity={1.2} />
      {/* 외부 HDR을 받지 않고 조명판으로 반사 환경을 만든다. 눕힌 판의 반사 방향(위·뒤)에 둔다 */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color={PALETTE.white}
          position={[0, 7, -1]}
          scale={[4, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color={PALETTE.accent}
          position={[-4, 6, -4]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color={PALETTE.warm}
          position={[4, 6, -4]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.8}
          color={PALETTE.white}
          position={[0, 0, 8]}
          scale={[10, 10, 1]}
          target={[0, 0, 0]}
        />
      </Environment>
      <PlateStack {...props} />
    </Canvas>
  );
}
