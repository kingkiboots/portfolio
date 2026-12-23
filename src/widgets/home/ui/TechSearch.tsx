"use client";

import { useId } from "react";
import { TECH_ALIASES, normalizeTech } from "../model/tech-aliases";
import { focusRing } from "./link-styles";

/**
 * 대소문자를 무시하고, 표기 별칭(예: gitlab, react.js)으로도 찾는다. 부분 일치.
 */
export function matchesTech(name: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (q === "") return true;
  const key = normalizeTech(name);
  if (key.includes(q) || key.includes(normalizeTech(q))) return true;
  return Object.entries(TECH_ALIASES).some(
    ([alias, target]) => target === key && alias.includes(q),
  );
}

/** 기술 검색 입력. Enter 선택 여부 판단은 부모(ToolkitBento)가 한다 */
export function TechSearch({
  value,
  onChange,
  onEnter,
  noMatch,
}: {
  value: string;
  onChange: (value: string) => void;
  onEnter: () => void;
  noMatch: boolean;
}) {
  const id = useId();
  return (
    <div className="mb-4">
      <label htmlFor={id} className="text-subtle block text-xs font-medium">
        기술 검색
      </label>
      <input
        id={id}
        type="text"
        value={value}
        autoComplete="off"
        spellCheck={false}
        placeholder="예: React"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onEnter();
          } else if (e.key === "Escape" && value !== "") {
            e.preventDefault();
            onChange("");
          }
        }}
        className={`border-border bg-surface text-foreground mt-1 min-h-11 w-full max-w-sm rounded-lg border px-3 text-sm ${focusRing}`}
      />
      {/* 높이를 미리 잡아 두어 메시지가 나타나도 아래가 밀리지 않는다 */}
      <p aria-live="polite" className="text-subtle mt-1 min-h-5 text-xs">
        {noMatch ? "일치하는 기술이 없습니다." : ""}
      </p>
    </div>
  );
}
