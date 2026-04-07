const theme = {
  colors: {
    // Backgrounds
    bgPrimary: "#0a0a0f",
    bgSecondary: "#12121a",
    bgCard: "rgba(255, 255, 255, 0.03)",
    bgGlass: "rgba(255, 255, 255, 0.05)",
    bgGlassHover: "rgba(255, 255, 255, 0.08)",

    // Accents
    violet: "#8b5cf6",
    violetLight: "#a78bfa",
    violetDark: "#7c3aed",
    cyan: "#06b6d4",
    cyanLight: "#22d3ee",

    // Text
    textPrimary: "#f1f1f3",
    textSecondary: "#a1a1aa",
    textMuted: "#71717a",

    // Borders
    border: "rgba(255, 255, 255, 0.06)",
    borderHover: "rgba(255, 255, 255, 0.12)",

    // Gradients
    gradientPrimary: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
    gradientText: "linear-gradient(135deg, #a78bfa, #22d3ee)",
    gradientSubtle: "linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1))",
    gradientHero: "radial-gradient(ellipse at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)",
  },
  fonts: {
    heading: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
  },
  breakpoints: {
    mobile: "768px",
    tablet: "1024px",
  },
} as const;

export type MyTheme = typeof theme;

export default theme;
