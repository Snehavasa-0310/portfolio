// Kept apart from theme.ts, which uses React hooks, so the server layout can import it.
export type Theme = "dark" | "light";
export const THEME_KEY = "theme";
/** Color of the browser's own bar on phones. Matches --paper in globals.css. */
export const barColor: Record<Theme, string> = { dark: "#11192c", light: "#f8faff" };

/** Runs before the first paint, so a saved light theme never flashes dark. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;
