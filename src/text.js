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
