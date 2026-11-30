"use client";

import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";
import { ShaderChunk } from "three";
import { PALETTE } from "@/shared/lib/palette";

// @shadergradient/react 2.4.20의 셰이더는 three 0.187에서 없어진 청크를 #include 한다.
// 없는 청크는 빈 문자열로 채워 컴파일이 되게 한다(환경맵을 쓰지 않는 lightType="3d" 전제).
const LEGACY_CHUNKS = [
  "cube_uv_reflection_fragment",
  "encodings_fragment",
  "uv2_pars_fragment",
  "uv2_pars_vertex",
  "uv2_vertex",
  "transmissionmap_pars_fragment",
  "transmissionmap_fragment",
];
const shaderChunks = ShaderChunk as Record<string, string>;
for (const name of LEGACY_CHUNKS) {
  if (!(name in shaderChunks)) shaderChunks[name] = "";
}

/** 히어로 배경용 shader gradient. 액센트 블루와 인접색(aqua)의 강한 그라디언트. 보라·분홍 쪽으로 섞이는 색은 쓰지 않는다. 글자 영역은 CSS 마스크와 막으로 가린다. 장식이라 포인터를 받지 않는다. */
export default function InkGradientCanvas() {
  return (
    <ShaderGradientCanvas
      style={{ position: "absolute", inset: 0 }}
      pixelDensity={1}
      fov={45}
      pointerEvents="none"
      lazyLoad={false}
    >
      {/* 액센트 블루가 주색이고 aqua는 보조다. 이름 밑의 진한 블루는 CSS(.lh-heading::before)가 받치고, 셰이더는 그 둘레에서 흐른다 */}
      <ShaderGradient
        control="props"
        type="plane"
        animate="on"
        uSpeed={0.2}
        uStrength={2.6}
        uDensity={1.2}
        uFrequency={5.5}
        uAmplitude={1}
        color1={PALETTE.accent}
        color2={PALETTE.aqua}
        color3={PALETTE.canvas}
        brightness={1.35}
        reflection={0.1}
        grain="off"
        lightType="3d"
        envPreset="city"
        cAzimuthAngle={180}
        cPolarAngle={90}
        cDistance={2.4}
        cameraZoom={1}
        positionX={1.2}
        positionY={0.5}
        positionZ={0}
        rotationX={0}
        rotationY={-10}
        rotationZ={230}
        enableTransition={false}
      />
    </ShaderGradientCanvas>
  );
}
