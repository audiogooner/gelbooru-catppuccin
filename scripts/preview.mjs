import { fullSizeCandidates, listUrl, sampleUrlFromThumb } from "./preview-lib.mjs";

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

export const usage = `Gelbooru posts list.

  --query    Tag search that loads the posts. Required.
  --search   Text placed in the search box. Defaults to the query.

Widths under 851px hide the tag sidebar.
`;

export function target(flags) {
  if (!flags.query) {
    throw new Error("Pass --query <tags>.");
  }
  return {
    url: listUrl(flags.query),
    ready: "article.thumbnail-preview img",
  };
}

export async function prepare(page, flags) {
  const search = flags.search ?? flags.query;
  console.log(`Search ${JSON.stringify(search)}`);
  await page.addStyleTag({ content: ".ui-autocomplete { display: none !important; }" });
  await setSearch(page, search);

  const visible = await visibleThumbs(page);
  if (visible.length === 0) {
    throw new Error("No thumbnails in the viewport");
  }
  console.log(`Upgrading ${visible.length} on-screen thumbnails`);
  const posts = await Promise.all(visible.map((post) => fullSizeUrl(post)));
  for (const post of posts) {
    if (post.source !== "original") {
      console.warn(`Post ${post.id}: using sample still`);
    }
  }

  const loaded = await applyFullSize(page, posts);
  const full = loaded.filter((image) => image.width >= 400);
  console.log(`Sharp bitmaps: ${full.length}/${visible.length}`);
  if (full.length === 0) {
    throw new Error("Full-size images did not replace the thumbnails");
  }
  await setSearch(page, search);
}

function setSearch(page, search) {
  return page.locator("#tags-search").evaluate((input, text) => {
    input.value = text;
    input.blur();
  }, search);
}

async function imageExists(url, signal) {
  const response = await fetch(url, {
    method: "HEAD",
    headers: {
      "user-agent": USER_AGENT,
      referer: "https://gelbooru.com/",
    },
    signal,
  });
  if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(`${response.status} ${url}`);
  }
  return url;
}

/** First original file that exists. Video posts have none, so they keep the sample still. */
async function fullSizeUrl(post) {
  const sample = { ...post, url: sampleUrlFromThumb(post.thumb), source: "sample" };
  if (post.video) {
    return sample;
  }

  const candidates = fullSizeCandidates(post.thumb);
  if (candidates.length === 0) {
    return sample;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  const probes = candidates.map((candidate) => imageExists(candidate, controller.signal));
  for (const probe of probes) {
    probe.catch(() => {});
  }
  try {
    const url = await Promise.any(probes);
    return { ...post, url, source: "original" };
  } catch {
    return sample;
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}

async function visibleThumbs(page) {
  return page.evaluate(() => {
    const height = window.innerHeight;
    return [...document.querySelectorAll("article.thumbnail-preview")].flatMap((article) => {
      const box = article.getBoundingClientRect();
      if (box.bottom <= 0 || box.top >= height) {
        return [];
      }
      const link = article.querySelector("a[id^='p']");
      const img = article.querySelector("img");
      if (!link || !img?.src) {
        return [];
      }
      const label = `${img.getAttribute("title") || ""} ${img.alt}`;
      return [{
        id: link.id.slice(1),
        thumb: img.currentSrc || img.src,
        video: img.classList.contains("webm") || /\b(?:video|webm|mp4)\b/i.test(label),
      }];
    });
  });
}

async function applyFullSize(page, posts) {
  const urls = Object.fromEntries(posts.map((post) => [post.id, post.url]));
  return page.evaluate(async (urls) => {
    const jobs = [];
    for (const article of document.querySelectorAll("article.thumbnail-preview")) {
      const link = article.querySelector("a[id^='p']");
      const img = article.querySelector("img");
      const url = link && urls[link.id.slice(1)];
      if (!img || !url) {
        continue;
      }
      jobs.push(
        new Promise((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            resolve({
              id: link.id.slice(1),
              width: img.naturalWidth,
              height: img.naturalHeight,
            });
          };
          const timer = setTimeout(finish, 30_000);
          img.addEventListener(
            "error",
            () => {
              clearTimeout(timer);
              finish();
            },
            { once: true },
          );
          img.addEventListener(
            "load",
            () => {
              clearTimeout(timer);
              img.decode().then(finish, finish);
            },
            { once: true },
          );
          img.src = url;
          if (img.complete && img.currentSrc === img.src) {
            clearTimeout(timer);
            img.decode().then(finish, finish);
          }
        }),
      );
    }
    return Promise.all(jobs);
  }, urls);
}
