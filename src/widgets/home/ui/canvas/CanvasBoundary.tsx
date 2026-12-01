"use client";

import { Component, type ReactNode } from "react";

/** WebGL 캔버스가 실패하면 아무것도 그리지 않는다. 뒤의 CSS 배경과 DOM 텍스트가 그대로 남는다. */
export class CanvasBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
