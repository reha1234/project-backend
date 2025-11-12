export function makeFilename(originalName: string) {
  const ts = Date.now();
  const safe = originalName
    .replace(/\s+/g, "_")
    .replace(/[^a-zA-Z0-9._-]/g, "");
  return `${ts}-${safe}`;
}
