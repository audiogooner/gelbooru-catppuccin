export function listUrl(query) {
  const url = new URL("https://gelbooru.com/index.php");
  url.searchParams.set("page", "post");
  url.searchParams.set("s", "list");
  url.searchParams.set("tags", query);
  return url.href;
}

const FULL_SIZE_EXTS = ["jpg", "jpeg", "png", "webp", "gif"];

/**
 * Original-file URLs implied by a list thumbnail.
 * `…/thumbnails/ab/cd/thumbnail_<md5>.jpg` → `…/images/ab/cd/<md5>.<ext>`.
 * The extension is not in the thumbnail name, so each candidate has to be checked.
 */
export function fullSizeCandidates(src) {
  const url = new URL(src);
  const match = url.pathname.match(
    /^\/thumbnails\/([0-9a-f]{2})\/([0-9a-f]{2})\/thumbnail_([0-9a-f]+)\.jpe?g$/i,
  );
  if (!match) {
    return [];
  }
  const [, dir, sub, hash] = match;
  return FULL_SIZE_EXTS.map((ext) => `${url.origin}/images/${dir}/${sub}/${hash}.${ext}`);
}

/** Larger JPEG still derived from a list thumbnail URL. */
export function sampleUrlFromThumb(src) {
  const url = new URL(src);
  url.pathname = url.pathname
    .replace("/thumbnails/", "/samples/")
    .replace("/thumbnail_", "/sample_");
  return url.href;
}
