export const port = 3847;
export const host = "127.0.0.1";

export const site = {
  id: "gelbooru",
  origin: "https://gelbooru.com",
  match: ["https://gelbooru.com/*"],
};

export const blackoutCss = `
main img:not(.voteUpComment, .reportComment),
main video,
main canvas,
article img,
#image,
img.webm,
.commentThumbnail img,
.thumbnail-preview img,
.image-container img,
.image-container video,
.image-container canvas,
.profileAvatar {
  filter: contrast(0) brightness(0.22) !important;
}

.profileAvatar {
  background-image: none !important;
  background-color: #313244 !important;
}
`;

function slugify(value) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "unknown"
  );
}

export function pageIdFromUrl(href) {
  try {
    const url = new URL(href);
    const page = url.searchParams.get("page");
    const s = url.searchParams.getAll("s").find(Boolean) || "";
    if (!page) {
      const path = url.pathname.replace(/^\//, "").replace(/\.php$/, "");
      if (!path || path === "index") {
        return "homepage";
      }
      return slugify(path);
    }
    if (page === "wiki" && !s && url.searchParams.has("search")) {
      return "wiki-view";
    }
    return s ? `${page}-${slugify(s)}` : page;
  } catch {
    return "unknown";
  }
}

const githubRepo = "https://github.com/audiogooner/gelbooru-catppuccin";
const rawInstallCss = `${githubRepo.replace(
  "https://github.com/",
  "https://raw.githubusercontent.com/",
)}/main/gelbooru.min.user.css`;

export const metadata = {
  name: "Gelbooru - Catppuccin Mocha",
  version: "1.1.2",
  description: "A dark theme for Gelbooru using the Catppuccin Mocha color palette",
  author: "Nanumpf",
  preprocessor: "default",
  namespace: "https://github.com/audiogooner",
  homepageURL: githubRepo,
  supportURL: `${githubRepo}/issues`,
  updateURL: rawInstallCss,
  downloadURL: rawInstallCss,
  "run-at": "document-start",
};

const chromeBootstrapPages = [
  "src/pages/account-profile.scss",
  "src/pages/wiki-view.scss",
  "src/pages/pool-show.scss",
  "src/pages/tos.scss",
  "src/pages/extras-patreon.scss",
  "src/pages/forum-view.scss",
  "src/pages/history.scss",
  "src/pages/tracker-list.scss",
  "src/pages/tracker-changelog.scss",
  "src/pages/tracker-roadmap.scss",
];

const chromeDefaultPages = [
  "src/pages/account-change-avatar.scss",
  "src/pages/account-report.scss",
  "src/pages/account-tag-edits.scss",
  "src/pages/wiki-history.scss",
  "src/pages/wiki-create.scss",
  "src/pages/wiki-edit.scss",
  "src/pages/pool-add.scss",
  "src/pages/forum-add.scss",
  "src/pages/favorites-view.scss",
  "src/pages/help.scss",
  "src/pages/gmail-manage.scss",
  "src/pages/tracker-view.scss",
  "src/pages/tracker-create-ticket.scss",
];

const chromeMessagesPages = [
  "src/pages/conversation-create.scss",
  "src/pages/conversation-list.scss",
  "src/pages/conversation-view.scss",
];

const chromeMessagesThreadPages = [
  "src/pages/conversation-list.scss",
  "src/pages/conversation-view.scss",
];

const chromeGridCollapsePages = [
  "src/pages/tags-list.scss",
  "src/pages/tags-implications.scss",
  "src/pages/tags-edit.scss",
  "src/pages/alias-list.scss",
  "src/pages/tags-saved-search.scss",
  "src/pages/pool-list.scss",
  "src/pages/post-add.scss",
  "src/pages/comment-list.scss",
  "src/pages/extras-artists.scss",
  "src/pages/dmca.scss",
  "src/pages/aboutus.scss",
  "src/pages/forum-list.scss",
];

const chromePaginatorPages = [
  "src/pages/wiki.scss",
  "src/pages/account-tag-edits.scss",
  "src/pages/tags-list.scss",
  "src/pages/tags-implications.scss",
  "src/pages/alias-list.scss",
  "src/pages/tags-saved-search.scss",
  "src/pages/pool-list.scss",
  "src/pages/pool-show.scss",
  "src/pages/forum-list.scss",
  "src/pages/favorites-view.scss",
  "src/pages/history.scss",
  "src/pages/tracker-list.scss",
];

const chromeHighlightablePages = [
  "src/pages/account-tag-edits.scss",
  "src/pages/wiki-history.scss",
  "src/pages/tags-list.scss",
  "src/pages/tags-implications.scss",
  "src/pages/pool-list.scss",
  "src/pages/tracker-list.scss",
];

export const chromeFamilies = {
  bootstrap: chromeBootstrapPages,
  default: chromeDefaultPages,
  messages: chromeMessagesPages,
  "messages-thread": chromeMessagesThreadPages,
  "grid-collapse": chromeGridCollapsePages,
  paginator: chromePaginatorPages,
  highlightable: chromeHighlightablePages,
};

const pageBundles = [
  {
    file: "src/pages/homepage.scss",
    document:
      'url("https://gelbooru.com/"), url("https://gelbooru.com/index.php")',
  },
  {
    file: "src/pages/account-home.scss",
    document: 'url("https://gelbooru.com/index.php?page=account&s=home")',
  },
  {
    file: "src/pages/account-options.scss",
    document: 'url("https://gelbooru.com/index.php?page=account&s=options")',
  },
  {
    file: "src/pages/account-change-password.scss",
    document:
      'url("https://gelbooru.com/index.php?page=account&s=change_password")',
  },
  {
    file: "src/pages/account-change-avatar.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=account&s=change_avatar")',
  },
  {
    file: "src/pages/account-report.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=account&s=report")',
  },
  {
    file: "src/pages/redeemcode.scss",
    document: 'url("https://gelbooru.com/redeemCode.php")',
  },
  {
    file: "src/pages/account-profile.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=account&s=profile")',
  },
  {
    file: "src/pages/account-tag-edits.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=account&s=tag_edits")',
  },
  {
    file: "src/pages/wiki.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=wiki&s=list")',
  },
  {
    file: "src/pages/wiki-view.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=wiki")',
  },
  {
    file: "src/pages/wiki-history.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=wiki&s=history")',
  },
  {
    file: "src/pages/wiki-create.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=wiki&s=create")',
  },
  {
    file: "src/pages/wiki-edit.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=wiki&s=edit")',
  },
  {
    file: "src/pages/tags-list.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tags&s=list")',
  },
  {
    file: "src/pages/tags-implications.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tags&s=implications")',
  },
  {
    file: "src/pages/tags-edit.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tags&s=edit")',
  },
  {
    file: "src/pages/alias-list.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=alias")',
  },
  {
    file: "src/pages/tags-saved-search.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tags&s=saved_search")',
  },
  {
    file: "src/pages/pool-list.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=pool&s=list")',
  },
  {
    file: "src/pages/pool-show.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=pool&s=show")',
  },
  {
    file: "src/pages/pool-add.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=pool&s=add")',
  },
  {
    file: "src/pages/post-add.scss",
    document: 'url("https://gelbooru.com/index.php?page=post&s=add")',
  },
  {
    file: "src/pages/post-view.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=post&s=view")',
  },
  {
    file: "src/pages/post-list.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=post&s=list")',
  },
  {
    file: "src/pages/comment-list.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=comment&s=list")',
  },
  {
    file: "src/pages/extras-artists.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=extras&s=artists")',
  },
  {
    file: "src/pages/dmca.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=dmca&s=index")',
  },
  {
    file: "src/pages/tos.scss",
    document: 'url("https://gelbooru.com/tos.php")',
  },
  {
    file: "src/pages/aboutus.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=aboutus")',
  },
  {
    file: "src/pages/extras-patreon.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=extras&s=patreon")',
  },
  {
    file: "src/pages/forum-list.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=forum&s=list")',
  },
  {
    file: "src/pages/forum-view.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=forum&s=view")',
  },
  {
    file: "src/pages/forum-add.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=forum&s=add")',
  },
  {
    file: "src/pages/favorites-view.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=favorites")',
  },
  {
    file: "src/pages/conversation-create.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=conversation&s=create")',
  },
  {
    file: "src/pages/conversation-view.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=conversation&s=view")',
  },
  {
    file: "src/pages/conversation-list.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=conversation&s=list")',
  },
  {
    file: "src/pages/gmail-home.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=gmail&s=home")',
  },
  {
    file: "src/pages/gmail-manage.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=gmail&s=manage")',
  },
  {
    file: "src/pages/gmail-active-inbox.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=gmail&s=home&search=inbox")',
  },
  {
    file: "src/pages/gmail-active-outbox.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=gmail&s=home&search=outbox")',
  },
  {
    file: "src/pages/gmail-active-mod-notices.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=gmail&s=home&search=mod_notices")',
  },
  {
    file: "src/pages/gmail-active-all.scss",
    document: 'url("https://gelbooru.com/index.php?page=gmail&s=home")',
  },
  {
    file: "src/pages/help.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=help")',
  },
  {
    file: "src/pages/history.scss",
    document: 'url-prefix("https://gelbooru.com/index.php?page=history")',
  },
  {
    file: "src/pages/tracker-list.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tracker&s=list")',
  },
  {
    file: "src/pages/tracker-view.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tracker&s=view")',
  },
  {
    file: "src/pages/tracker-changelog.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tracker&s=changelog")',
  },
  {
    file: "src/pages/tracker-roadmap.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tracker&s=roadmap")',
  },
  {
    file: "src/pages/tracker-create-ticket.scss",
    document:
      'url-prefix("https://gelbooru.com/index.php?page=tracker&s=create_ticket")',
  },
];

function documentsFor(files) {
  const docs = [];
  for (const file of files) {
    const bundle = pageBundles.find((entry) => entry.file === file);
    if (!bundle) {
      throw new Error(`chrome family lists ${file} but it is not a page bundle`);
    }
    docs.push(bundle.document);
  }
  return docs.join(", ");
}

export const bundles = [
  {
    file: "src/base.scss",
    document: 'url-prefix("https://gelbooru.com")',
  },
  ...Object.entries(chromeFamilies).map(([id, files]) => ({
    file: `src/chrome-${id}.scss`,
    document: documentsFor(files),
  })),
  ...pageBundles,
];

export const exportFile = "gelbooru.user.css";
export const exportMinFile = "gelbooru.min.user.css";

export const preview = {
  file: "scripts/preview.mjs",
  out: "preview/post-list.webp",
};

const live = { userscriptOnly: true };

export const snapshotPages = [
  { id: "homepage", url: "https://gelbooru.com/" },
  {
    id: "post-list",
    url: "https://gelbooru.com/index.php?page=post&s=list&tags=all",
  },
  {
    id: "post-view",
    explore: {
      from: "post-list",
      try: [
        {
          href: /page=post&(?:amp;)?s=view&(?:amp;)?id=(\d+)/,
          url: "https://gelbooru.com/index.php?page=post&s=view&id=$1",
        },
      ],
    },
  },
  {
    id: "post-add",
    url: "https://gelbooru.com/index.php?page=post&s=add",
    ...live,
  },
  { id: "comment-list", url: "https://gelbooru.com/index.php?page=comment&s=list" },
  { id: "tags-list", url: "https://gelbooru.com/index.php?page=tags&s=list" },
  {
    id: "tags-implications",
    url: "https://gelbooru.com/index.php?page=tags&s=implications",
  },
  {
    id: "tags-edit",
    explore: {
      from: "tags-list",
      try: [
        {
          href: /page=tags&(?:amp;)?s=edit&(?:amp;)?tag=([^"'&\s<>]+)/,
          url: "https://gelbooru.com/index.php?page=tags&s=edit&tag=$1",
        },
      ],
    },
    ...live,
  },
  {
    id: "tags-saved-search",
    url: "https://gelbooru.com/index.php?page=tags&s=saved_search",
    ...live,
  },
  { id: "alias-list", url: "https://gelbooru.com/index.php?page=alias&s=list" },
  { id: "wiki-list", url: "https://gelbooru.com/index.php?page=wiki&s=list" },
  {
    id: "wiki-view",
    explore: {
      from: "wiki-list",
      try: [
        {
          href: /page=wiki&(?:amp;)?s=view&(?:amp;)?id=(\d+)/,
          url: "https://gelbooru.com/index.php?page=wiki&s=view&id=$1",
        },
        {
          href: /href="(index\.php\?page=wiki&(?:amp;)?s=(?:view|list)&(?:amp;)?search=[^"]+)"/,
          url: "https://gelbooru.com/$1",
        },
      ],
    },
  },
  {
    id: "wiki-create",
    url: "https://gelbooru.com/index.php?page=wiki&s=create",
    ...live,
  },
  {
    id: "wiki-edit",
    explore: {
      from: "wiki-list",
      try: [
        {
          href: /page=wiki&(?:amp;)?s=(?:view|edit)&(?:amp;)?id=(\d+)/,
          url: "https://gelbooru.com/index.php?page=wiki&s=edit&id=$1",
        },
      ],
    },
    ...live,
  },
  {
    id: "wiki-history",
    explore: {
      from: "wiki-list",
      try: [
        {
          href: /page=wiki&(?:amp;)?s=(?:view|edit)&(?:amp;)?id=(\d+)/,
          url: "https://gelbooru.com/index.php?page=wiki&s=history&id=$1",
        },
      ],
    },
    ...live,
  },
  { id: "pool-list", url: "https://gelbooru.com/index.php?page=pool&s=list" },
  {
    id: "pool-show",
    url: "https://gelbooru.com/index.php?page=pool&s=show&id=73820",
  },
  {
    id: "pool-add",
    url: "https://gelbooru.com/index.php?page=pool&s=add",
    ...live,
  },
  { id: "forum-list", url: "https://gelbooru.com/index.php?page=forum&s=list" },
  {
    id: "forum-view",
    url: "https://gelbooru.com/index.php?page=forum&s=view&id=484",
  },
  {
    id: "forum-add",
    url: "https://gelbooru.com/index.php?page=forum&s=add",
    ...live,
  },
  {
    id: "extras-artists",
    url: "https://gelbooru.com/index.php?page=extras&s=artists",
  },
  {
    id: "extras-patreon",
    url: "https://gelbooru.com/index.php?page=extras&s=patreon",
  },
  { id: "dmca", url: "https://gelbooru.com/index.php?page=dmca&s=index" },
  { id: "tracker-list", url: "https://gelbooru.com/index.php?page=tracker&s=list" },
  {
    id: "tracker-view",
    url: "https://gelbooru.com/index.php?page=tracker&s=view&id=1521",
  },
  {
    id: "tracker-changelog",
    url: "https://gelbooru.com/index.php?page=tracker&s=changelog",
  },
  {
    id: "tracker-roadmap",
    url: "https://gelbooru.com/index.php?page=tracker&s=roadmap",
  },
  {
    id: "tracker-create-ticket",
    url: "https://gelbooru.com/index.php?page=tracker&s=create_ticket",
    ...live,
  },
  {
    id: "favorites-view",
    url: "https://gelbooru.com/index.php?page=favorites&s=view",
    ...live,
  },
  {
    id: "account-home",
    url: "https://gelbooru.com/index.php?page=account&s=home",
    ...live,
  },
  {
    id: "account-options",
    url: "https://gelbooru.com/index.php?page=account&s=options",
    ...live,
  },
  {
    id: "account-profile",
    url: "https://gelbooru.com/index.php?page=account&s=profile",
    ...live,
  },
  {
    id: "account-change-password",
    url: "https://gelbooru.com/index.php?page=account&s=change_password",
    ...live,
  },
  {
    id: "account-change-avatar",
    url: "https://gelbooru.com/index.php?page=account&s=change_avatar",
    ...live,
  },
  {
    id: "account-report",
    url: "https://gelbooru.com/index.php?page=account&s=report",
    ...live,
  },
  {
    id: "account-tag-edits",
    url: "https://gelbooru.com/index.php?page=account&s=tag_edits",
    ...live,
  },
  {
    id: "account-view-user-comments",
    url: "https://gelbooru.com/index.php?page=account&s=view_user_comments",
    ...live,
  },
  {
    id: "conversation-create",
    url: "https://gelbooru.com/index.php?page=conversation&s=create",
    ...live,
  },
  {
    id: "conversation-view",
    explore: {
      from: "conversation-list",
      try: [
        {
          href: /page=conversation&(?:amp;)?s=view&(?:amp;)?id=(\d+)/,
          url: "https://gelbooru.com/index.php?page=conversation&s=view&id=$1",
        },
      ],
    },
    ...live,
  },
  {
    id: "conversation-list",
    url: "https://gelbooru.com/index.php?page=conversation&s=list",
    ...live,
  },
  {
    id: "gmail-home",
    url: "https://gelbooru.com/index.php?page=gmail&s=home",
    ...live,
  },
  {
    id: "gmail-manage",
    url: "https://gelbooru.com/index.php?page=gmail&s=manage",
    ...live,
  },
  { id: "help", url: "https://gelbooru.com/index.php?page=help" },
  {
    id: "history",
    url: "https://gelbooru.com/index.php?page=history",
    ...live,
  },
  {
    id: "redeemcode",
    url: "https://gelbooru.com/redeemCode.php",
    ...live,
  },
  { id: "tos", url: "https://gelbooru.com/tos.php" },
  { id: "aboutus", url: "https://gelbooru.com/index.php?page=aboutus" },
];
