import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,md}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBF9F4",
        "paper-dim": "#F3EFE7",
        ink: "#15181A",
        "ink-soft": "#4C5257",
        "ink-mute": "#7A8288",
        line: "#E3DCD0",
        accent: "#C4452F",
        "accent-soft": "#F6E4DF",
        tech: "#1F5C63",
        economy: "#8A5A1E",
        trend: "#8C3B5E",
        guide: "#2F4858",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Pretendard Variable",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "Noto Sans KR",
          "Nanum Gothic",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Pretendard",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "Noto Sans KR",
          "system-ui",
          "sans-serif",
        ],
        serif: ["Georgia", "Nanum Myeongjo", "Noto Serif KR", "serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.6rem, 5.2vw, 4.4rem)", { lineHeight: "1.04", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.1rem, 3.6vw, 3.1rem)", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.55rem, 2.4vw, 2.05rem)", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        shell: "1240px",
        reading: "720px",
      },
      boxShadow: {
        card: "0 1px 0 rgba(21,24,26,0.04)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
