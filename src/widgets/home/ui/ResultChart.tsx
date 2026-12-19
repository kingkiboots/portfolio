import type {
  PictogramChartSpec,
  RaceChartSpec,
  RequestsChartSpec,
  ResultChartSpec,
  RingsChartSpec,
} from "../model/result-charts";

const formatNumber = (value: number) => value.toLocaleString("ko-KR");
const style = (vars: Record<string, string | number>) =>
  vars as React.CSSProperties;

/**
 * 성과 카드 안의 차트 (SVG/CSS). 루트가 role="img"와 aria-label로 내용을 전달하고 그림은 aria-hidden이다.
 * 등장 연출은 CSS가 한다: 바깥(.kp[data-grow] .kp-chart[data-in] 또는 재생 중인 .kp-panel[data-play])일 때만 재생되고,
 * 그 조건이 없으면(reduced-motion, JS 꺼짐, 서버 HTML) 최종 상태가 그대로 보인다.
 */
export function ResultChart({ spec }: { spec: ResultChartSpec }) {
  switch (spec.kind) {
    case "race":
      return <RaceChart spec={spec} />;
    case "pictogram":
      return <PictogramChart spec={spec} />;
    case "rings":
      return <RingsChart spec={spec} />;
    case "requests":
      return <RequestsChart spec={spec} />;
  }
}

/** 카드 1: 로딩 바 레이스. 채워지는 시간이 실제 10:1 비율(0.4초 : 4초) */
function RaceChart({ spec }: { spec: RaceChartSpec }) {
  const label = spec.bars.map((bar) => `${bar.label} ${bar.display}`).join(", ");
  return (
    <div className="kp-chart kp-chart-race" role="img" aria-label={label}>
      {spec.bars.map((bar, index) => (
        <div key={bar.label} className="kp-race-row">
          <p className="kp-chart-head">
            <span>{bar.label}</span>
            <span className="kp-chart-num">{bar.display}</span>
          </p>
          <div className="kp-race-track" aria-hidden="true">
            <div
              className="kp-race-fill"
              data-kind={index === 1 ? "after" : "before"}
              style={style({ "--d": `${bar.ms / 500}s` })}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function PageIcon({ index }: { index: number }) {
  return (
    <svg
      className="kp-ico"
      viewBox="0 0 16 20"
      aria-hidden="true"
      focusable="false"
      style={style({ "--i": index })}
    >
      <path className="kp-ico-body" d="M2 1h8l4 4v14H2z" />
      <path className="kp-ico-fold" d="M10 1v4h4z" />
      <path
        className="kp-ico-lines"
        d="M4.5 10h7M4.5 13h7M4.5 16h4.5"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 카드 2: 픽토그램. 아이콘 1개 = perIcon, 개수는 값에서 그대로 나온다 */
function PictogramChart({ spec }: { spec: PictogramChartSpec }) {
  const beforeCount = spec.before.value / spec.perIcon;
  const afterCount = spec.after.value / spec.perIcon;
  const label = `${spec.before.label} ${formatNumber(spec.before.value)}, ${spec.after.label} ${formatNumber(spec.after.value)} ${spec.unit}, ${spec.legend}`;
  return (
    <div className="kp-chart kp-chart-picto" role="img" aria-label={label}>
      <div className="kp-picto-group">
        <p className="kp-chart-head">
          <span>{spec.before.label}</span>
          <span className="kp-chart-num">{formatNumber(spec.before.value)}</span>
        </p>
        <div className="kp-picto-grid" aria-hidden="true">
          {Array.from({ length: beforeCount }, (_, index) => (
            <PageIcon key={index} index={index} />
          ))}
        </div>
      </div>
      <div className="kp-picto-group">
        <p className="kp-chart-head">
          <span>{spec.after.label}</span>
          <span className="kp-chart-num">{formatNumber(spec.after.value)}</span>
        </p>
        <div className="kp-picto-grid" aria-hidden="true">
          {Array.from({ length: afterCount }, (_, index) => (
            <PageIcon key={index} index={beforeCount + index} />
          ))}
        </div>
      </div>
      <p className="kp-chart-unit">
        {spec.unit} · {spec.legend}
      </p>
    </div>
  );
}

/** 카드 3: 링 게이지. 링 길이 = 감소율. 개선 전 값은 없으므로 "After" 값만 적는다 */
function RingsChart({ spec }: { spec: RingsChartSpec }) {
  const label = `${spec.title}: ${spec.items
    .map((item) => `${item.label} ${item.percent}% 감소, After ${item.after}`)
    .join(", ")}`;
  return (
    <div className="kp-chart kp-chart-rings" role="img" aria-label={label}>
      <p className="kp-rings-title">{spec.title}</p>
      <ul>
        {spec.items.map((item, index) => (
          <li key={item.label} style={style({ "--i": index })}>
            <div className="kp-ring">
              <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                <circle className="kp-ring-track" cx="50" cy="50" r="42" />
                <circle
                  className="kp-ring-fill"
                  cx="50"
                  cy="50"
                  r="42"
                  pathLength={100}
                  style={style({ "--off": 100 - item.percent })}
                />
              </svg>
              <p className="kp-ring-value">
                <span className="kp-chart-num">{item.percent}%</span>
                <span>감소</span>
              </p>
            </div>
            <p className="kp-ring-name">{item.label}</p>
            <p className="kp-ring-after">After {item.after}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RequestRows({ count, offset }: { count: number; offset: number }) {
  return (
    <ul className="kp-req-list" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <li
          key={index}
          className="kp-req"
          style={style({ "--i": offset + index })}
        >
          <span className="kp-req-dot" />
        </li>
      ))}
    </ul>
  );
}

/** 카드 4: 네트워크 탭 모양 요청 행. 개수만 나타내고 시간은 그리지 않는다 */
function RequestsChart({ spec }: { spec: RequestsChartSpec }) {
  const label = `${spec.before.label} ${spec.before.count}회, ${spec.after.label} ${spec.after.count}회 ${spec.unit}`;
  return (
    <div className="kp-chart kp-chart-req" role="img" aria-label={label}>
      <div className="kp-req-cols">
        <div>
          <p className="kp-chart-head">
            <span>{spec.before.label}</span>
            <span className="kp-chart-num">{spec.before.count}회</span>
          </p>
          <RequestRows count={spec.before.count} offset={0} />
        </div>
        <div>
          <p className="kp-chart-head">
            <span>{spec.after.label}</span>
            <span className="kp-chart-num">{spec.after.count}회</span>
          </p>
          <RequestRows count={spec.after.count} offset={spec.before.count} />
        </div>
      </div>
      <p className="kp-chart-unit">{spec.unit}</p>
    </div>
  );
}
