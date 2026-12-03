export default function sanityLoader({ src, width, quality }) {
  const url = new URL(src);
  url.searchParams.set("w", width);
  url.searchParams.set("q", quality || 75);
  url.searchParams.set("auto", "format");
  return url.toString();
}
