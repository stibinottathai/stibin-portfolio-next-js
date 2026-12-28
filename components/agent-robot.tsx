import styles from "./agent-robot.module.css";

export default function AgentRobot() {
  return (
    <span className={styles.robot}>
      <svg viewBox="0 0 96 86" width="86" height="77" aria-hidden="true">
        <defs>
          <linearGradient id="bot-shell" x2=".4" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".5" stopColor="#dcf6ff" />
            <stop offset="1" stopColor="#8996ff" />
          </linearGradient>
          <linearGradient id="bot-glass" x2=".25" y2="1">
            <stop stopColor="#354782" />
            <stop offset="1" stopColor="#050c25" />
          </linearGradient>
        </defs>
        <g className={styles.float}>
          <rect x="31" y="56" width="34" height="24" rx="12" fill="url(#bot-shell)" />
          <path d="M43 70h10" stroke="#4657cb" strokeWidth="4" strokeLinecap="round" />
          <rect x="17" y="60" width="11" height="18" rx="6" fill="url(#bot-shell)" transform="rotate(22 22 69)" />
          <g className={styles.hand}>
            <rect x="68" y="60" width="11" height="18" rx="6" fill="url(#bot-shell)" transform="rotate(-22 73 69)" />
          </g>
          <g className={styles.head}>
            <path d="M48 19V9" stroke="#a8cfff" strokeWidth="4" />
            <circle className={styles.light} cx="48" cy="8" r="4" fill="#55f9ff" />
            <rect x="11" y="31" width="74" height="19" rx="8" fill="#7988ec" stroke="#81f4ff" strokeWidth="2" />
            <rect x="16" y="15" width="64" height="48" rx="21" fill="url(#bot-shell)" stroke="#bcf7ff" />
            <rect x="21" y="23" width="54" height="34" rx="15" fill="url(#bot-glass)" />
            <path d="M29 30q5-4 15-4" fill="none" stroke="#adcfff" strokeOpacity=".4" strokeLinecap="round" />
            <g fill="#6dffff" className={styles.eyes}>
              <rect x="33" y="33" width="7" height="12" rx="3.5" />
              <rect x="56" y="33" width="7" height="12" rx="3.5" />
            </g>
            <g fill="none" stroke="#6dffff" strokeLinecap="round">
              <path className={styles.happy} d="M32 41q4-10 9 0m14 0q4-10 9 0" strokeWidth="4" />
              <path d="M44 46q4 5 8 0" strokeWidth="2.5" />
            </g>
            <path d="M30 46h4m28 0h4" stroke="#ff99dc" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      </svg>
      <span>Ask Stibin AI</span>
    </span>
  );
}
