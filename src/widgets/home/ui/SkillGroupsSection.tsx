import { skillGroups, splitList } from "../model/project-highlights";
import { chipClass } from "./link-styles";

export function SkillGroupsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <h2
        id="skills-heading"
        className="text-foreground text-2xl font-bold tracking-[-0.02em] text-balance"
      >
        기술
      </h2>
      <dl className="mt-6 space-y-5">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <dt className="text-foreground text-sm font-semibold">
              {group.title}
            </dt>
            <dd className="mt-1">
              <ul className="text-subtle flex flex-wrap gap-x-3 text-xs">
                {splitList(group.evidence).map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </dd>
            <dd className="mt-2">
              <ul
                className="flex flex-wrap gap-1.5"
                aria-label={`${group.title} 기술`}
              >
                {group.items.map((item) => (
                  <li key={item} className={chipClass}>
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
