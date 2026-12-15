/**
 * JSON-LD를 <script> 안에 넣을 문자열로 바꾼다.
 * "<"를 유니코드 이스케이프로 바꿔 값에 "</script>"가 들어 있어도 스크립트가 끊기지 않게 한다.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
