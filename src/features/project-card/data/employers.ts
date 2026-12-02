// 소속 회사. 경력 타임라인에서 프로젝트를 묶는 데만 쓴다. 사용자가 확인한 값만 적는다(2026-12-02).
export const employers = {
  이포넷: {
    /** 재직 시작 (연.월) */
    since: "2022.10",
  },
} as const;

export type EmployerName = keyof typeof employers;
