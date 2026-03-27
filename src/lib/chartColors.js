/**
 * Get Recharts-safe color strings that work in both light and dark mode.
 * These read the CSS custom properties set by index.css.
 */
export function getChartColors() {
  const style = getComputedStyle(document.documentElement);
  const get = (name) => `hsl(${style.getPropertyValue(name).trim()})`;

  return {
    bg: get("--chart-bg"),
    border: get("--chart-border"),
    text: get("--chart-text"),
    cursor: get("--chart-cursor"),
    grid: get("--chart-grid"),
  };
}

// Vibrant palette for multi-series charts (works in light/dark)
export const CHART_COLORS = {
  social: "#ec4899",       // pink
  productivity: "#3b82f6", // blue
  entertainment: "#8b5cf6", // violet
  primary: "#3b82f6",
  success: "#10b981",
  warning: "#f59e0b",
};
