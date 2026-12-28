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

// Whole minutes that it takes to read a text, at 200 words a minute. Any text takes at
// least one.
export function readingMinutes(text) {
  return Math.ceil(countWords(text) / 200);
}

export function readingLabel(text) {
  const minutes = readingMinutes(text);
  return minutes ? `${minutes} min read` : "Nothing to read";
}
