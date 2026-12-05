/**
 * Prefix a /public path with the deployment base path (e.g. "/veyra-website"
 * on GitHub Pages). next/link adds basePath automatically; next/image and
 * plain URLs do not, so every public asset path goes through this helper.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${basePath}${path}`;
}
