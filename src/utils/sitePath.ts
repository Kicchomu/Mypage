/** GitHub Pages の base パスを含むサイト内URLを生成する */
export function sitePath(path = ''): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const normalizedPath = path.replace(/^\//, '');
  return `${base}${normalizedPath}`;
}
