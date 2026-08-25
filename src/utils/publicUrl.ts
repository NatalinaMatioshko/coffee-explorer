/** Build a URL under Vite `base` (works for `/` and GitHub Pages subpaths). */
export function publicUrl(path: string): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\//, "");
  return `${base}${clean}`;
}
