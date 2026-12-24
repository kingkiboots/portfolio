import { getLocalImageDimensions } from "@/shared/lib/image-dimensions";

type HastNode = {
  type: string;
  tagName?: string;
  name?: string;
  properties?: Record<string, unknown>;
  attributes?: Array<{
    type: string;
    name?: string;
    value?: unknown;
  }>;
  children?: HastNode[];
};

const SIZED_JSX = new Set(["ArchitectureImage"]);

function jsxAttr(node: HastNode, name: string) {
  return (node.attributes ?? []).find(
    (attr) => attr.type === "mdxJsxAttribute" && attr.name === name,
  );
}

/**
 * 빌드 시점에 public/ 이미지의 원본 크기를 읽어 width·height를 붙인다.
 * 브라우저가 로드 전에 비율로 자리를 잡아 두므로, 해시로 바로 들어온 상세 페이지에서
 * 위쪽 이미지가 늦게 로드되며 제목을 밀어내는 문제가 생기지 않는다.
 * 대상: 일반 img, ArchitectureImage(ImageGroup 안의 것도 포함).
 */
export function rehypeImageDimensions() {
  return (tree: HastNode) => {
    const walk = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "img") {
        const props = (node.properties ??= {});
        const src = typeof props.src === "string" ? props.src : "";
        if (props.width == null && props.height == null) {
          const size = getLocalImageDimensions(src);
          if (size) {
            props.width = size.width;
            props.height = size.height;
          }
        }
      } else if (
        (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") &&
        node.name &&
        SIZED_JSX.has(node.name)
      ) {
        const srcAttr = jsxAttr(node, "src");
        const src = typeof srcAttr?.value === "string" ? srcAttr.value : "";
        if (!jsxAttr(node, "width") && !jsxAttr(node, "height")) {
          const size = getLocalImageDimensions(src);
          if (size) {
            node.attributes = node.attributes ?? [];
            node.attributes.push(
              { type: "mdxJsxAttribute", name: "width", value: String(size.width) },
              { type: "mdxJsxAttribute", name: "height", value: String(size.height) },
            );
          }
        }
      }
      (node.children ?? []).forEach(walk);
    };
    walk(tree);
  };
}
