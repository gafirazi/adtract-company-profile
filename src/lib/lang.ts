/** Remember the visitor's language so the edge redirect (worker/index.js) does not override their choice. */
export function rememberLang(lang: "id" | "en") {
  try {
    document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    /* cookies unavailable */
  }
}
