import styles from "./portfolio-sections.module.css";

// Wireframe studies echo the portrait's orbit without loading external artwork.
export function ServiceArt({ kind }: { kind: string }) {
  return (
    <svg
      className={styles.study}
      viewBox="-100 -90 200 180"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      {Array.from({ length: 27 }, (_, i) => {
        const t = i - 13;
        if (kind === "ai-solutions")
          return (
            <ellipse
              key={i}
              rx="77"
              ry="35"
              transform={`rotate(${i * 6.67})`}
            />
          );
        if (kind === "full-stack-web")
          return (
            <rect
              key={i}
              x="-52"
              y="-52"
              width="104"
              height="104"
              rx="12"
              transform={`rotate(${t * 3}) scale(${1 - i * 0.024})`}
            />
          );
        if (kind === "mobile-apps")
          return (
            <rect
              key={i}
              x="-32"
              y="-57"
              width="64"
              height="114"
              rx="13"
              transform={`translate(${t * 2.6} 0) skewY(-18) rotate(14)`}
            />
          );
        return (
          <path
            key={i}
            d={`M-85 ${t * 2 + 25} Q-42 ${t * 6 - 65} 0 ${t * 3} T85 ${t * 1.5 - 42}`}
          />
        );
      })}
    </svg>
  );
}

export function ProjectArt({
  title,
  mobile,
}: {
  title: string;
  mobile: boolean;
}) {
  const docs = /docuagent|cv builder/i.test(title);
  const money = /pay|wallet|ledger|split|billing/i.test(title);
  const shop = /shop|commerce|store/i.test(title);
  const news = /news/i.test(title);
  const split = /split/i.test(title);
  const tone = shop
    ? "gold"
    : news
      ? "ocean"
      : split
        ? "rose"
        : docs
          ? "violet"
          : money
            ? "mint"
            : mobile
              ? "blue"
              : "rose";
  return (
    <div className={styles.cover} data-tone={tone} aria-hidden="true">
      <svg viewBox="0 0 340 150" fill="none">
        <g stroke="currentColor" opacity=".26">
          {[68, 86, 105, 127, 151].map((r) => (
            <circle key={r} cx="170" cy="89" r={r} />
          ))}
        </g>
        {shop ? (
          <g transform="rotate(-9 170 90)">
            <path d="M118 45h104l12 95H106Z" fill="currentColor" />
            <path
              d="M144 55V39a26 26 0 0 1 52 0v16"
              stroke="currentColor"
              strokeWidth="8"
            />
            <path
              d="M148 91l15 15 31-32"
              stroke="white"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : news ? (
          <g transform="rotate(7 170 85)">
            <rect
              x="84"
              y="26"
              width="172"
              height="112"
              rx="8"
              fill="currentColor"
            />
            <rect x="76" y="18" width="170" height="112" rx="7" fill="white" />
            <rect
              x="90"
              y="56"
              width="62"
              height="57"
              rx="4"
              fill="currentColor"
            />
            <path
              d="M94 38h133M167 62h60m-60 14h60m-60 14h60m-60 14h38"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
        ) : split ? (
          <g stroke="white" strokeWidth="4" fill="currentColor">
            <path d="M166 75V16a59 59 0 1 0 51 89Z" />
            <path d="M175 68V9a59 59 0 0 1 51 89Z" fill="white" />
            <path
              d="M146 76h-22l8-8m-8 25h22l-8 8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : docs ? (
          <g>
            <g transform="rotate(-12 150 100)">
              <rect
                x="90"
                y="24"
                width="103"
                height="138"
                rx="11"
                fill="white"
              />
              <path
                d="M107 46h31M107 67h66M107 80h54M107 93h61M107 106h42"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
            <path
              d="M164 53h84q12 0 12 12v36q0 12-12 12h-56l-23 18v-18h-5q-12 0-12-12V65q0-12 12-12"
              fill="currentColor"
            />
            <path
              d="M175 84h62"
              stroke="white"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="1 14"
            />
          </g>
        ) : money ? (
          <g transform="rotate(-10 170 85)">
            <rect
              x="114"
              y="26"
              width="160"
              height="97"
              rx="13"
              fill="white"
              transform="rotate(20 194 74)"
            />
            <rect
              x="73"
              y="40"
              width="166"
              height="101"
              rx="14"
              fill="currentColor"
            />
            <rect x="91" y="60" width="24" height="17" rx="4" fill="#ffe290" />
            <path
              d="M92 113h40m9 0h20m35-50h24l-7-7m7 18h-24l7 7"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          <g
            transform={
              mobile ? "translate(120 14) rotate(7 50 80)" : "translate(62 25)"
            }
          >
            <rect
              width={mobile ? 100 : 216}
              height="160"
              rx={mobile ? 19 : 10}
              fill="white"
              stroke="#122342"
              strokeWidth="4"
            />
            <path
              d={mobile ? "M40 10h20" : "M12 13h1m8 0h1m8 0h1"}
              stroke="#122342"
              strokeLinecap="round"
              strokeWidth="5"
            />
            <rect
              x="10"
              y="26"
              width={mobile ? 80 : 196}
              height="56"
              rx="6"
              fill="currentColor"
            />
            <path
              d="M20 42h28m-28 12h46M20 97h44m-44 12h58"
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M14 98h36m-36 12h54m-54 12h45"
              stroke="currentColor"
              opacity=".5"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {!mobile && (
              <circle cx="168" cy="54" r="19" fill="white" opacity=".7" />
            )}
          </g>
        )}
      </svg>
    </div>
  );
}
