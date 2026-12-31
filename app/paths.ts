const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Public files and plain anchors need the same prefix on every route.
export function assetPath(path: string) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path;
  const absolute = path.startsWith("/") ? path : "/" + path;
  if (absolute === basePath || absolute.startsWith(basePath + "/")) {
    return absolute;
  }
  return basePath + absolute;
}
