import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { target } from "../scripts/preview.mjs";
import { fullSizeCandidates, sampleUrlFromThumb } from "../scripts/preview-lib.mjs";

const thumb =
  "https://img4.gelbooru.com/thumbnails/e7/9e/thumbnail_e79e2a03fb07b9be9ad1a5a507dec0cc.jpg";

describe("posts list target", () => {
  it("loads the query and waits for a thumbnail", () => {
    const result = target({ query: "bbmasa rating:general", search: "bbmasa" });
    const url = new URL(result.url);
    assert.equal(url.searchParams.get("page"), "post");
    assert.equal(url.searchParams.get("s"), "list");
    assert.equal(url.searchParams.get("tags"), "bbmasa rating:general");
    assert.equal(result.ready, "article.thumbnail-preview img");
  });

  it("requires a query", () => {
    assert.throws(() => target({}), /--query/);
  });
});

describe("full-size urls", () => {
  it("builds original-file candidates from a thumbnail", () => {
    assert.deepEqual(fullSizeCandidates(thumb), [
      "https://img4.gelbooru.com/images/e7/9e/e79e2a03fb07b9be9ad1a5a507dec0cc.jpg",
      "https://img4.gelbooru.com/images/e7/9e/e79e2a03fb07b9be9ad1a5a507dec0cc.jpeg",
      "https://img4.gelbooru.com/images/e7/9e/e79e2a03fb07b9be9ad1a5a507dec0cc.png",
      "https://img4.gelbooru.com/images/e7/9e/e79e2a03fb07b9be9ad1a5a507dec0cc.webp",
      "https://img4.gelbooru.com/images/e7/9e/e79e2a03fb07b9be9ad1a5a507dec0cc.gif",
    ]);
    assert.deepEqual(fullSizeCandidates("https://gelbooru.com/layout/heart-fill.svg"), []);
  });

  it("derives the sample still from a thumbnail", () => {
    assert.equal(
      sampleUrlFromThumb(thumb),
      "https://img4.gelbooru.com/samples/e7/9e/sample_e79e2a03fb07b9be9ad1a5a507dec0cc.jpg",
    );
  });
});
