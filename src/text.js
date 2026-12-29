// Turns a title into the last part of a URL: "Hello, World!" becomes "hello-world".
export function slugify(title) {
  return title
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function countWords(text) {
  return text.match(/\S+/g)?.length ?? 0;
}

// Shortens a text to at most `limit` characters, and ends it with "..." if anything was
// cut off. A limit below 3 leaves room for only some of the dots.
export function shorten(text, limit) {
  if (text.length <= limit) return text;
  const dots = "...".slice(0, limit);
  return text.slice(0, limit - dots.length).trimEnd() + dots;
}
