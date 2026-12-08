// Ten real BlogSEO articles (blogseo.io/blog, read 8 Dec 2026), each turned into a creator brief.
// Every point in "beats" comes from that article's own headings or takeaway. Hooks and frames are Dhruv's writing.

export const SITE = {
  articles: 296, // /blog/ URLs in blogseo.io/sitemap.xml, 8 Dec 2026
  customers: "1,250+", // blogseo.io homepage
  rate: "$1,500", // per 1M views, blogseo.io/creator-program
  creators: "15–30", // creator team size in the Creative Strategist job post
};

export const FORMATS = {
  screen: { label: "Screen record + face", color: "#1890FF" },
  split: { label: "Split screen", color: "#7c5cff" },
  myth: { label: "Myth vs fact", color: "#f2552c" },
  talk: { label: "Talking head", color: "#00a870" },
  duet: { label: "Hot take / duet", color: "#e0a100" },
  board: { label: "Whiteboard", color: "#273177" },
};

export const BRIEFS = [
  {
    slug: "fix-crawled-currently-not-indexed",
    tag: "Indexing",
    short: "Crawled, not indexed",
    title: "Google Indexing Problems: Fix “Crawled Currently Not Indexed”",
    format: "screen",
    mascot: false,
    hooks: [
      "Google visited your page. Then it chose to ignore it.",
      "If Search Console says “crawled, currently not indexed”, watch this.",
      "Google can find your blog. It just doesn’t want to keep it yet.",
      "This Search Console status means “not good enough yet”.",
    ],
    beats: [
      { t: "3–12s", say: "This isn’t Google failing to find you. It read the page and decided not to keep it.", screen: "Search Console › Pages › the status row" },
      { t: "12–24s", say: "The usual reasons: the page adds little next to what already ranks, it repeats another page, or nothing links to it.", screen: "Three quick text pops, one per reason" },
      { t: "24–30s", say: "Fix those three first, then ask Google to look again.", screen: "Face to camera" },
    ],
    frames: ["Crawled ≠ indexed", "Google read it. Didn’t keep it.", "1. Thin next to what ranks", "2. Copy of another page", "3. Nothing links to it"],
    cta: "BlogSEO writes and links your articles for you. Free to start, link in bio.",
  },
  {
    slug: "zero-search-volume-keywords-worth-targeting",
    tag: "Zero vol",
    short: "Zero volume keywords",
    title: "Zero Search Volume Keywords: When Are They Worth Targeting?",
    format: "myth",
    mascot: true,
    hooks: [
      "Your keyword tool says 0 searches. Don’t trust it yet.",
      "Zero search volume doesn’t mean zero people.",
      "Skipping every “0 volume” keyword? You might be skipping buyers.",
      "Myth: if a keyword shows 0, nobody searches it.",
    ],
    beats: [
      { t: "3–12s", say: "That 0 is the tool’s estimate. It isn’t a count of real people.", screen: "Keyword tool showing 0 / mo, circled" },
      { t: "12–24s", say: "If customers already ask this question in emails or calls, it deserves a page.", screen: "Inbox screenshot with the question blurred in" },
      { t: "24–30s", say: "Then check Google. If nobody answers it well, that’s your gap.", screen: "Search results, weak answers highlighted" },
    ],
    frames: ["0 / mo ?", "It’s the tool’s guess", "Do customers ask it?", "Does Google answer it badly?", "Then write it"],
    cta: "BlogSEO finds keywords your competitors missed. Link in bio.",
  },
  {
    slug: "keyword-difficulty-scores-why-tools-disagree",
    tag: "Difficulty",
    short: "Tools disagree",
    title: "Keyword Difficulty Scores: Why Tools Disagree",
    format: "split",
    mascot: true,
    hooks: [
      "Same keyword. Three tools. Three different difficulty scores.",
      "A 25 in one SEO tool isn’t a 25 in another.",
      "Stop averaging your keyword difficulty scores.",
      "Which SEO tool is lying about this keyword?",
    ],
    beats: [
      { t: "3–12s", say: "Every tool uses its own formula, its own link data and its own snapshot of Google.", screen: "Three tool tabs side by side" },
      { t: "12–24s", say: "So compare keywords inside one tool. Never mix scores from different tools.", screen: "Two scores crossed out, one kept" },
      { t: "24–30s", say: "Then open the real results page and ask: can my site beat these?", screen: "Scroll the actual results" },
    ],
    frames: ["25? 48? 71?", "Different formulas", "Different link data", "Compare inside ONE tool", "Then check the real results"],
    cta: "BlogSEO picks winnable keywords for your site. Link in bio.",
  },
  {
    slug: "reddit-keyword-research-find-buyer-questions",
    tag: "Reddit",
    short: "Reddit keyword research",
    title: "Reddit Keyword Research: Find Questions Buyers Actually Ask",
    format: "screen",
    mascot: true,
    hooks: [
      "Your buyers are already writing your blog titles. On Reddit.",
      "A free keyword tool most people skip: Reddit.",
      "Search Reddit for “switching from” plus your category. Thank me later.",
      "Keyword tools give you numbers. Reddit gives you the real problem.",
    ],
    beats: [
      { t: "3–12s", say: "Reddit shows the problem in the buyer’s own words, with the reason behind it.", screen: "Scroll a real thread in your niche" },
      { t: "12–24s", say: "Search for decisions: “recommend”, “alternative”, “switching from”.", screen: "Type each phrase in the Reddit search bar" },
      { t: "24–30s", say: "Check Google for the same question. If nobody answers it well, write it.", screen: "Face to camera" },
    ],
    frames: ["r/ your niche", "“any recommendations?”", "“switching from…”", "Buyer words = blog titles", "Check Google, then write"],
    cta: "BlogSEO turns those questions into published articles. Link in bio.",
  },
  {
    slug: "how-to-find-blog-topics-in-google-people-also-ask",
    tag: "PAA",
    short: "People Also Ask",
    title: "How to Find Blog Topics in Google’s People Also Ask",
    format: "screen",
    mascot: true,
    hooks: [
      "Google tells you what to write next. It’s in this box.",
      "Click one question in “People also ask” and watch what happens.",
      "Out of blog ideas? Google keeps a free list.",
      "This Google box is a free content calendar.",
    ],
    beats: [
      { t: "3–12s", say: "Search a problem your customer has. Open the “People also ask” box.", screen: "Google results, box opening" },
      { t: "12–24s", say: "Every click loads more questions. Note each one with the search you used.", screen: "Box growing as you click" },
      { t: "24–30s", say: "Group the questions that need the same answer. Several questions often make one article.", screen: "Sticky notes grouped into 3 piles" },
    ],
    frames: ["People also ask ▾", "Click one…", "…get four more", "Group them", "One article, many answers"],
    cta: "BlogSEO finds topics and writes them for you. Free to start, link in bio.",
  },
  {
    slug: "ai-overview-seo-format-pages-for-citations",
    tag: "AI cite",
    short: "Get cited by AI",
    title: "AI Overview SEO: How to Format Pages for Citations",
    format: "talk",
    mascot: false,
    hooks: [
      "Want Google’s AI to quote your website? Fix the layout first.",
      "AI Overviews quote pages that are easy to copy from.",
      "Put the answer in your first lines. Here’s why.",
      "Why ChatGPT quotes your competitor and not you.",
    ],
    beats: [
      { t: "3–12s", say: "AI answers pick pages that are easy to pull from, easy to check and easy to credit.", screen: "An AI Overview with its source links" },
      { t: "12–24s", say: "Start with a short answer block. Define terms early. Show proof before opinions.", screen: "Article outline appearing line by line" },
      { t: "24–30s", say: "Write in small chunks with clear headings AI can reuse.", screen: "Face to camera" },
    ],
    frames: ["Answer block first", "Define terms early", "Proof before opinions", "Small chunks", "Clear headings"],
    cta: "BlogSEO formats every article for Google and AI answers. Link in bio.",
  },
  {
    slug: "seo-worth-it-small-businesses-2026",
    tag: "Worth it",
    short: "Is SEO worth it?",
    title: "Is SEO Worth It for Small Businesses in 2026?",
    format: "talk",
    mascot: true,
    hooks: [
      "Is SEO worth it for a small business in 2026? Honest answer.",
      "SEO won’t fix this week’s sales. Here’s when it does pay.",
      "Before you pay for SEO, ask yourself two questions.",
      "Small business owner? Don’t start SEO until you check this.",
    ],
    beats: [
      { t: "3–12s", say: "It pays when people already search for what you sell, and your site turns visitors into leads.", screen: "Face to camera, shop or desk behind" },
      { t: "12–24s", say: "It won’t help if you need sales this week or don’t have a clear offer yet.", screen: "Two red crosses pop up" },
      { t: "24–30s", say: "Judge it like any other channel: what it costs, how long it takes, what it can return.", screen: "Three words on screen: cost · time · return" },
    ],
    frames: ["Is SEO worth it?", "✔ People search for it", "✔ Your site converts", "✘ Need sales this week", "Cost · time · return"],
    cta: "BlogSEO is SEO a small team can afford. Free to start, link in bio.",
  },
  {
    slug: "artificial-intelligence-detector-what-it-cant-prove",
    tag: "Detector",
    short: "AI detectors",
    title: "Artificial Intelligence Detector: What It Can’t Prove",
    format: "duet",
    mascot: false,
    hooks: [
      "An AI detector score proves less than you think.",
      "That AI detector didn’t catch anything. It guessed.",
      "Your client ran your article through an AI detector. Here’s what that number means.",
      "Duet this with your scariest “98% AI” screenshot.",
    ],
    beats: [
      { t: "3–12s", say: "A detector gives a probability based on patterns. It’s a guess, not proof.", screen: "Detector score gauge" },
      { t: "12–24s", say: "It can’t prove who wrote it, whether it’s true, or whether it follows Google’s rules.", screen: "Three things crossed off a list" },
      { t: "24–30s", say: "Judge content on facts, usefulness and originality instead.", screen: "Face to camera" },
    ],
    frames: ["“98% AI” 😱", "It’s a probability", "Can’t prove who wrote it", "Can’t prove it’s true", "Judge facts + usefulness"],
    cta: "BlogSEO writes articles built on facts and your brand voice. Link in bio.",
  },
  {
    slug: "how-to-use-google-trends-to-plan-seasonal-blog-content",
    tag: "Trends",
    short: "Seasonal timing",
    title: "How to Use Google Trends to Plan Seasonal Blog Content",
    format: "screen",
    mascot: true,
    hooks: [
      "Writing your holiday blog post in December? You’re late.",
      "Google Trends tells you WHEN to post, not just what.",
      "Look at five years of Google Trends, not one.",
      "Post before the wave, not on top of it.",
    ],
    beats: [
      { t: "3–12s", say: "Open several years of search interest and find when it starts rising every year.", screen: "Google Trends, 5-year view" },
      { t: "12–24s", say: "Publish before that rise. Not at the peak.", screen: "Arrow on the start of each climb" },
      { t: "24–30s", say: "Trends shows interest, not search counts. Use it for timing.", screen: "Face to camera" },
    ],
    frames: ["📈 every year…", "Find the start of the climb", "Publish BEFORE it", "Not at the peak", "Timing, not volume"],
    cta: "BlogSEO plans and publishes on schedule while you sleep. Link in bio.",
  },
  {
    slug: "site-structure-hubs-orphan-pages",
    tag: "Orphans",
    short: "Orphan pages",
    title: "Site Structure for SEO: Build Hubs and Avoid Orphan Pages",
    format: "board",
    mascot: false,
    hooks: [
      "Some pages on your site have no links pointing to them. Google barely sees them.",
      "Random blog posts struggle. Hubs win.",
      "Your blog needs a map, not a pile.",
      "Draw your blog on paper. If a post floats alone, it’s an orphan.",
    ],
    beats: [
      { t: "3–12s", say: "An orphan page has no links from your other pages. Readers and Google struggle to find it.", screen: "One sticky note alone on a whiteboard" },
      { t: "12–24s", say: "Build hubs: one main page per topic that links to every related post.", screen: "Draw the hub in the middle" },
      { t: "24–30s", say: "Every new post links up to its hub and across to its neighbours.", screen: "Lines drawn between notes" },
    ],
    frames: ["Orphan page 🥲", "No links in", "Build a hub", "Link up to the hub", "Link across to neighbours"],
    cta: "BlogSEO adds the internal links for you. Link in bio.",
  },
];

export const MASCOT = [
  "how-to-find-blog-topics-in-google-people-also-ask",
  "how-to-use-google-trends-to-plan-seasonal-blog-content",
  "keyword-difficulty-scores-why-tools-disagree",
  "reddit-keyword-research-find-buyer-questions",
  "seo-worth-it-small-businesses-2026",
  "zero-search-volume-keywords-worth-targeting",
];
