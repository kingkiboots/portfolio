/** 액센트 색 연락 띠. 과장 문구 없이 연락 섹션으로 보내는 행동만 둔다. */
export function ContactBandSection() {
  return (
    <section className="container" aria-labelledby="contact-band-heading">
      <div className="cb flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2
            id="contact-band-heading"
            className="text-4xl leading-tight font-bold tracking-[-0.03em] sm:text-5xl"
          >
            연락하기
          </h2>
          <p className="mt-3 text-lg">
            이메일과 프로필 링크를 연락 섹션에 모았습니다.
          </p>
        </div>
        <a href="#contact" className="cb-button shrink-0">
          연락 섹션으로 이동
        </a>
      </div>
    </section>
  );
}
