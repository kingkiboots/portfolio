import { serializeJsonLd } from "@/shared/lib/seo";

interface JsonLdProps {
  data: unknown;
}

/** 구조화 데이터(JSON-LD) 출력. 서버 컴포넌트로만 쓴다 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
