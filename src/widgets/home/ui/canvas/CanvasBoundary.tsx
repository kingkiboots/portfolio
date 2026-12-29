"use client";

import { Component, type ReactNode } from "react";

interface CanvasBoundaryProps {
  children: ReactNode;
  onError?: () => void;
}

/** WebGL 캔버스가 실패하면 아무것도 그리지 않는다. 뒤의 CSS 배경과 DOM 텍스트가 그대로 남는다. */
export class CanvasBoundary extends Component<
  CanvasBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
