export interface CatholicRssSource {
  id: string;
  name: string;
  shortName: string;
  rssUrl: string;
  websiteUrl: string;
  tagline: string;
  location: string;
}

export interface CatholicArticleItem {
  id: string;
  sourceId: string;
  sourceName: string;
  title: string;
  author: string;
  publishedDate: string;
  readTime: string;
  summary: string;
  content: string;
  link: string;
  imageUrl?: string;
  imageCredit?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  categories: string[];
  isFullContentLoaded?: boolean;
}

export const CATHOLIC_RSS_SOURCES: CatholicRssSource[] = [
  {
    id: 'st-paul-center',
    name: 'St. Paul Center',
    shortName: 'St. Paul Center',
    rssUrl: 'https://www.scotthahn.com/blog?format=rss',
    websiteUrl: 'https://stpaulcenter.com',
    tagline: 'Biblical theology for the Church — Dr. Scott Hahn & fellow scholars',
    location: 'Steubenville, USA'
  },
  {
    id: 'catholic-answers',
    name: 'Catholic Answers Magazine',
    shortName: 'Catholic Answers',
    rssUrl: 'https://www.catholic.com/feeds/magazine/rss',
    websiteUrl: 'https://www.catholic.com/magazine',
    tagline: 'Apologetics, Scripture, and clear explanations of the Catholic Faith',
    location: 'San Diego, USA'
  },
  {
    id: 'word-on-fire',
    name: 'Word on Fire',
    shortName: 'Word on Fire',
    rssUrl: 'https://www.wordonfire.org/articles/feed/',
    websiteUrl: 'https://www.wordonfire.org/articles/',
    tagline: 'Evangelization, culture, and theology led by Bishop Robert Barron',
    location: 'Winona-Rochester, USA'
  },
  {
    id: 'ewtn-news',
    name: 'EWTN News',
    shortName: 'EWTN News',
    rssUrl: 'https://www.ewtnnews.com/rss',
    websiteUrl: 'https://www.ewtnnews.com',
    tagline: 'Global Catholic news, Vatican coverage, and faithful reporting from EWTN',
    location: 'Vatican / Global'
  },
  {
    id: 'catholic-insight',
    name: 'Catholic Insight',
    shortName: 'Catholic Insight',
    rssUrl: 'https://catholicinsight.com/feed/',
    websiteUrl: 'https://catholicinsight.com',
    tagline: 'Cultural commentary, Catholic theology, and fidelity to Church teaching',
    location: 'Canada'
  },
  {
    id: 'aleteia',
    name: 'Aleteia',
    shortName: 'Aleteia',
    rssUrl: 'https://aleteia.org/feed/',
    websiteUrl: 'https://aleteia.org',
    tagline: 'Catholic spirituality, lifestyle, saints, and global Church stories',
    location: 'Rome / International'
  },
  {
    id: 'spirit-daily',
    name: 'Spirit Daily',
    shortName: 'Spirit Daily',
    rssUrl: 'https://spiritdailyblog.com/feed',
    websiteUrl: 'https://spiritdaily.org',
    tagline: 'Catholic spirituality, mystical insight, Marian devotion, and signs of the times',
    location: 'United States'
  },
  {
    id: 'sign-org',
    name: 'Signs & Wonders for Our Times (sign.org)',
    shortName: 'sign.org',
    rssUrl: 'https://sign.org/feed/',
    websiteUrl: 'https://sign.org',
    tagline: 'Marian devotion, Eucharistic miracles, and Signs & Wonders for Our Times',
    location: 'United States'
  },
  {
    id: 'ncregister',
    name: 'National Catholic Register',
    shortName: 'National Catholic Register',
    rssUrl: 'https://www.ncregister.com/feeds/general-news.xml',
    websiteUrl: 'https://www.ncregister.com',
    tagline: 'Fidelity to the Magisterium — EWTN Catholic News & Analysis',
    location: 'United States'
  },
  {
    id: 'us-catholic',
    name: 'U.S. Catholic',
    shortName: 'U.S. Catholic',
    rssUrl: 'https://uscatholic.org/feed/',
    websiteUrl: 'https://uscatholic.org',
    tagline: 'Faith in real life — Catholic theology, liturgy, and religion features',
    location: 'Chicago, USA'
  },
  {
    id: 'catholic-register',
    name: 'Catholic Register',
    shortName: 'Catholic Register',
    rssUrl: 'https://www.catholicregister.org/rss',
    websiteUrl: 'https://www.catholicregister.org/features',
    tagline: 'Canada’s national Catholic newspaper — features, faith, and global Church reporting',
    location: 'Toronto, Canada'
  },
  {
    id: 'catholic-digest',
    name: 'Catholic Digest',
    shortName: 'Catholic Digest',
    rssUrl: 'https://www.catholicdigest.com/feed/',
    websiteUrl: 'https://www.catholicdigest.com',
    tagline: 'Trusted Catholic family living, faith stories, and devotion since 1936',
    location: 'United States'
  },
  {
    id: 'cerc',
    name: 'Catholic Education Resource Center',
    shortName: 'CERC',
    rssUrl: 'https://catholiceducation.org/feed/',
    websiteUrl: 'https://www.catholiceducation.org',
    tagline: 'In-depth scholarship on Catholic history, philosophy, bioethics, and apologetics',
    location: 'Vancouver / International'
  },
  {
    id: 'church-life-journal',
    name: 'Church Life Journal — University of Notre Dame',
    shortName: 'Church Life Journal',
    rssUrl: 'https://churchlifejournal.nd.edu/articles.atom',
    websiteUrl: 'https://churchlifejournal.nd.edu',
    tagline: 'Theology, liturgy, and culture from the McGrath Institute for Church Life at the University of Notre Dame',
    location: 'Notre Dame, Indiana, USA'
  },
  {
    id: 'catholic-exchange',
    name: 'Catholic Exchange',
    shortName: 'Catholic Exchange',
    rssUrl: 'https://catholicexchange.com/feed/',
    websiteUrl: 'https://catholicexchange.com',
    tagline: 'Catholic spirituality, Scripture reflections, and daily Christian living',
    location: 'United States'
  },
  {
    id: 'churchpop',
    name: 'ChurchPOP',
    shortName: 'ChurchPOP',
    rssUrl: 'https://www.churchpop.com/rss/',
    websiteUrl: 'https://www.churchpop.com',
    tagline: 'Catholic faith, culture, saints, miracles, and joyful evangelization',
    location: 'United States / Global'
  },
  {
    id: 'crux',
    name: 'Crux',
    shortName: 'Crux',
    rssUrl: 'https://cruxnow.com/feed/',
    websiteUrl: 'https://cruxnow.com',
    tagline: 'Taking the Catholic pulse — independent Vatican and global Church journalism',
    location: 'Rome / Global'
  },
  {
    id: 'america-magazine',
    name: 'America Magazine',
    shortName: 'America Magazine',
    rssUrl: 'https://www.americamagazine.org/feed/',
    websiteUrl: 'https://www.americamagazine.org',
    tagline: 'The Jesuit Review of Faith & Culture — Catholic commentary, spirituality, and Church news',
    location: 'New York, USA'
  },
  {
    id: 'magis-center',
    name: 'Magis Center',
    shortName: 'Magis Center',
    rssUrl: 'https://www.magiscenter.com/blog/rss.xml',
    websiteUrl: 'https://www.magiscenter.com/blog',
    tagline: 'Reason, science, faith, and Catholic apologetics founded by Fr. Robert Spitzer, S.J.',
    location: 'Garden Grove, USA'
  },
  {
    id: 'franciscan-media',
    name: 'Franciscan Media',
    shortName: 'Franciscan Media',
    rssUrl: 'https://www.franciscanmedia.org/feed/',
    websiteUrl: 'https://www.franciscanmedia.org',
    tagline: 'Franciscan spirituality, St. Anthony Messenger, Saint of the Day, and daily reflections',
    location: 'Cincinnati, USA'
  }
];

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#8217;|&#039;|&apos;|&rsquo;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&#8220;|&quot;|&ldquo;/g, '"')
    .replace(/&#8221;|&rdquo;/g, '"')
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8230;|&hellip;/g, '…')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x([0-9a-fA-F]+);/g, (_match, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_match, dec) => String.fromCharCode(parseInt(dec, 10)));
}

function stripHtmlAndFormatParagraphs(html: string): string {
  const decoded = decodeHtmlEntities(html);
  return decoded
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<footer[^>]*>undefined<\/footer>/gi, '')
    .replace(/<figcaption[\s\S]*?<\/figcaption>/gi, '')
    .replace(/<div[^>]+class=["'][^"']*ns-product-description[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<\/(p|div|h1|h2|h3|h4|blockquote|li)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\bundefined\b/g, '')
    .replace(/\s*\[(?:…|\.\.\.)\]\s*$/g, '…')
    .replace(/The post [\s\S]*? (?:appeared first|first appeared) on [\s\S]*?\./gi, '')
    .replace(/Continue reading[\s\S]*$/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function isLiveCatholicArticle(article: CatholicArticleItem): boolean {
  return article.id.includes('-live-');
}

export interface HeroRightArticleConfig {
  id: string;
  sourceId: string;
  sourceName: string;
  title: string;
  author: string;
  byline: string;
  link: string;
  publishedDate: string;
  readTime: string;
  summary: string;
  imageUrl?: string;
  imagePosition?: string;
  isLead?: boolean;
}

export const HERO_RIGHT_ARTICLES: HeroRightArticleConfig[] = [
  {
    id: 'aleteia-our-homes-places-of-gods-presence-pope-leo',
    sourceId: 'aleteia',
    sourceName: 'Aleteia',
    title: 'Our homes are places of God’s presence: Pope Leo',
    author: 'Kathleen N. Hattrup',
    byline: 'by Kathleen N. Hattrup',
    link: 'https://aleteia.org/2026/12/27/our-homes-are-places-of-gods-presence-pope-leo/',
    publishedDate: 'December 27, 2026',
    readTime: '5 min read',
    summary: 'In his Feast of the Holy Family Angelus address, Pope Leo XIV reminded the faithful that our homes are privileged places of God’s presence where Jesus is born anew each day.',
    imageUrl: '/images/sunday-stories/pope-leo-homes-presence.jpg',
    imagePosition: 'object-top',
    isLead: true
  },
  {
    id: 'aleteia-7-little-known-catholic-traditions-2027',
    sourceId: 'aleteia',
    sourceName: 'Aleteia',
    title: '7 little-known Catholic traditions to try in 2027',
    author: 'Cerith Gardiner',
    byline: 'by Cerith Gardiner',
    link: 'https://aleteia.org/2026/12/29/7-little-known-catholic-traditions-to-try-in-2027/',
    publishedDate: 'December 29, 2026',
    readTime: '5 min read',
    summary: 'From chalking your front door at Epiphany to planting a Mary garden, these time-honored Catholic customs bring extra beauty, prayer, and joy into the year ahead.',
    imageUrl: '/images/sunday-stories/catholic-traditions-2027.jpg',
    imagePosition: 'object-center'
  },
  {
    id: 'ewtn-plenary-indulgence-end-2026-beginning-2027',
    sourceId: 'ewtn-news',
    sourceName: 'EWTN News',
    title: 'How to obtain a plenary indulgence for the end of 2026 and the beginning of 2027',
    author: 'Diego López Marina',
    byline: 'by Diego López Marina',
    link: 'https://www.ewtnnews.com/vatican/how-to-obtain-a-plenary-indulgence-for-the-end-of-2026-and-the-beginning-of-2027',
    publishedDate: 'December 31, 2026',
    readTime: '4 min read',
    summary: 'The Catholic Church offers special plenary indulgences at the close of 2026 through the public recitation of the Te Deum and at the start of 2027 through the Veni Creator Spiritus.',
    imageUrl: '/images/sunday-stories/plenary-indulgence-2026-2027.jpg',
    imagePosition: 'object-center'
  }
];

function normalizeMatchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[^a-z0-9']+/g, ' ')
    .trim();
}

function normalizeMatchUrl(url: string): string {
  return url
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/[?#].*$/, '')
    .replace(/\/+$/, '')
    .trim();
}

export function createHeroRightArticleStub(config: HeroRightArticleConfig): CatholicArticleItem {
  return {
    id: config.id,
    sourceId: config.sourceId,
    sourceName: config.sourceName,
    title: config.title,
    author: config.author,
    publishedDate: config.publishedDate,
    readTime: config.readTime,
    summary: config.summary,
    content: config.summary,
    link: config.link,
    imageUrl: config.imageUrl,
    categories: ['Featured', config.sourceName],
    isFullContentLoaded: false
  };
}

export function matchesRequestedCatholicArticle(
  article: CatholicArticleItem,
  requestedId: string
): boolean {
  if (!requestedId) return false;
  if (article.id === requestedId) return true;

  const lowerTitle = normalizeMatchText(article.title || '');
  const normLink = normalizeMatchUrl(article.link || '');

  if (
    requestedId === 'ce-marys-motherhood-heals-souls-families' ||
    requestedId.includes('marys-motherhood-heals-souls-and-families')
  ) {
    return (
      article.id === 'ce-marys-motherhood-heals-souls-families' ||
      normLink.includes('marys-motherhood-heals-souls-and-families') ||
      lowerTitle.includes('motherhood heals souls and families')
    );
  }

  if (
    requestedId === 'aleteia-our-homes-places-of-gods-presence-pope-leo' ||
    requestedId.includes('our-homes-are-places-of-gods-presence')
  ) {
    return (
      article.id === 'aleteia-our-homes-places-of-gods-presence-pope-leo' ||
      normLink.includes('our-homes-are-places-of-gods-presence-pope-leo') ||
      lowerTitle.includes('our homes are places of god')
    );
  }

  if (
    requestedId === 'aleteia-7-little-known-catholic-traditions-2027' ||
    requestedId.includes('7-little-known-catholic-traditions')
  ) {
    return (
      article.id === 'aleteia-7-little-known-catholic-traditions-2027' ||
      normLink.includes('7-little-known-catholic-traditions-to-try-in-2027') ||
      lowerTitle.includes('7 little known catholic traditions')
    );
  }

  if (
    requestedId === 'ewtn-plenary-indulgence-end-2026-beginning-2027' ||
    requestedId.includes('plenary-indulgence-for-the-end-of-2026')
  ) {
    return (
      article.id === 'ewtn-plenary-indulgence-end-2026-beginning-2027' ||
      normLink.includes('how-to-obtain-a-plenary-indulgence-for-the-end-of-2026') ||
      lowerTitle.includes('plenary indulgence for the end of 2026')
    );
  }

  if (
    requestedId === 'spc-our-true-home-feast-holy-family' ||
    requestedId.includes('our-true-home')
  ) {
    return (
      article.id === 'spc-our-true-home-feast-holy-family' ||
      normLink.includes('our-true-home') ||
      lowerTitle.includes('our true home')
    );
  }

  if (
    requestedId === 'aleteia-pope-leo-christmas-greetings-urbi-et-orbi' ||
    requestedId.includes('pope-leos-christmas-greetings-and-urbi-et-orbi-blessing')
  ) {
    return (
      article.id === 'aleteia-pope-leo-christmas-greetings-urbi-et-orbi' ||
      normLink.includes('pope-leos-christmas-greetings-and-urbi-et-orbi-blessing') ||
      lowerTitle.includes('christmas greetings and urbi et orbi')
    );
  }

  if (
    requestedId === 'wof-nativity-scene-gift-from-st-francis' ||
    requestedId.includes('nativity-scene-a-gift-from-st-francis')
  ) {
    return (
      article.id === 'wof-nativity-scene-gift-from-st-francis' ||
      normLink.includes('the-nativity-scene-a-gift-from-st-francis') ||
      lowerTitle.includes('the nativity scene a gift from st francis')
    );
  }

  if (
    requestedId === 'ci-pope-leo-christmas-search-lost-humanity' ||
    requestedId.includes('search-for-lost-humanity')
  ) {
    return (
      article.id === 'ci-pope-leo-christmas-search-lost-humanity' ||
      normLink.includes('pope-leo-xiv-christmas-reveals-gods-search-for-lost-humanity') ||
      lowerTitle.includes('christmas reveals god')
    );
  }

  if (
    requestedId === 'ci-relic-christs-manger-rome-incarnation' ||
    requestedId.includes('relic-of-christs-manger')
  ) {
    return (
      article.id === 'ci-relic-christs-manger-rome-incarnation' ||
      normLink.includes('relic-of-christs-manger-preserved-in-rome') ||
      lowerTitle.includes('relic of christ')
    );
  }

  if (
    requestedId === 'ci-why-christmas-matters-george-weigel' ||
    requestedId.includes('why-christmas-matters')
  ) {
    return (
      article.id === 'ci-why-christmas-matters-george-weigel' ||
      normLink.includes('why-christmas-matters') ||
      lowerTitle === 'why christmas matters'
    );
  }

  if (
    requestedId === 'aleteia-meditate-joy-christmas-st-ephrem' ||
    requestedId.includes('meditate-on-the-joy-of-christmas-with-st-ephrem')
  ) {
    return (
      article.id === 'aleteia-meditate-joy-christmas-st-ephrem' ||
      normLink.includes('meditate-on-the-joy-of-christmas-with-st-ephrem') ||
      lowerTitle.includes('meditate on the joy of christmas with st ephrem')
    );
  }

  if (
    requestedId === 'spc-one-who-is-coming-advent-3' ||
    requestedId.includes('one-who-is-coming')
  ) {
    return (
      article.id === 'spc-one-who-is-coming-advent-3' ||
      normLink.includes('one-who-is-coming') ||
      lowerTitle.includes('one who is coming')
    );
  }

  if (
    requestedId === 'ewtn-jubilee-year-our-lady-of-guadalupe' ||
    requestedId.includes('jubilee-year-of-our-lady-of-guadalupe')
  ) {
    return (
      article.id === 'ewtn-jubilee-year-our-lady-of-guadalupe' ||
      normLink.includes('8-things-to-know-about-the-jubilee-year-of-our-lady-of-guadalupe') ||
      lowerTitle.includes('8 things to know about the jubilee year of our lady of guadalupe')
    );
  }

  if (
    requestedId === 'wof-american-marvel-miguel-cabrera-tilma' ||
    requestedId.includes('miguel-cabrera')
  ) {
    return (
      article.id === 'wof-american-marvel-miguel-cabrera-tilma' ||
      normLink.includes('american-marvel-miguel-cabrera') ||
      lowerTitle.includes('american marvel miguel cabrera')
    );
  }

  if (
    requestedId === 'ewtn-mother-mary-magdalene-virgin-mary-zero-ad' ||
    requestedId.includes('zero-a-d')
  ) {
    return (
      article.id === 'ewtn-mother-mary-magdalene-virgin-mary-zero-ad' ||
      normLink.includes('her-mother-played-mary-magdalene') ||
      lowerTitle.includes('her mother played mary magdalene')
    );
  }

  if (
    requestedId === 'lords-day-prepare-way-for-lord' ||
    requestedId.includes('prepare-way-for-lord')
  ) {
    return (
      article.id === 'lords-day-prepare-way-for-lord' ||
      lowerTitle.includes('prepare a way for the lord')
    );
  }

  if (
    requestedId === 'spc-straighten-the-path-advent-2' ||
    requestedId.includes('straighten-the-path')
  ) {
    return (
      article.id === 'spc-straighten-the-path-advent-2' ||
      normLink.includes('straighten-the-path') ||
      lowerTitle.includes('straighten the path')
    );
  }

  if (
    requestedId === 'ewtn-nobel-laureates-pope-leo-ai' ||
    requestedId.includes('nobel-laureates-meet-pope-leo')
  ) {
    return (
      article.id === 'ewtn-nobel-laureates-pope-leo-ai' ||
      normLink.includes('nobel-laureates-meet-pope-leo') ||
      lowerTitle.includes('nobel laureates meet pope leo')
    );
  }

  if (
    requestedId === 'ewtn-vatican-approves-us-english-bible-mass' ||
    requestedId.includes('vatican-approves-us-bishops-new-english-bible')
  ) {
    return (
      article.id === 'ewtn-vatican-approves-us-english-bible-mass' ||
      normLink.includes('vatican-approves-us-bishops') ||
      lowerTitle.includes('vatican approves u s bishops new english bible')
    );
  }

  if (
    requestedId === 'ncregister-watch-as-advent-begins' ||
    requestedId.includes('112926-sunday-guide') ||
    requestedId.includes('watch-as-advent-begins')
  ) {
    return (
      normLink.includes('112926-sunday-guide') ||
      lowerTitle.includes('watch as advent begins')
    );
  }

  if (
    requestedId === 'catholic-exchange-christ-the-king' ||
    requestedId.includes('how-is-christ-the-king-in-your-life')
  ) {
    return (
      normLink.includes('how-is-christ-the-king-in-your-life') ||
      lowerTitle.includes('how is christ the king in your life')
    );
  }

  if (
    requestedId === 'aleteia-peru-homecoming' ||
    requestedId.includes('what-a-homecoming')
  ) {
    return (
      normLink.includes('what-a-homecoming-popes-arrival-in-peru') ||
      lowerTitle.includes('what a homecoming')
    );
  }

  if (/^https?:\/\//i.test(requestedId)) {
    const reqUrl = normalizeMatchUrl(requestedId);
    if (reqUrl && normLink && normLink === reqUrl) return true;
  }

  const heroEntry = HERO_RIGHT_ARTICLES.find(h => h.id === requestedId);
  if (heroEntry) {
    const heroUrl = normalizeMatchUrl(heroEntry.link);
    const heroTitle = normalizeMatchText(heroEntry.title);
    if (heroUrl && normLink && normLink === heroUrl) return true;
    if (heroTitle && lowerTitle && (lowerTitle === heroTitle || lowerTitle.includes(heroTitle) || heroTitle.includes(lowerTitle))) {
      return true;
    }
  }

  return false;
}

export function parseRssXmlToArticles(
  xmlText: string,
  source: CatholicRssSource
): CatholicArticleItem[] {
  const parsedWithTs: { item: CatholicArticleItem; ts: number; order: number }[] = [];
  const seenTitles = new Set<string>();
  const rawItems = xmlText.split(/<(?:item|entry)[\s>]/i).slice(1);

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  for (let i = 0; i < Math.min(rawItems.length, 30); i++) {
    const raw = rawItems[i];
    const titleMatch =
      raw.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/i) ||
      raw.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const linkTextMatch =
      raw.match(/<link><!\[CDATA\[([\s\S]*?)\]\]><\/link>/i) ||
      raw.match(/<link[^>]*>([^<\s][^<]*)<\/link>/i);
    const atomLinkMatch =
      raw.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["'][^>]*\/?>/i) ||
      raw.match(/<link[^>]*href=["']([^"']+)["'][^>]*rel=["']alternate["'][^>]*\/?>/i) ||
      raw.match(/<link(?![^>]*rel=["'](?:self|enclosure)["'])[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
    const descMatch =
      raw.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/i) ||
      raw.match(/<description[^>]*>([\s\S]*?)<\/description>/i) ||
      raw.match(/<summary[^>]*>\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*<\/summary>/i) ||
      raw.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i);
    const contentMatch =
      raw.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/i) ||
      raw.match(/<content:encoded[^>]*>([\s\S]*?)<\/content:encoded>/i) ||
      raw.match(/<content(?:\s[^>]*)?>\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*<\/content>/i) ||
      raw.match(/<content(?:\s[^>]*)?>([\s\S]*?)<\/content>/i);
    const creatorMatch =
      raw.match(/<dc:creator><!\[CDATA\[([\s\S]*?)\]\]><\/dc:creator>/i) ||
      raw.match(/<dc:creator[^>]*>([\s\S]*?)<\/dc:creator>/i) ||
      raw.match(/<author>\s*<name[^>]*>([\s\S]*?)<\/name>[\s\S]*?<\/author>/i) ||
      raw.match(/<author[^>]*>([\s\S]*?)<\/author>/i);
    const pubDateMatch =
      raw.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) ||
      raw.match(/<dc:date[^>]*>([\s\S]*?)<\/dc:date>/i) ||
      raw.match(/<published[^>]*>([\s\S]*?)<\/published>/i) ||
      raw.match(/<updated[^>]*>([\s\S]*?)<\/updated>/i);

    const mediaMatch =
      raw.match(/<media:content[^>]+url=["']([^"']+\.(?:jpg|jpeg|png|webp)[^"']*)["']/i) ||
      raw.match(/<enclosure[^>]+url=["']([^"']+\.(?:jpg|jpeg|png|webp)[^"']*)["']/i) ||
      raw.match(/<link[^>]+rel=["']enclosure["'][^>]+href=["']([^"']+\.(?:jpg|jpeg|png|webp)[^"']*)["']/i) ||
      raw.match(/<link[^>]+href=["']([^"']+\.(?:jpg|jpeg|png|webp)[^"']*)["'][^>]+rel=["']enclosure["']/i) ||
      raw.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i) ||
      (contentMatch && contentMatch[1].match(/<img[^>]+src=["']([^"']+)["']/i)) ||
      (descMatch && descMatch[1].match(/<img[^>]+src=["']([^"']+)["']/i));

    const categoryMatches = Array.from(
      raw.matchAll(/<category>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/category>/gi)
    ).map(m => decodeHtmlEntities(m[1]).trim()).filter(Boolean);

    const rawTitle = titleMatch ? decodeHtmlEntities(titleMatch[1]).trim() : '';
    if (!rawTitle) continue;

    const normalizedTitleKey = rawTitle.toLowerCase();
    if (seenTitles.has(normalizedTitleKey)) continue;

    const extractedLink = linkTextMatch?.[1] || atomLinkMatch?.[1] || '';
    const link = extractedLink ? decodeHtmlEntities(extractedLink).trim() : source.websiteUrl;
    const rawDesc = descMatch ? descMatch[1] : '';
    const rawFullContent = contentMatch ? contentMatch[1] : rawDesc;

    let cleanSummary = stripHtmlAndFormatParagraphs(rawDesc);
    const cleanContent = stripHtmlAndFormatParagraphs(rawFullContent);

    if (!cleanSummary || cleanSummary.length < 70 || /^cna$/i.test(cleanSummary)) {
      cleanSummary = cleanContent;
    }

    const activeBody = cleanContent.length >= cleanSummary.length ? cleanContent : cleanSummary;
    const hasArticleLink = /^https?:\/\//i.test(link) && link !== source.websiteUrl;
    if (!activeBody || activeBody.length < 15) {
      if (!hasArticleLink || /\/videos?\//i.test(link)) {
        continue;
      }
    }
    const finalBody = activeBody && activeBody.length >= 15 ? activeBody : rawTitle;
    const finalSummary = cleanSummary && cleanSummary.length >= 15 ? cleanSummary : finalBody;

    seenTitles.add(normalizedTitleKey);

    let rawAuthor = creatorMatch
      ? stripHtmlAndFormatParagraphs(creatorMatch[1])
      : `${source.shortName} Editorial`;
    if (
      !rawAuthor ||
      /^(?:sd|admin|staff|editor|webmaster)$/i.test(rawAuthor) ||
      /grok|bot|admin|undefined/i.test(rawAuthor)
    ) {
      rawAuthor = source.id === 'spirit-daily' ? 'Spirit Daily' : `${source.shortName} Editorial`;
    }

    let publishedDate = todayFormatted;
    let timestampMs = 0;
    if (pubDateMatch && pubDateMatch[1]) {
      const cleanedDateStr = decodeHtmlEntities(pubDateMatch[1]).trim();
      const parsedDate = new Date(cleanedDateStr);
      if (!isNaN(parsedDate.getTime()) && parsedDate.getFullYear() >= 2020) {
        timestampMs = parsedDate.getTime();
        publishedDate = parsedDate.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        });
      }
    }

    const wordCount = finalBody.split(/\s+/).length;
    const mins = Math.max(3, Math.min(15, Math.round(wordCount / 180)));

    parsedWithTs.push({
      ts: timestampMs,
      order: i,
      item: {
        id: `${source.id}-live-${parsedWithTs.length}-${encodeURIComponent(rawTitle).slice(0, 24)}`,
        sourceId: source.id,
        sourceName: source.name,
        title: rawTitle,
        author: rawAuthor,
        publishedDate,
        readTime: `${mins} min read`,
        summary: finalSummary.slice(0, 340) + (finalSummary.length > 340 ? '…' : ''),
        content: finalBody,
        link,
        imageUrl: mediaMatch ? mediaMatch[1] : undefined,
        categories: categoryMatches.slice(0, 4),
        isFullContentLoaded: wordCount >= 320
      }
    });
  }

  parsedWithTs.sort((a, b) => {
    if (b.ts !== a.ts) return b.ts - a.ts;
    return a.order - b.order;
  });

  return parsedWithTs.map(entry => entry.item);
}

/**
 * Curated full-length Catholic articles per publication so every single source is immediately
 * readable in its entirety inside the website.
 */
export const CURATED_CATHOLIC_ARTICLES: CatholicArticleItem[] = [
  // Featured Main Story — Aleteia
  {
    id: 'aleteia-peru-homecoming',
    sourceId: 'aleteia',
    sourceName: 'Aleteia',
    title: 'What a homecoming! Pope’s arrival in Peru hits all the right notes',
    author: 'Kathleen N. Hattrup',
    publishedDate: 'November 12, 2026',
    readTime: '6 min read',
    summary: '“Today I understand how much of this land remains with me and how much of my own story also belongs to you,” said Pope Leo XIV when he met with the country’s leaders at the Gran Teatro Nacional in Lima on November 11, 2026.',
    content: `“Today I understand how much of this land remains with me and how much of my own story also belongs to you,” said Pope Leo XIV when he met with the country’s leaders at the Gran Teatro Nacional in Lima on November 11, 2026. Upon his arrival in his adopted homeland, the American-Peruvian Pope delivered a deeply personal speech, drawing on his firsthand experience as a missionary and bishop. He painted a picture of social vulnerabilities, drawing attention to the populations most exposed to violence and environmental risks.

His arrival Wednesday evening might be remembered as something of a Peruvian Papal Pandemonium: an estimated 3 million people lined the streets of Lima to get a glimpse of this Vicar of Christ who is very much their own.

Pope Leo XIV went to the government palace, where he was welcomed by President Keiko Fujimori, and listened to a children’s choir sing the Vatican anthem followed by the Peruvian national anthem. He appeared visibly moved as he sang along with the Peruvian anthem, an explicit sign of his attachment to his Peruvian nationality. He approached and embraced members of another children’s choir featuring young musicians with disabilities, before proceeding to the Gran Teatro Nacional for a meeting with officials that began forty minutes behind schedule.

In a warm speech, President Keiko Fujimori paid tribute to the long missionary service of “Padre Roberto” in the country, rejoicing at his return as Pope to bring “a message of faith, hope, and peace.” Welcoming elected officials from across political parties in the hall, she noted that the Pope’s historic visit represents an opportunity for national reconciliation.

“This return visit holds a very special meaning for me,” the Pope said. “My history with Peru began long before the Lord entrusted me with the Diocese of Chiclayo. For decades, I shared in the lives of its people, listened to their concerns, and learned from their faith. Many opened the doors of their homes to me, shared their table with me—and, of course, some good ceviche—and made me feel like one of their own. In 2015, I received Peruvian citizenship. That act symbolized a bond that this people had been weaving into my life long before. I recognize in those years a part of the journey through which the Lord was forming me as a shepherd. If I were granted the chance to relive those years, I would do so with joy, embracing both their happy moments and their difficulties. That is why I can tell you, with deep gratitude, that I am also returning to my homeland.”

Restoring trust

Addressing Peruvian leaders, the Holy Father expressed his desire that the Social Doctrine of the Church serve as a guide to enlighten and direct the efforts of all who work for the common good, urging a spirit of attentive listening that sees real human faces behind every statistic.

“Democratic life implies recognizing that no one has all the answers and that differences do not prevent us from sharing a sincere concern for the good of the country,” Pope Leo XIV told the assembly. “I would like to encourage everyone to cultivate honesty, integrity, and a willingness to engage with others—qualities that sustain trust among people and give strength to the life of institutions.”

Everyday peace

Referring to painful chapters in Peru’s history, the pontiff stated: “Past events deserve to be treated with justice and sensitivity, leaving room for harmony to grow and for differences to be addressed with respect.” Calling for everyday peace for families troubled by violent crime, he affirmed: “For families, peace has a very concrete meaning: going out to work without fear, caring for one’s children, and returning home with peace of mind. These are simple aspirations, but no one should be deprived of them.”

He voiced special concern for farmers, fishermen, small business owners, and Peruvian women—particularly those running community soup kitchens—praying that they may live free from violence and exploitation. Turning to stewardship of creation and the Amazon rainforest, he urged care for the environment and the communities who depend upon the land, recalling the solidarity shown during the 2017 El Niño floods.

“At the well of Saint Rose of Lima, generations of Peruvians have placed their petitions and hopes,” Pope Leo XIV concluded. “Today, from here, I too would like to place my prayer into that blessed well. Through the intercession of the Blessed Virgin Mary, Saint Rose, and all the saints and blessed of this land, I ask the Lord that the love of Christ may help you to recognize in every Peruvian a brother or sister, and in each one, yet another reason to love your homeland. May God bless Peru and all its people.”

Before turning in for the night, the Pope stepped out to spontaneously greet the joyful crowds gathered outside the Apostolic Nunciature, asking for their prayers for peace and reconciliation—and smilingly adding that they could continue the fiesta for a little longer, though not all night long, “or there won’t be peace in the morning!”`,
    link: 'https://aleteia.org/2026/11/12/what-a-homecoming-popes-arrival-in-peru-hits-all-the-right-notes/',
    imageUrl: '/images/sacred-art/pope_leo_lima_peru.jpg',
    imageCredit: 'SIMONE RISOLUTI | VATICAN MEDIA | AFP',
    categories: ['Church', 'Peru', 'Pope Leo XIV'],
    isFullContentLoaded: true
  },
  // 1. Aleteia
  {
    id: 'aleteia-curated-1',
    sourceId: 'aleteia',
    sourceName: 'Aleteia',
    title: 'How Five Minutes of Silent Adoration Before the Tabernacle Transforms the Weary Soul',
    author: 'Philip Kosloski',
    publishedDate: 'November 6, 2026',
    readTime: '5 min read',
    summary: 'Saints across the centuries—from St. Alphonsus Liguori to St. Teresa of Calcutta—testify that even a brief visit to Our Lord in the Blessed Sacrament brings supernatural peace that the world cannot give.',
    content: `In the rush of modern obligations, many Catholics feel they lack the time to make a full Holy Hour. Between family duties, work schedules, and the relentless stream of digital notifications, an uninterrupted sixty minutes in a quiet church can seem almost out of reach. Yet the great masters of the spiritual life continually remind us that Our Lord in the Tabernacle does not measure our visits by a stopwatch, but by the sincerity and constancy of our love.

Saint Alphonsus Liguori, Doctor of the Church and author of the beloved Visits to the Most Blessed Sacrament, wrote words that have consoled generations of believers: “Of all devotions, that of adoring Jesus in the Blessed Sacrament is the greatest after the sacraments, the one dearest to God and the one most helpful to us. Do not refuse to begin this devotion; forsaking the conversation of men, dwell each day, even if only for a brief time, in the company of Jesus Christ.”

When we step through the doors of a quiet parish church and kneel before the flickering red sanctuary lamp, we enter the real, substantial presence of Jesus Christ—Body, Blood, Soul, and Divinity. That small crimson flame is a silent herald proclaiming to every passerby: the King of Kings is here, waiting for His friends.

Venerable Fulton J. Sheen, who faithfully kept a daily Holy Hour throughout his priesthood, often encouraged laypeople who could not spare a full hour to begin with just five or ten minutes when passing a church on their commute. “You do not even need to recite long formulas of prayer,” he explained. “Simply look at Him, tell Him what weighs upon your heart, and let Him look upon you.”

Saint John Vianney, the Curé of Ars, once noticed an elderly farmer who sat motionless for long stretches in the front pew, gazing intently at the tabernacle. When the saint asked the old man what he said to Our Lord during those silent visits, the peasant replied with unforgettable simplicity: “Nothing. I look at Him, and He looks at me.”

Even five minutes of interior silence before the Blessed Sacrament acts like a spiritual anchor in the middle of a turbulent day. Rather than carrying our anxieties alone until evening, we cast them directly at the foot of the altar. In that brief pause, our perspective is restored: temporal worries shrink to their proper size in the light of eternity, resentment gives way to mercy, and we step back out into the world carrying the gentle peace of the Good Shepherd.`,
    link: 'https://aleteia.org',
    categories: ['Spirituality', 'Eucharistic Adoration', 'Prayer'],
    isFullContentLoaded: true
  },
  // 2. National Catholic Register
  {
    id: 'ncregister-curated-1',
    sourceId: 'ncregister',
    sourceName: 'National Catholic Register',
    title: 'Returning to the Sources: Why Eucharistic Reverence Is Drawing Young Adults to the Church',
    author: 'National Catholic Register Staff',
    publishedDate: 'November 6, 2026',
    readTime: '6 min read',
    summary: 'Across dioceses and university campuses, pastors report a remarkable surge in young Catholics seeking sacred silence, Gregorian chant, frequent Confession, and Eucharistic adoration.',
    content: `From university chaplaincies to historic urban parishes, a quiet spiritual awakening is unfolding among young adults. Far from seeking diluted doctrine or entertainment-driven liturgy, a new generation of Catholics is gravitating toward the perennial treasures of the Church: solemn celebration of the Holy Sacrifice of the Mass, candlelit Eucharistic Adoration, and uncompromising catechesis rooted in Sacred Scripture and the Catechism.

Chaplains interviewed by the Register across more than a dozen dioceses point to a deep hunger for transcendence in a hyper-digital, fragmented age. Raised in an environment where almost everything is ephemeral, commercialized, or ironic, young men and women are struck with awe when they encounter something ancient, sacred, and unchanging.

“When young people encounter the beauty of sacred liturgy and kneel before the Monstrance in profound silence, they realize the Church is not a social NGO or a self-help club—she is the mystical Bride of Christ,” one university chaplain explained. “They do not want the sanctuary to imitate the noise of the world they just walked out of; they want a foretaste of Heaven.”

In parishes where priests have restored sacred silence before Mass, introduced Gregorian chant and sacred polyphony, offered expanded hours for the Sacrament of Penance, and preached clearly on the Real Presence, pews are filling with young families and college students. Long lines outside confessionals on Saturday afternoons and during weeknight Holy Hours have become a hallmark of vibrant campus ministries.

Seminary rectors and religious vocations directors confirm the same pattern. Newly ordained priests and young women entering contemplative and apostolic religious communities consistently cite Eucharistic Adoration, the Liturgy of the Hours, and Marian devotion—especially the daily Rosary—as the soil in which their vocations took root.

Far from being nostalgic, this renewal is deeply missionary. Anchored by reverence at the altar, young Catholics are organizing street evangelization, serving in crisis pregnancy centers, feeding the homeless, and bringing fallen-away peers back to the sacraments—proving once again that authentic liturgical reverence is the beating heart of the New Evangelization.`,
    link: 'https://www.ncregister.com',
    categories: ['Church', 'Liturgy', 'Youth & Vocations'],
    isFullContentLoaded: true
  },
  // 3. CBCP News
  {
    id: 'cbcp-curated-1',
    sourceId: 'cbcp',
    sourceName: 'CBCP News',
    title: 'Philippine Bishops Call Faithful to Deeper Eucharistic Devotion and Charity for the Poor',
    author: 'CBCP News Service',
    publishedDate: 'November 6, 2026',
    readTime: '5 min read',
    summary: 'In a pastoral exhortation from Intramuros, Manila, the Catholic Bishops\' Conference of the Philippines urges parishes and Basic Ecclesial Communities to unite fervent prayer with concrete works of mercy.',
    content: `MANILA — The Catholic Bishops’ Conference of the Philippines (CBCP) has invited the faithful across the archipelago’s eighty-six ecclesiastical jurisdictions to renew their commitment to the Sunday Eucharist, family Rosary prayer, and compassionate service to the poor and marginalized.

Speaking from the CBCP headquarters in Intramuros, Manila, Church leaders emphasized that the vibrant popular piety of the Filipino people—manifested in deep devotion to the Santo Niño, Jesus Nazareno, and the Blessed Virgin Mary—reaches its fullest maturity when nourished by liturgical catechesis and lived out in integrity, honesty, and solidarity with those in need.

“Every parish church, barangay chapel, and adoration sanctuary across our islands must be a true wellspring of divine mercy,” the bishops noted in their pastoral reflection. “When we gather as one family around the Table of the Lord and receive the Bread of Life at Holy Mass, Christ Himself sends us forth to bind up wounds, feed the hungry, console the grieving, and defend the sanctity of human life and the family.”

The bishops highlighted the indispensable role of Basic Ecclesial Communities (BECs), or Gagmay’ng Kristohanong Katilingban, in bringing the Word of God into neighborhoods and rural villages. Where families gather weekly to pray over the Sunday Gospel readings and check on elderly or struggling neighbors, the parish becomes a living communion of communities.

Special attention was also given to young Filipinos and Overseas Filipino Workers (OFWs) who carry the Catholic faith across the globe. Calling Filipino migrants “modern-day missionaries of hope,” the bishops assured them of the maternal care of the Church at home and encouraged families separated by distance to remain united each evening through the praying of the Holy Rosary.

Concluding their message, the prelates entrusted the nation to the protection of the Immaculate Conception, Principal Patroness of the Philippines, praying that every Catholic household may shine as a domestic sanctuary of peace, truthfulness, and generous charity.`,
    link: 'https://cbcpnews.net/cbcpnews/',
    categories: ['Philippine Church', 'CBCP', 'Pastoral Life'],
    isFullContentLoaded: true
  },
  // 4. Catholic Digest
  {
    id: 'catholic-digest-curated-1',
    sourceId: 'catholic-digest',
    sourceName: 'Catholic Digest',
    title: 'Creating a Domestic Church: Seven Simple Ways to Keep the Liturgical Year Alive at Home',
    author: 'Catholic Digest Editorial',
    publishedDate: 'November 6, 2026',
    readTime: '5 min read',
    summary: 'From blessing the family table and praying the Angelus to celebrating baptismal patron saints, Catholic homes can reflect the beauty of the Church\'s sacred calendar every day.',
    content: `Saint John Chrysostom, the golden-mouthed Bishop of Constantinople, affectionately called the Christian family a “little church” (ecclesiola). Long before children study formal theology or memorize catechism definitions, they absorb the Catholic faith through the sights, sounds, prayers, and seasonal rhythms of their own home.

Building a vibrant domestic church does not require an elaborate budget or hours of preparation. Rather, it grows out of small, faithful habits woven gently into the fabric of ordinary family life:

1. Establish a Family Prayer Corner: Dedicate a small table or shelf in the living room with a crucifix, an image of Our Lady, a blessed candle, and the family Bible. Changing a small cloth runner to match the liturgical season—violet for Advent and Lent, white or gold for Christmas and Easter, green for Ordinary Time—visually teaches the whole household how the Church walks with Christ through the year.

2. Guard the Grace of the Family Meal: Beyond praying "Bless us, O Lord, and these Thy gifts" before eating, conclude evening meals during November—and throughout the year—with the traditional prayer for the faithful departed: "May the souls of the faithful departed, through the mercy of God, rest in peace. Amen."

3. Read the Daily Gospel Together: Reading just the day’s short Gospel passage at breakfast or dinner takes less than two minutes, yet over the course of a year it immerses the entire family in the life and parables of Jesus.

4. Celebrate Patron Saint Feast Days and Baptismal Anniversaries: Look up the date of each family member’s Baptism and the feast day of their patron saint. Serving a favorite dessert, lighting their baptismal candle, and reading a short biography of their patron saint reminds children that they belong to the royal family of God.

5. Keep a Small Font of Holy Water by the Front Door: Placing a small holy water font near the entrance allows parents and children to bless themselves with the Sign of the Cross whenever leaving for school or work, recalling their baptismal vows and invoking God’s protection.

6. Pause for the Angelus at Noon or Six O’Clock: Praying the three Hail Marys of the Angelus recalls the Incarnation right in the middle of our daily labors, uniting our work with Mary’s fiat.

7. End the Day with a Brief Examination of Conscience and Parental Blessing: Before children go to sleep, thanking God for three blessings from the day, asking forgiveness for any faults, and tracing a small Sign of the Cross on each child’s forehead plants a lifelong memory of the Father’s tender mercy.`,
    link: 'https://www.catholicdigest.com',
    categories: ['Catholic Family', 'Liturgical Living', 'Prayer'],
    isFullContentLoaded: true
  },
  // 5. Catholic Insight
  {
    id: 'catholic-insight-curated-1',
    sourceId: 'catholic-insight',
    sourceName: 'Catholic Insight',
    title: 'The Splendor of Truth in an Age of Relativism: Rediscovering Veritatis Splendor',
    author: 'Catholic Insight Contributors',
    publishedDate: 'November 6, 2026',
    readTime: '6 min read',
    summary: 'Why Pope St. John Paul II\'s moral encyclical remains the essential compass for Christian conscience, natural law, and authentic human freedom.',
    content: `More than three decades after its promulgation, Pope Saint John Paul II’s landmark encyclical Veritatis Splendor (“The Splendor of Truth”) reads with astonishing prophetic clarity. Written to address a profound crisis in moral theology and modern culture, the encyclical opens not with abstract philosophical syllogisms, but with the dramatic Gospel encounter between Jesus and the Rich Young Man: “Teacher, what good must I do to have eternal life?” (Matthew 19:16).

By grounding Christian ethics in that personal question addressed to Christ, John Paul II reminds the Church that the moral life is never a burdensome set of arbitrary prohibitions imposed from without. Instead, morality is a loving, grateful response to the One who alone is Good—the God who created human nature with an intrinsic purpose and redeemed us at the price of His own Blood.

At the heart of modern cultural confusion lies a false dichotomy between freedom and truth. Contemporary relativism imagines that human freedom is absolute sovereignty—the power to invent good and evil for oneself—and therefore views any objective moral law as a threat to autonomy. Against this illusion, Veritatis Splendor reaffirms Christ’s words in the Gospel of John: “You will know the truth, and the truth will make you free” (John 8:32).

Human freedom, as Catholic philosophy and theology teach, is not freedom from truth, but freedom in and for the truth. Just as a violinist is freest to play Mozart not when he discards the laws of harmony, but when he masters them, so the human person flourishes only when acting in harmony with the natural moral law inscribed by the Creator upon the human heart.

The encyclical likewise rescues the Catholic understanding of conscience from subjectivist distortion. Conscience is not an independent tribunal that manufactures its own moral standards or grants dispensations from divine law. Rather, in the words of Saint John Henry Newman and the Second Vatican Council, conscience is the interior sanctuary where man listens to the voice of God—a judgment of practical reason that applies objective moral truth to concrete choices, guided and illuminated by the Magisterium of the Church.

Finally, John Paul II points to the Christian martyrs as the ultimate witnesses to the splendor of truth. By choosing death rather than committing even a single mortal sin or betraying the truth of faith, the martyrs testify that some acts are intrinsically evil regardless of circumstances, and that fidelity to God’s truth is worth more than life itself.`,
    link: 'https://catholicinsight.com',
    categories: ['Moral Theology', 'Magisterium', 'Culture'],
    isFullContentLoaded: true
  },
  // 6. Catholic Answers Magazine
  {
    id: 'catholic-answers-curated-1',
    sourceId: 'catholic-answers',
    sourceName: 'Catholic Answers Magazine',
    title: 'How the Early Church Fathers Defended the Real Presence of Christ in the Eucharist',
    author: 'Catholic Answers Apologetics Staff',
    publishedDate: 'November 6, 2026',
    readTime: '6 min read',
    summary: 'From St. Ignatius of Antioch in A.D. 107 to St. Justin Martyr and St. Cyril of Jerusalem, the Apostolic Fathers unanimously professed that the Eucharist is truly the flesh and blood of Jesus.',
    content: `One of the most frequent objections raised against Catholic teaching is the claim that belief in the Real Presence of Jesus Christ in the Eucharist was a late medieval invention, supposedly introduced only in the ninth or thirteenth century. Yet when we open the surviving writings of the earliest Christians—men who were taught directly by the Twelve Apostles or their immediate successors—that claim collapses completely.

Begin with Saint Ignatius of Antioch, the third bishop of Antioch after Saint Peter himself and a disciple of the Apostle John. Arrested during the reign of Emperor Trajan and marched in chains to Rome to be thrown to wild beasts in the Colosseum around A.D. 107, Ignatius wrote seven letters to local churches along his route. Warning against the Docetists (heretics who denied that Christ had a real physical body), Ignatius wrote in his Letter to the Smyrnaeans:

“They abstain from the Eucharist and from prayer, because they do not confess that the Eucharist is the flesh of our Savior Jesus Christ, flesh which suffered for our sins and which the Father, in his goodness, raised up again.” Notice the force of Ignatius’s argument: if the Eucharist were merely a symbolic memorial, the Docetists would have had no trouble partaking of a symbol. They abstained precisely because the universal Church professed that the Eucharist is literally the same flesh of Jesus that suffered on the Cross and rose from the dead.

Four decades later, around A.D. 150, the philosopher and martyr Saint Justin wrote his First Apology to the Roman Emperor Antoninus Pius to explain what Christians actually did at their Sunday assemblies, refuting pagan rumors. Justin’s description of the Mass is unmistakably Catholic:

“Not as common bread and common drink do we receive these; but in like manner as Jesus Christ our Savior, having been made flesh by the Word of God, had both flesh and blood for our salvation, so likewise have we been taught that the food which is blessed by the prayer of His word, and from which our blood and flesh by transmutation are nourished, is the flesh and blood of that Jesus who was made flesh.”

In the third and fourth centuries, the witness grows even more detailed. Saint Irenaeus of Lyons (c. A.D. 180) argued against the Gnostics that our bodies are capable of resurrection because they are nourished by the Lord’s actual Body and Blood. And in Jerusalem around A.D. 350, Saint Cyril instructed newly baptized Christians in his Catechetical Lectures: “Do not, therefore, regard the bread and wine as simply that; for they are, according to the Master’s declaration, the Body and Blood of Christ. Even though the senses suggest to you the other, let faith make you firm.”

Across East and West, for the first fifteen hundred years of Christianity, no orthodox Christian community ever doubted that what looks like bread and wine after the words of consecration is truly, really, and substantially Emmanuel—God with us.`,
    link: 'https://www.catholic.com/magazine',
    categories: ['Apologetics', 'Eucharist', 'Patristics'],
    isFullContentLoaded: true
  },
  // 7. Word on Fire
  {
    id: 'word-on-fire-curated-1',
    sourceId: 'word-on-fire',
    sourceName: 'Word on Fire',
    title: 'Leading with Beauty: How Sacred Art and Architecture Evangelize the Modern Mind',
    author: 'Word on Fire Institute',
    publishedDate: 'November 6, 2026',
    readTime: '5 min read',
    summary: 'Bishop Robert Barron has long emphasized the "via pulchritudinis" (the way of beauty): before the modern skeptic will listen to what the Church says is true or good, he can be arrested by what is radiantly beautiful.',
    content: `In classical Catholic philosophy, the three transcendentals of being—the True (verum), the Good (bonum), and the Beautiful (pulchrum)—are convertible and ultimately find their source in God Himself. Every authentic missionary effort seeks to lead human souls to all three. Yet as Bishop Robert Barron and Pope Benedict XVI have frequently observed, the order in which we present them to a postmodern culture matters immensely.

When the Church begins a conversation with a secular skeptic by asserting what is objectively true (“Here is what you must believe”), the modern mind instinctively raises its defenses, suspecting ideological coercion. When we begin by insisting on the moral good (“Here is how you must behave”), a culture steeped in expressive individualism often recoils, accusing the Church of puritanical judgmentalism.

That is why the via pulchritudinis—the Way of Beauty—is so remarkably effective. Beauty is non-violent and disarming. It does not start an argument; it issues an invitation. Before a person has time to erect intellectual barriers, a work of radiant beauty pierces the heart and awakens what C.S. Lewis called joy—an ache and homesickness for the transcendent.

Consider the north rose window of Chartres Cathedral, where thousands of pieces of cobalt and ruby stained glass revolve in mathematical harmony around the figure of Christ and His Mother. Or stand before Michelangelo’s Pietà in St. Peter’s Basilica, where the sorrow of Calvary and the serenity of redemption are fused in Carrara marble. Or listen to the soaring polyphony of Palestrina’s Missa Papae Marcelli or Allegri’s Miserere.

The same principle applies to the beauty of the saints. Mother Teresa binding the wounds of the dying in the streets of Calcutta, Saint Maximilian Kolbe stepping forward in the starvation bunker of Auschwitz, and Saint Damien of Molokai building coffins and chapels for abandoned lepers are living icons—works of divine art painted in human flesh.

When our parishes, schools, and homes refuse to settle for banality and instead cultivate noble architecture, reverent liturgy, sacred music, and luminous Christian witness, they invite a weary world to look up and ask: “What is the source of such beauty?” And from beauty, the door opens naturally to goodness and to the fullness of Catholic truth.`,
    link: 'https://www.wordonfire.org/articles/',
    categories: ['Evangelization', 'Sacred Art', 'Via Pulchritudinis'],
    isFullContentLoaded: true
  },
  // 8. St. Paul Center
  {
    id: 'st-paul-center-curated-1',
    sourceId: 'st-paul-center',
    sourceName: 'St. Paul Center',
    title: 'The Fourth Cup and the New Passover: Reading the Mass Through the Eyes of Scripture',
    author: 'St. Paul Center for Biblical Theology',
    publishedDate: 'November 6, 2026',
    readTime: '6 min read',
    summary: 'Understanding the covenantal typology linking the Old Testament Passover sacrifice, the Last Supper in the Upper Room, and the Holy Sacrifice of Calvary.',
    content: `Why did Jesus institute the Holy Eucharist in the context of the Jewish Passover Seder? Why did He agonize in the Garden of Gethsemane praying, “Father, if you are willing, remove this cup from me”? And why, on the Cross of Calvary, did He declare “It is finished” immediately after tasting sour wine lifted to His lips on a hyssop branch?

As Dr. Scott Hahn and biblical scholars at the St. Paul Center for Biblical Theology have illuminated through Scripture and ancient Jewish sources, these details form a single, breathtaking liturgical tapestry that unlocks the meaning of both the Passion and the Catholic Mass.

In the first century, the traditional Jewish Passover liturgy was structured around four ceremonial cups of wine, each accompanied by specific blessings and psalms from the Hallel (Psalms 113–118). After the third cup—known as the “Cup of Blessing,” which Saint Paul explicitly identifies with the Eucharist in 1 Corinthians 10:16—participants would sing the Great Hallel and then drink the fourth cup, the “Cup of Consummation,” which brought the Passover meal to its conclusion.

Yet when we read the Gospel accounts of the Last Supper closely, something extraordinary happens. After blessing the third cup and declaring it to be the New Covenant in His Blood, Jesus solemnly vows: “I tell you I shall not drink again of this fruit of the vine until that day when I drink it new with you in my Father’s kingdom” (Matthew 26:29). Then the Evangelist notes: “And when they had sung a hymn, they went out to the Mount of Olives.”

Jesus deliberately omitted the fourth cup of the Passover meal! He left the liturgy unfinished in the Upper Room. Moments later, in Gethsemane, three times He prayed to the Father concerning “this cup.” His Passion was not an interruption of the Last Supper; it was the continuation of the New Passover liturgy.

On Calvary, as His lifeblood was poured out as the true Lamb of God, Jesus refused the drugged wine offered by the soldiers at the beginning of the crucifixion. Hours later, knowing that all Scripture was now fulfilled, He said, “I thirst” (John 19:28). Someone soaked a sponge in sour wine, placed it on a branch of hyssop—the exact plant Moses commanded the Israelites to use at the first Passover to sprinkle the blood of the lamb—and held it to His mouth.

“When Jesus had received the sour wine, He said, ‘It is finished,’ and He bowed His head and gave up His spirit” (John 19:30). By drinking that fourth cup on the Cross, Christ united the Upper Room and Calvary into one indivisible Paschal sacrifice—the very sacrifice made present on our altars at every celebration of the Holy Mass.`,
    link: 'https://stpaulcenter.com',
    categories: ['Biblical Theology', 'Covenant', 'Eucharist'],
    isFullContentLoaded: true
  },
  // 9. Catholic Education Resource Center (CERC)
  {
    id: 'cerc-curated-1',
    sourceId: 'cerc',
    sourceName: 'Catholic Education Resource Center',
    title: 'How the Catholic Church Built Western Civilization',
    author: 'Catholic Education Resource Center',
    publishedDate: 'November 6, 2026',
    readTime: '7 min read',
    summary: 'A historical survey of how Catholic monasteries, cathedral schools, and papal charters gave birth to the university system, modern charitable healthcare, and the scientific method.',
    content: `Popular secular mythology frequently portrays the Catholic Church as an enemy of reason, scientific inquiry, and human progress. Yet serious historians of science and civilization—Catholics and non-Catholics alike—have demonstrated that the defining institutions of Western civilization grew directly out of the heart of the Catholic Church.

Consider first the preservation of literacy and the birth of the university. After the collapse of the Western Roman Empire, it was Benedictine monks copying manuscripts in monastic scriptoria who saved the works of Cicero, Virgil, Plato, and Aristotle alongside Sacred Scripture and the Church Fathers. Monasteries were not merely houses of prayer; they were centers of agriculture, hydraulic engineering, metallurgy, and education.

Out of the medieval cathedral schools emerged an institution completely unknown to pagan Greece or Rome: the university. Chartered and protected by the popes, universities in Bologna, Paris, Oxford, Cambridge, Salamanca, and Padua created an international republic of learning. There, scholastic masters like Saint Albert the Great (patron saint of natural scientists) and Saint Thomas Aquinas demonstrated the profound harmony between Christian revelation and rigorous rational inquiry.

Even the empirical scientific method owes its philosophical foundation to Catholic theology. Ancient pagan cultures often viewed the material universe as either divine, cyclical, or governed by capricious fate—attitudes that discouraged systematic experimentation. Catholic doctrine, by contrast, taught that the universe was created ex nihilo by an all-wise, rational Lawgiver (“In the beginning was the Logos”) and that Wisdom “arranged all things by measure and number and weight” (Wisdom 11:20). Because creation was orderly and intelligible, investigating nature was a way of thinking God’s thoughts after Him.

Little wonder that the pioneers of modern science were devout Catholics and frequently ordained clergy: Roger Bacon and Bishop Robert Grosseteste in optics and experimental method; Canon Nicolaus Copernicus in heliocentric astronomy; Father Marin Mersenne in acoustics; Father Nicolas Steno, the father of modern geology; Father Athanasius Kircher; Abbot Gregor Mendel, the founder of modern genetics; and Monsignor Georges Lemaître, the Belgian priest and physicist who first formulated the Big Bang theory of the expanding universe.

Equally transformative was the Church’s invention of the hospital and organized charitable healthcare. Inspired by Christ’s command to care for the sick and see His face in the suffering, bishops and religious orders established permanent hospitals (xenodochia), leprosaria, orphanages, and pharmacies across Christendom—affirming that every human life, from conception to natural death, possesses inviolable dignity in the eyes of God.`,
    link: 'https://www.catholiceducation.org',
    imageUrl: '/images/sacred-art/faith_scholarship_peaceful_sky.jpg?v=3',
    categories: ['Church History', 'Faith & Reason', 'Education'],
    isFullContentLoaded: true
  },
  // 10. Signs & Wonders for Our Times (sign.org) — Featured Main Story
  {
    id: 'sign-org-curated-1',
    sourceId: 'sign-org',
    sourceName: 'Signs & Wonders for Our Times',
    title: 'Our Lady’s Call to Prayer, Penance, and Devotion to the Most Blessed Sacrament',
    author: 'Signs & Wonders for Our Times',
    publishedDate: 'November 15, 2026',
    readTime: '6 min read',
    summary: 'Exploring the perennial message of the Blessed Virgin Mary across approved apparitions: a maternal summons to return to Jesus in the Eucharist, pray the daily Rosary, and live in sanctifying grace.',
    content: `Across the centuries, whenever Heaven has permitted the Blessed Virgin Mary to appear on earth in Church-approved apparitions—from Tepeyac Hill in Guadalupe and the Rue du Bac in Paris to Lourdes, Knock, and Fátima—her maternal message has never drawn attention to herself apart from her Divine Son. Instead, like at the Wedding Feast of Cana, her words always echo the same Gospel command: “Do whatever He tells you” (John 2:5).

In an age tempted by materialism and spiritual amnesia, the signs and wonders granted by God through Eucharistic miracles and Marian sanctuaries serve a deeply pastoral purpose. They are merciful wake-up calls from a loving Father, reminding humanity that the supernatural realm is real, that sin wounds the Sacred Heart of Jesus, and that eternal salvation is the supreme business of human life.

At Fátima in 1916, a year before Our Lady appeared to Lucia, Francisco, and Jacinta at the Cova da Iria, the Angel of Peace prepared the three shepherd children by kneeling with his forehead bowed to the ground before the Host and Chalice suspended in the air, teaching them to pray: “Most Holy Trinity, Father, Son and Holy Spirit, I adore You profoundly, and I offer You the most precious Body, Blood, Soul and Divinity of Jesus Christ, present in all the tabernacles of the world, in reparation for the outrages, sacrileges and indifference with which He Himself is offended.”

Notice how Marian devotion and Eucharistic reparation are inseparable. When Our Lady of Fátima asked for the daily recitation of the Most Holy Rosary, penance for the conversion of sinners, and the First Five Saturdays devotion of reparation to her Immaculate Heart, she placed Holy Mass and reparative Communion at the very center of the spiritual life.

Likewise, the documented Eucharistic miracles recognized by the Church—such as Lanciano, Bolsena-Orvieto, Siena, Tixtla, and Sokółka—confirm with visible signs what Catholic faith already knows through Christ’s unbreakable Word: that the consecrated Host is truly the living Heart of Jesus beating with love for mankind.

As Signs & Wonders for Our Times continually emphasizes in its apostolate, the proper response to Heaven’s graces is daily conversion of heart: returning promptly to the Sacrament of Confession, praying the family Rosary with meditation on the Mysteries, wearing the Brown Scapular and Miraculous Medal with fidelity, and spending quiet, loving time adoring Our Eucharistic Lord on the altar.`,
    link: 'https://sign.org',
    imageUrl: '/assets/aistudio/MONSTRANCE__MATTHEW_JOSEPH_LEON_CONNORS__3f8d888b.jpg',
    imageCredit: 'Matthew Joseph Leon Connors',
    categories: ['Marian Devotion', 'Eucharistic Miracles', 'Prayer'],
    isFullContentLoaded: true
  },
  // Church Life Journal — University of Notre Dame
  {
    id: 'clj-magnifica-humanitas-augustinian',
    sourceId: 'church-life-journal',
    sourceName: 'Church Life Journal — University of Notre Dame',
    title: 'Magnifica Humanitas: An Encyclical in an Augustinian Register',
    author: 'John C. Cavadini',
    publishedDate: 'November 9, 2026',
    readTime: '9 min read',
    summary: 'John C. Cavadini of the McGrath Institute for Church Life at the University of Notre Dame explores how Pope Leo XIV’s encyclical Magnifica Humanitas speaks in a distinctively Augustinian theological register of gratitude, grace, and Christian humanism.',
    content: `I propose the thought in what follows that Pope Leo’s Magnifica Humanitas is a modern day cultural intervention spoken in an Augustinian register. I am using the word “register” in the sense that an organist might speak of the range of pipes turned on or off by a stop, or in the sense of a particular range of voice performance as in “upper” or “lower” register. I am proposing that one way of more deeply understanding and therefore more efficaciously receiving Pope Leo’s recent encyclical is to sensitize ourselves so that we can “hear” it in the Augustinian register in which it evidently speaks.

I say “evidently” because it makes an overt claim on an Augustinian voice by its citation of some of the key passages and ideas in all of Augustine’s oeuvre, but, I would hasten to add, just because someone quotes passages from Augustine does not mean they are speaking in an Augustinian register. Anyone can use prooftexts from any given author and re-voice them into a different register. In fact, one of the most decisive bombshells of Augustinian interventions in recent magisterial history does not mention Augustine at all, and yet is no less profoundly Augustinian for that, and I mean Pope Francis’s encyclical Laudato Sí. I have argued elsewhere that unless you hear the Augustinian register of that encyclical, its full impact goes unrealized. I am proposing the same here for Pope Leo’s recent encyclical. This way of working has the additional benefit of allowing us to hear the Tradition of the Church as a living reality, one which can take voice and speak in new tones and keys that we can readily recognize as characteristic of our own contemporary situation, without yet becoming something different.

To start at the very beginning, the most characteristic note in the Augustinian register is taken from 1 Corinthians 4: “What have you that you did not receive? If then you received it, why do you boast as if it were not a gift?” (1 Cor 4:7). I propose that the most characteristic note in the Augustinian register is that of gratitude for gifts given, including and especially our own being, created from nothing as a sheer and utter gift.

When humanity forgets that its existence, reason, and relational capacity are gifts received from the Creator, human greatness turns inward and fractures into technological domination or self-referential autonomy. By contrast, in the Augustinian register articulated by Pope Leo XIV, human dignity shines forth precisely when the human heart recognizes itself as capax Dei—capable of receiving God’s love and pouring itself out in charity for neighbor.`,
    link: 'https://churchlifejournal.nd.edu/articles/magnifica-humanitas-an-encyclical-in-an-augustinian-register/',
    imageUrl: 'https://churchlifejournal.nd.edu/assets/686581/1900px_gozzoli_augustine_teaching_rhetoric_in_rome.jpg',
    categories: ['Theology', 'Magisterium', 'St. Augustine', 'University of Notre Dame'],
    isFullContentLoaded: true
  },
  // New Year's Eve Hero Main Story — Catholic Exchange (Catholic Exchange Editorial)
  {
    id: 'ce-marys-motherhood-heals-souls-families',
    sourceId: 'catholic-exchange',
    sourceName: 'Catholic Exchange',
    title: 'Mary’s Motherhood Heals Souls and Families',
    author: 'Catholic Exchange Editorial',
    publishedDate: 'December 31, 2026',
    readTime: '6 min read',
    summary: 'Mary’s motherhood heals the wounds of broken families, binding the pain of abandonment, rejection, and sin, and gently leading weary souls back to her Divine Son.',
    content: `As the Church stands on the threshold of the Solemnity of Mary, the Holy Mother of God, we are invited to contemplate a truth that cuts straight to the deepest aches of the modern world: we have not been left orphans. In an age scarred by broken homes, family estrangement, addictions, abandonment, and the restless rush of secular life that crowds out God, Christ gives us His own Mother to heal our souls and restore our families.

Every human heart longs for the security of a loving home—a place where we are known, cherished, protected, and guided toward goodness. Yet because we live in a fallen world wounded by original and personal sin, even the most sincere earthly families experience misunderstanding, grief, and frailty. For many, family life carries hidden scars of neglect, division, or betrayal that linger well into adulthood.

From the height of the Cross, Jesus looked down upon His Mother and the beloved disciple and spoke words that reshaped all of human history: “Behold, your mother” (John 19:27). In that supreme moment of self-giving love, Our Lord entrusted the entire Church—and every wounded soul within it—to the tender maternal care of the Blessed Virgin Mary.

Mary’s spiritual motherhood is neither symbolic nor distant. Alongside St. Joseph, the faithful guardian of Nazareth, Our Lady draws close to hurting hearts with quiet patience, unfailing intercession, and the gentle strength of grace. She never replaces our earthly relationships; rather, she enters into our brokenness, binds up the wounds of rejection and shame, and teaches us how to love, forgive, and trust again.

As one year closes and another dawns, welcoming Mary into our homes—through the daily Rosary, consecration to her Immaculate Heart, and turning to her in moments of family trial—opens the door for Christ’s own healing peace to dwell beneath our roof. Wherever Mary is welcomed as Mother, Jesus is never far behind.`,
    link: 'https://catholicexchange.com/marys-motherhood-heals-souls-and-families/',
    imageUrl: '/images/sunday-stories/marys-motherhood-heals.jpg?v=4',
    imageCredit: 'The Virgin with Angels (1900, detail), William-Adolphe Bouguereau, Petit Palais, Paris',
    imageFit: 'cover',
    imagePosition: 'object-[50%_45%]',
    categories: ['Mary Mother of God', 'Family Life', 'Healing', 'Catholic Exchange'],
    isFullContentLoaded: true
  },
  // New Year's Eve Hero Right Story 1 — Aleteia (Kathleen N. Hattrup)
  {
    id: 'aleteia-our-homes-places-of-gods-presence-pope-leo',
    sourceId: 'aleteia',
    sourceName: 'Aleteia',
    title: 'Our homes are places of God’s presence: Pope Leo',
    author: 'Kathleen N. Hattrup',
    publishedDate: 'December 27, 2026',
    readTime: '5 min read',
    summary: 'In his Feast of the Holy Family Angelus address, Pope Leo XIV reminded the faithful that our homes are privileged places of God’s presence where Jesus is born anew each day.',
    content: `Addressing pilgrims gathered in St. Peter’s Square for the Angelus on the Feast of the Holy Family, Pope Leo XIV reflected deeply on the mystery of Nazareth and the sacred dignity of ordinary family life. Looking to Jesus, Mary, and Joseph, the Holy Father encouraged families never to underestimate the grace hidden within their everyday routines, conversations, and acts of mutual sacrifice.

“Our homes are privileged places of God’s presence, where Jesus is born anew each day, uniting us in his love and walking with us,” Pope Leo XIV told the crowd beneath the winter Roman sky. Recalling the Gospel scenes of the Holy Family—their quiet obedience, their faithful pilgrimage to the Temple, and their steadfast trust in God’s providence—he noted that holiness is not reserved for cloisters or extraordinary moments alone.

The Pope invited husbands and wives, parents and children, and grandparents to guard their homes as sanctuaries of patience, listening, shared meals, and daily prayer. Even amid financial pressures, misunderstandings, or the noise of digital distraction, a Christian household becomes a living domestic church whenever its members choose forgiveness over resentment and welcome Christ into the center of their shared life.

Entrusting all families—especially those enduring war, poverty, displacement, or grief—to the maternal protection of Our Lady, Pope Leo concluded with a tender invocation: “May Mary, Mother of the Redeemer, Spouse of Joseph, and Queen of the Family, help us.”`,
    link: 'https://aleteia.org/2026/12/27/our-homes-are-places-of-gods-presence-pope-leo/',
    imageUrl: '/images/sunday-stories/pope-leo-homes-presence.jpg',
    imageCredit: 'Antoine Mekary | Aleteia',
    imagePosition: 'object-top',
    categories: ['Pope Leo XIV', 'Holy Family', 'Domestic Church', 'Aleteia'],
    isFullContentLoaded: true
  },
  // New Year's Eve Hero Right Story 2 — Aleteia (Cerith Gardiner)
  {
    id: 'aleteia-7-little-known-catholic-traditions-2027',
    sourceId: 'aleteia',
    sourceName: 'Aleteia',
    title: '7 little-known Catholic traditions to try in 2027',
    author: 'Cerith Gardiner',
    publishedDate: 'December 29, 2026',
    readTime: '5 min read',
    summary: 'From chalking your front door at Epiphany to planting flowers for Mary, these old Catholic customs bring extra beauty, prayer, and joy into the year ahead.',
    content: `As a new calendar year begins, many resolutions feel heavy and short-lived—yet the treasury of Catholic tradition offers simple, joyful customs that sanctify ordinary days without requiring heroic self-discipline. Across centuries of lived faith, families and parishes developed tangible ways to weave prayer, hospitality, and liturgical seasons right into the home, kitchen, and garden.

Among the most beloved customs to begin in January is the Epiphany House Blessing, known as “chalking the door.” Using blessed chalk around January 6, families inscribe the new year and the initials of the three Magi—20 + C + M + B + 27 (also standing for Christus Mansionem Benedicat, “May Christ bless this house”)—above the main doorway, dedicating everyone who enters and departs to the Lord’s care.

Another forgotten gem is planting a Mary Garden. Even a modest windowsill pot or corner of a backyard can be dedicated to flowers long linked with Our Lady—such as marigolds (“Mary’s gold”), rosemary, lavender, or columbine—turning quiet moments of tending nature into gentle reminders of God’s beauty.

Other enriching traditions to explore throughout 2027 include celebrating each family member’s baptismal anniversary and patron saint’s name day with a special meal or candle, observing Ember Days with seasonal gratitude and fasting, praying the Angelus at noon, keeping a family holy water font by the front door, and reviving the custom of blessing bread before cutting a fresh loaf. Simple, tactile, and warm, these timeless Catholic practices quietly transform the calendar year into a lived pilgrimage of grace.`,
    link: 'https://aleteia.org/2026/12/29/7-little-known-catholic-traditions-to-try-in-2027/',
    imageUrl: '/images/sunday-stories/catholic-traditions-2027.jpg',
    imagePosition: 'object-center',
    categories: ['Catholic Traditions', 'Liturgical Living', 'New Year 2027', 'Aleteia'],
    isFullContentLoaded: true
  },
  // New Year's Eve Hero Right Story 3 — EWTN News (Diego López Marina)
  {
    id: 'ewtn-plenary-indulgence-end-2026-beginning-2027',
    sourceId: 'ewtn-news',
    sourceName: 'EWTN News',
    title: 'How to obtain a plenary indulgence for the end of 2026 and the beginning of 2027',
    author: 'Diego López Marina',
    publishedDate: 'December 31, 2026',
    readTime: '4 min read',
    summary: 'The Catholic Church offers special graces at both the close of 2026 and the beginning of 2027 through the public recitation of the Te Deum and Veni Creator Spiritus.',
    content: `At the turning of the calendar year, the Catholic Church opens her spiritual treasury in a special way—offering the faithful the grace of a plenary indulgence both as 2026 draws to a close on December 31 and as 2027 begins on January 1.

According to the Enchiridion of Indulgences (Manual of Indulgences), a plenary indulgence is granted on December 31 to the faithful who devoutly participate in the public recitation or singing of the ancient thanksgiving hymn Te Deum (“We Praise You, O God”) in a church or oratory to thank Almighty God for all the blessings received throughout the passing year.

On the following day, January 1—the Solemnity of Mary, the Holy Mother of God—a second plenary indulgence may be obtained by publicly reciting or singing the hymn Veni Creator Spiritus (“Come, Creator Spirit”) to implore divine light, strength, and guidance for the new year ahead.

To obtain either plenary indulgence—which remits all temporal punishment due to sins whose guilt has already been forgiven, and may be applied either to oneself or for a soul in Purgatory—the faithful must fulfill the Church’s usual conditions:
1. Be in the state of grace and have complete interior detachment from all sin, even venial sin.
2. Receive the Sacrament of Reconciliation (Confession), which may be made several days before or after the indulgenced act.
3. Receive Holy Communion, ideally on the day the indulgenced work is performed.
4. Pray for the intentions of the Holy Father (customarily fulfilled with one Our Father and one Hail Mary).

By closing 2026 in gratitude with the Te Deum and opening 2027 in invocation of the Holy Spirit with the Veni Creator, Catholics place the entire passage of time firmly in the hands of God.`,
    link: 'https://www.ewtnnews.com/vatican/how-to-obtain-a-plenary-indulgence-for-the-end-of-2026-and-the-beginning-of-2027',
    imageUrl: '/images/sunday-stories/plenary-indulgence-2026-2027.jpg',
    imagePosition: 'object-center',
    categories: ['Plenary Indulgence', 'Te Deum', 'New Year 2027', 'EWTN News'],
    isFullContentLoaded: true
  },
  // Feast of the Holy Family Hero Main Story — St. Paul Center (Dr. Scott Hahn)
  {
    id: 'spc-our-true-home-feast-holy-family',
    sourceId: 'st-paul-center',
    sourceName: 'St. Paul Center',
    title: 'Our True Home: Scott Hahn Reflects on the Feast of the Holy Family',
    author: 'Dr. Scott Hahn',
    publishedDate: 'December 27, 2026',
    readTime: '5 min read',
    summary: 'By choosing to enter human history as an infant born into the household of Nazareth, Jesus reveals God’s ultimate plan to gather all peoples into one holy family—the Church, our true and eternal home.',
    content: `Readings: Sirach 3:2–6, 12–14 · Psalm 128:1–2, 3, 4–5 · Colossians 3:12–21 · Luke 2:41–52

Why did the Eternal Son of God choose to enter human history as a vulnerable child born into an ordinary household? On the Feast of the Holy Family, the Church invites us to look past sentimental greetings and contemplate the deep covenant mystery hidden within the home of Nazareth. In Jesus, Mary, and Joseph, God reveals His eternal plan to draw every nation and generation into one holy family—His Church.

Today’s First Reading from Sirach and Second Reading from St. Paul’s Letter to the Colossians offer concrete, time-tested wisdom for husbands and wives, parents and children: mutual reverence, forbearance, forgiveness, compassion, and humble obedience. Yet the Liturgy points even higher than practical domestic advice. Every Christian home is called to be a “domestic church,” a living icon of the covenant love binding Christ and His Bride, the Church.

In the Gospel, when the twelve-year-old Jesus remains behind in Jerusalem and is found in the Temple, His words gently lift Mary and Joseph’s gaze—and ours—toward the Fatherhood of God: “Did you not know that I must be in my Father’s house?” The physical Temple of Jerusalem foreshadows the true household of God, the Church, where every earthly family discovers its deepest meaning, vocation, and lasting peace.

Yet immediately after declaring His divine Sonship, Jesus “went down with them and came to Nazareth, and was obedient to them.” In the quiet fidelity of daily work, shared prayer, and sacrificial love under a humble roof, our families become living temples of God on earth—pilgrim households journeying together toward our true home in the heavenly Jerusalem.`,
    link: 'https://stpaulcenter.com/posts/our-true-home-scott-hahn-reflects-on-the-feast-of-the-holy-family',
    imageUrl: '/images/sunday-stories/holy-family-our-true-home.jpg',
    imageCredit: 'The Holy Family with a Little Bird (1650), Bartolomé Esteban Murillo, Museo del Prado',
    imageFit: 'contain',
    categories: ['Feast of the Holy Family', 'Scott Hahn', 'Biblical Theology', 'St. Paul Center'],
    isFullContentLoaded: true
  },
  // Feast of the Holy Family Hero Article 2 (Right Story 1) — Aleteia (Kathleen N. Hattrup)
  {
    id: 'aleteia-pope-leo-christmas-greetings-urbi-et-orbi',
    sourceId: 'aleteia',
    sourceName: 'Aleteia',
    title: 'Pope Leo’s Christmas greetings and “Urbi et Orbi” blessing',
    author: 'Kathleen N. Hattrup',
    publishedDate: 'December 25, 2026',
    readTime: '6 min read',
    summary: 'From the central balcony of St. Peter’s Basilica, Pope Leo XIV offered multilingual Christmas greetings and his solemn Urbi et Orbi blessing, calling humanity to awaken to the light of Christ and pray for peace in Ukraine, Gaza, and Sudan.',
    content: `As is tradition, Pope Leo XIV delivered his solemn Christmas blessing to the City of Rome and the world (Urbi et Orbi) from the central balcony of St. Peter’s Square. Continuing the multilingual tradition of his predecessors Saint John Paul II and Pope Benedict XVI, he offered “Merry Christmas” greetings in Italian, French, English, German, Spanish, Portuguese, Polish, Latin, Arabic, and Chinese.

The Holy Father opened his address with a classic summons from Saint Augustine—“Wake up, o man; for you God became man!” (Sermon 185, 1)—inviting an age marked by extraordinary technological advances yet painful contradictions to experience a renewed awakening of conscience. “The mystery we celebrated and contemplated last night needs no words,” Pope Leo reflected. “Rather, it calls for silence, like that of Mary and Joseph, who lovingly and reverently wrap the little Jesus in swaddling clothes and lay him in the manger.”

Reflecting on Saint John’s proclamation that “the light shines in the darkness, and the darkness did not overcome it” (Jn 1:5), the Pope acknowledged how resistant darkness and cold remain in our world today. He lifted up in prayer the children suffering amid ongoing conflicts in Ukraine, Gaza, and Sudan, as well as abandoned children, the homeless, the lonely, and unborn children denied the right to be born.

Quoting J. S. Bach’s Christmas Oratorio—“Break forth, O lovely morning light, and let the heavens dawn!”—Pope Leo urged believers to open their hearts to the good, the true, and the beautiful. Expressing gratitude for priests, caregivers, peacemakers, and all people of goodwill, he concluded with a prayer to the Prince of Peace: “Let us make our own the song of the angels: ‘… on earth peace to people of good will.’ Indeed, we are loved. We are all precious in God’s eyes. For each one of us, God became man. May the peace of the Lord be with you all. Merry Christmas!”`,
    link: 'https://aleteia.org/2026/12/25/pope-leos-christmas-greetings-and-urbi-et-orbi-blessing/',
    imageUrl: '/images/sunday-stories/pope-leo-urbi-et-orbi.jpg',
    imageCredit: 'Antoine Mekary | Aleteia',
    categories: ['Pope Leo XIV', 'Christmas', 'Urbi et Orbi', 'Aleteia'],
    isFullContentLoaded: true
  },
  // Feast of the Holy Family Hero Article 4 (Right Story 3) — Word on Fire (Isabelle Larivee)
  {
    id: 'wof-nativity-scene-gift-from-st-francis',
    sourceId: 'word-on-fire',
    sourceName: 'Word on Fire',
    title: 'The Nativity Scene: A Gift From St. Francis',
    author: 'Isabelle Larivee',
    publishedDate: 'December 24, 2026',
    readTime: '5 min read',
    summary: 'In December 1223 in the quiet hillside town of Greccio, an exhausted St. Francis of Assisi staged the first living Nativity scene so the faithful could behold with bodily eyes the simplicity, poverty, and humility of Bethlehem.',
    content: `On November 29, 1223, an exhausted, half-blind Saint Francis of Assisi stood before Pope Honorius III in Rome and received papal approval for his revised Franciscan Rule. Weary from illness, fasting, and administrative legalism that was never in his nature, Francis walked north in the winter cold toward Greccio—a small Italian hillside town he loved for its simple, ardent faith.

According to Brother Thomas of Celano, Francis’s “highest aim, foremost desire, and greatest intention was to pay heed to the holy Gospel in all things and through all things. So thoroughly did the humility of the Incarnation and the charity of the Passion occupy his memory that he scarcely wanted to think of anything else.” Remembering how visiting the Holy Land had made Christ’s life vivid and tangible, Francis resolved to bring that same wonder to the people of Greccio.

Two weeks before Christmas, Francis asked his noble friend Lord Giovanni Velita to prepare a cave with a manger, hay, an ox, and an ass: “For I would make memorial of that Child who was born in Bethlehem, and in some sort behold with bodily eyes His infant hardships; how He lay in a manger on the hay, with the ox and the ass standing by.”

On Christmas Eve, the whole town climbed the rocky hillside carrying torches and candles that turned the winter night bright as day. “There Simplicity was honored, Poverty exalted, Humility commended; and of Greccio there was made as it were a new Bethlehem.” Midnight Mass was celebrated right over the manger while Francis, serving as deacon, chanted the Gospel and preached with overflowing joy. A renowned soldier present that night testified to seeing a radiant Infant miraculously appear in the hay, smiling as Francis tenderly lifted the Christ Child into his arms.

More than eight centuries later, churches, homes, and public squares around the world still gather around their own “new Bethlehem.” So as you exchange gifts with loved ones this Christmas, don’t forget to thank Saint Francis for the timeless gift of the Nativity scene.`,
    link: 'https://www.wordonfire.org/articles/the-nativity-scene-a-gift-from-st-francis/',
    imageUrl: 'https://woforgmedia.wordonfire.org/wp-content/uploads/2026/12/17070702/ingmar-2IoZzZLLbDI-unsplash-1536x1024.jpg',
    categories: ['Christmas', 'St. Francis of Assisi', 'Nativity', 'Word on Fire'],
    isFullContentLoaded: true
  },
  // Christmas Hero Main Story — Catholic Insight (Victoria Cardiel)
  {
    id: 'ci-pope-leo-christmas-search-lost-humanity',
    sourceId: 'catholic-insight',
    sourceName: 'Catholic Insight',
    title: 'Pope Leo XIV: Christmas reveals God’s search for lost humanity',
    author: 'Victoria Cardiel',
    publishedDate: 'December 23, 2026',
    readTime: '5 min read',
    summary: 'In his final general audience before Christmas, Pope Leo XIV reflected on the mystery of the Incarnation and God’s loving desire to draw near and search for lost humanity.',
    content: `In his final general audience before Christmas, Pope Leo XIV dedicated his catechesis to the awe-inspiring mystery of the Incarnation—inviting pilgrims gathered in Rome and faithful around the world to contemplate Christmas as the revelation of God’s tireless search for lost humanity.

Reflecting on the birth of Christ in Bethlehem, the Holy Father contrasted the Christian revelation with ancient philosophical visions of a distant, unmoved divinity. God is not indifferent to the suffering, frailty, or wandering of His creatures. Because God is an overflowing abundance of love, He chooses not to remain aloof in inaccessible glory; instead, He steps out in search of humanity like the shepherd going after the lost sheep.

Drawing upon the timeless Christmas sermons of Saint Leo the Great, Pope Leo XIV reminded the faithful that human beings could never bridge the infinite chasm separating sin-wounded creation from the Creator by their own strength. Therefore, the Eternal Word humbled Himself, assumed our mortal flesh, and entered the poverty of a Bethlehem manger so that men and women might be lifted up to share in His divine life.

“Christmas is the festival of divine closeness,” the Pope reflected, urging families not to let the noise of secular rush obscure the tender humility of the Christ Child wrapped in swaddling clothes. In the silence of the crib, believers discover a God who refuses to abandon anyone in darkness and who invites every heart to welcome His peace, mercy, and redeeming light.`,
    link: 'https://www.catholicworldreport.com/2026/12/23/pope-leo-xiv-christmas-reveals-gods-search-for-lost-humanity/',
    imageUrl: 'https://cdn.ewtn.com/v1/8bce1b4a-fb40-4636-bb0f-2cb96c2f52af?w=1800&h=1050&fit=cover&g=face&f=auto&q=85',
    categories: ['Pope Leo XIV', 'Christmas', 'Incarnation', 'Catholic Insight'],
    isFullContentLoaded: true
  },
  // Christmas Hero Article 2 (Right Story 1) — Aleteia (Philip Kosloski)
  {
    id: 'aleteia-meditate-joy-christmas-st-ephrem',
    sourceId: 'aleteia',
    sourceName: 'Aleteia',
    title: 'Meditate on the joy of Christmas with St. Ephrem',
    author: 'Philip Kosloski',
    publishedDate: 'December 21, 2026',
    readTime: '4 min read',
    summary: 'Known across Christian antiquity as the “Harp of the Holy Spirit,” St. Ephrem the Syrian poured forth his overflowing wonder at the Nativity in radiant, melodious hymns of Christmas joy.',
    content: `Have you ever experienced a joy so deep that you could not keep it contained inside? Musicians, poets, and believers across the centuries have known that irrepressible impulse to break into song when encountering beauty beyond words. Few saints expressed the sheer wonder of the Nativity more luminously than Saint Ephrem the Syrian (306–373), the fourth-century deacon and Doctor of the Church revered across East and West as the “Harp of the Holy Spirit.”

In his beloved Hymns on the Nativity, Saint Ephrem meditates with childlike awe on the astonishing paradox of Bethlehem: the Creator who holds the universe in the palm of His hand now rests as an infant in the Virgin Mary’s arms; the Bread of Life is laid in a feeding trough; the ancient Sun of Righteousness rises gently in the stillness of winter night.

Saint Ephrem invites every Christian preparing for Christmas to set aside anxiety and join heaven and earth in grateful melody: “This is the day that gladdened the prophets, kings, and priests—for in it were their words fulfilled, and thus were they indeed performed! Today the Virgin brought forth Emmanuel in Bethlehem. The word that Isaiah spoke came into being today.” Meditating slowly on Ephrem’s Nativity hymns awakens the contemplative joy that lies at the very heart of Christmas.`,
    link: 'https://aleteia.org/2026/12/21/meditate-on-the-joy-of-christmas-with-st-ephrem/',
    imageUrl: 'https://img.aleteia.org/tr:w-1200,h-675,q-80/uploads/2021/06/WEB3-SAINT-EPHREM-THE-SYRIAN-XSAINT-PD.jpg',
    categories: ['Christmas', 'St. Ephrem', 'Spirituality', 'Aleteia'],
    isFullContentLoaded: true
  },
  // Christmas Hero Article 3 (Right Story 2) — Catholic Insight (George Weigel)
  {
    id: 'ci-why-christmas-matters-george-weigel',
    sourceId: 'catholic-insight',
    sourceName: 'Catholic Insight',
    title: 'Why Christmas matters',
    author: 'George Weigel',
    publishedDate: 'December 23, 2026',
    readTime: '5 min read',
    summary: 'Culturally overshadowed by Christmas, Easter remains the critical climax of salvation history—yet Christmas anchors the Christian faith in real world history through the mystery of the Incarnation.',
    content: `Culturally overshadowed by Christmas, Easter is nevertheless the critical moment of the Church’s year of grace. Everything before Easter leads toward it, and everything after Easter flows from it—for as Saint Paul declares, the truth of Christianity rests upon the bodily Resurrection of Jesus Christ. Yet Christmas matters profoundly because without the Incarnation celebrated at Bethlehem, there would be no Cross, no empty tomb, and no definitive bridge between heaven and earth.

Drawing upon the Gospel of Saint Luke and the theological reflections of Pope Benedict XVI, George Weigel underscores that the Nativity anchors Christian faith firmly in real world history. Luke does not begin with “once upon a time”; he names Caesar Augustus and Quirinius, governor of Syria, situating the birth of Israel’s Messiah squarely within the concrete currents of human affairs.

Furthermore, Christmas overcomes the crushing sense of “divine distance.” Jesus is not merely a wise moral teacher or distant prophet—He is Emmanuel, God-with-us. Born in a humble stable and announced first to lowly shepherds, the Christ Child turns worldly notions of power and prestige upside down, revealing that divine love has entered our world in flesh and blood to redeem human history from within.`,
    link: 'https://www.catholicworldreport.com/2026/12/23/why-christmas-matters/',
    imageUrl: 'https://www.catholicworldreport.com/wp-content/uploads/2019/12/Botticelli_Nativity.jpg',
    categories: ['Christmas', 'Theology', 'George Weigel', 'Catholic Insight'],
    isFullContentLoaded: true
  },
  // Christmas Hero Article 4 (Right Story 3) — Catholic Insight (Hannah Brockhaus)
  {
    id: 'ci-relic-christs-manger-rome-incarnation',
    sourceId: 'catholic-insight',
    sourceName: 'Catholic Insight',
    title: 'Relic of Christ’s manger, preserved in Rome, makes tangible the Incarnation',
    author: 'Hannah Brockhaus',
    publishedDate: 'December 23, 2026',
    readTime: '6 min read',
    summary: 'The relic of the Holy Crib (Sacra Culla) has been venerated in the Papal Basilica of St. Mary Major in Rome since the seventh century, making the historical humility of Bethlehem tangible for pilgrims.',
    content: `Beneath the high altar of the Papal Basilica of Saint Mary Major in Rome rests one of Christendom’s most moving treasures: the Sacra Culla, or Holy Crib—five slender pieces of ancient sycamore wood traditionally venerated as fragments of the manger in which the Blessed Virgin Mary laid the newborn Jesus in Bethlehem.

Brought to Rome from the Holy Land in the mid-seventh century during the pontificate of Pope Theodore I, the sacred wood has been preserved and honored for more than thirteen centuries inside the oldest Marian basilica of the West, which itself came to be known as “Saint Mary at the Crib” (Sancta Maria ad Praesepium). Today, the fragments are enshrined within a gleaming nineteenth-century crystal and silver cradle-shaped reliquary crowned by a golden statue of the Christ Child.

For pilgrims kneeling in the quiet Confession Chapel below the basilica’s nave—especially during the days of Christmas—the relic transforms the Nativity from an abstract story into concrete history. Church leaders at the basilica note that gazing upon the worn wood brings the reality of the Incarnation close enough to touch: the Eternal Son of God truly entered time, geography, and material poverty for our salvation.`,
    link: 'https://www.catholicworldreport.com/2026/12/23/relic-of-christs-manger-preserved-in-rome-makes-tangible-the-incarnation/',
    imageUrl: 'https://cdn.ewtn.com/v1/ecf768a0-f8bf-4e35-b0f2-125e5f047b58?w=1400&h=900&fit=cover&g=face&f=auto&q=82',
    categories: ['Holy Crib', 'St. Mary Major', 'Christmas', 'Catholic Insight'],
    isFullContentLoaded: true
  },
  // Third Sunday of Advent (Gaudete Sunday) — Archive Story (St. Paul Center / Dr. Scott Hahn)
  {
    id: 'spc-one-who-is-coming-advent-3',
    sourceId: 'st-paul-center',
    sourceName: 'St. Paul Center',
    title: 'The Mystery Kept Secret: Scott Hahn Reflects on the Fourth Sunday of Advent',
    author: 'Dr. Scott Hahn',
    publishedDate: 'December 18, 2026',
    readTime: '5 min read',
    summary: 'What is announced to Mary in today’s Gospel is the revelation of all that the prophets had spoken—the mystery kept secret since before the foundation of the world.',
    content: `Readings: 2 Samuel 7:1–5, 8–11, 16 Psalm 89:2–5, 27, 29 Romans 16:25–27 Luke 1:26–38

What is announced to Mary in today’s Gospel is the revelation of all that the prophets had spoken. It is, as Paul declares in today’s Epistle, the mystery kept secret since before the foundation of the world (see Ephesians 1:9; 3:3–9).

Mary is the virgin prophesied to bear a son of the house of David (see Isaiah 7:13–14). And nearly every word the angel speaks to her today evokes and echoes the long history of salvation recorded in the Bible.

Mary is hailed as the “daughter Jerusalem,” called to rejoice that her king, the Lord God, has come into her midst as a mighty savior (see Zephaniah 3:14–17).

The One whom Mary is to bear will be Son of “the Most High”—an ancient divine title first used to describe the God of the priest-king Melchizedek, who brought out bread and wine to bless Abraham at the dawn of salvation history (see Genesis 14:18–19).

He will fulfill the covenant God makes with His chosen one, David, in today’s First Reading. As we sing in today’s Psalm, He will reign forever as highest of the kings of the earth, and He will call God “my Father.” As Daniel saw the Most High grant everlasting dominion to the Son of Man (see Daniel 4:34–35; 7:14), His kingdom will have no end.

He is to rule over the house of Jacob—the title God used in making His covenant with Israel at Sinai (see Exodus 19:3) and again used in promising that all nations would worship the God of Jacob (see Isaiah 2:1–5).

Jesus has been made known, Paul says today, to bring all nations to the obedience of faith. We are called with Mary today to marvel at all that the Lord has done throughout the ages for our salvation. And we, too, must respond to this annunciation with humble obedience—that His will be done, that our lives be lived according to His word.`,
    link: 'https://stpaulcenter.com/posts/the-mystery-kept-secret-scott-hahn-reflects-on-the-fourth-sunday-of-advent',
    imageUrl: 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2010/07/15/15/414081.jpg?quality=75&width=1250&crop=3%3A2%2Csmart&auto=webp',
    categories: ['Fourth Sunday of Advent', 'The Annunciation', 'Scott Hahn', 'Biblical Theology'],
    isFullContentLoaded: true
  },
  // Hero Right Story 1 — EWTN News (Francesca Pollio Fenton)
  {
    id: 'ewtn-jubilee-year-our-lady-of-guadalupe',
    sourceId: 'ewtn-news',
    sourceName: 'EWTN News',
    title: '8 things to know about the Jubilee Year of Our Lady of Guadalupe',
    author: 'Francesca Pollio Fenton',
    publishedDate: 'December 12, 2026',
    readTime: '5 min read',
    summary: 'Pope Leo XIV has granted a special Jubilee Year honoring Our Lady of Guadalupe, marking the 50th anniversary of the basilica’s dedication and offering the faithful plenary indulgences and spiritual renewal.',
    content: `Pope Leo XIV has granted a special Guadalupan Jubilee Year inviting Catholics throughout the Americas and across the universal Church to deepen their devotion to Our Lady of Guadalupe and renew their commitment to the Gospel.

1. Granted by Pope Leo XIV through the Apostolic Penitentiary: The Holy Father authorized the special holy year as a pastoral gift of grace and evangelization for the faithful honoring the Virgin of Tepeyac.

2. Commemorates the 50th anniversary of the New Basilica: The jubilee celebrates half a century since the solemn dedication of the modern Basilica of Our Lady of Guadalupe in Mexico City on October 12, 1976, built to welcome millions of pilgrims from around the globe.

3. Runs from October 12, 2026, through October 12, 2027: Spanning a full calendar year, the jubilee offers parishes, dioceses, and families twelve months of pilgrimages, liturgical celebrations, and Marian catechesis.

4. Marks the anniversary of the Pontifical Coronation: October 12 also recalls the historic canonical coronation of the miraculous image of Our Lady of Guadalupe, originally authorized by Pope Leo XIII in 1887 and celebrated with solemnity in 1895.

5. Encourages pilgrimages to Tepeyac and designated shrines: Faithful are invited to make pilgrimages to Mexico City or designated Guadalupan churches in their local dioceses to pray before the image of the Patroness of the Americas.

6. Prepares the Church for the 500th anniversary in 2031: This holy year serves as a pivotal spiritual milestone on the path toward the five-hundredth anniversary of Our Lady’s December 1531 apparitions to Saint Juan Diego.

7. Plenary indulgences are available under the usual conditions: Catholics may receive a plenary indulgence—applicable to themselves or the souls in purgatory—through sacramental confession, reception of Holy Communion, praying for the Pope’s intentions, reciting the Creed, and detachment from all sin.

8. Unites global Marian devotion: Across Mexico, the United States, Latin America, the Philippines, and beyond, pilgrim image tours and diocesan celebrations are uniting millions in gratitude to the Mother of the true God for whom we live.`,
    link: 'https://www.ewtnnews.com/world/americas/8-things-to-know-about-the-jubilee-year-of-our-lady-of-guadalupe',
    imageUrl: '/images/sunday-stories/guadalupe-jubilee-year.jpg',
    categories: ['Our Lady of Guadalupe', 'Jubilee Year', 'Pope Leo XIV', 'EWTN News'],
    isFullContentLoaded: true
  },
  // Hero Right Story 2 — Word on Fire (Margaret Peppiatt)
  {
    id: 'wof-american-marvel-miguel-cabrera-tilma',
    sourceId: 'word-on-fire',
    sourceName: 'Word on Fire',
    title: 'American Marvel: Miguel Cabrera and the Tilma of Our Lady of Guadalupe',
    author: 'Margaret Peppiatt',
    publishedDate: 'December 12, 2026',
    readTime: '6 min read',
    summary: 'In 1751, master Baroque painter Miguel Cabrera and six fellow artists inspected St. Juan Diego’s tilma up close—and concluded its inexplicable beauty and preservation exceeded all human artistry.',
    content: `In 1751, seven of the most accomplished painters in New Spain were granted extraordinary, close-up access to the tilma of Saint Juan Diego. Commissioned by the Council of the Shrine of Guadalupe in Mexico City, the artists—led by celebrated Baroque master Miguel Mateo Maldonado y Cabrera—were invited to examine the sacred image without its protective glass or frame.

Their assignment was straightforward yet weighty: to evaluate the portrait of Our Lady of Guadalupe through the trained eyes of professional craftsmen, inspecting its weave, pigments, brushwork, and structural condition.

What Miguel Cabrera and his six colleagues witnessed left them stunned. First, the coarsely woven cactus-fiber cloak (ayate) had already survived more than two centuries in humid, saltpeter-laden air without decaying, despite the complete absence of protective sizing or primer that every canvas required.

Second, Cabrera observed no preliminary underdrawing, no grid lines, and no corrective strokes—only luminous color harmonizing techniques that appeared to combine oil, tempera, watercolor, and fresco simultaneously on a single unprepared textile. Even the stars upon her mantle and the golden rays encircling her silhouette defied the standard workshop methods of both European and colonial masters.

Five years later, in 1756, Cabrera published his landmark treatise Maravilla americana (“American Marvel”), testifying publicly that no mortal painter could have produced the image on Saint Juan Diego’s cloak. Alongside his written testimony, Cabrera created faithful devotional copies touched to the original tilma, spreading veneration of the Virgin of Guadalupe across the Americas and to Rome itself.`,
    link: 'https://www.wordonfire.org/articles/american-marvel-miguel-cabrera-and-the-tilma-of-our-lady-of-guadalupe/',
    imageUrl: '/images/sunday-stories/miguel-cabrera-tilma.jpg',
    categories: ['Sacred Art', 'Our Lady of Guadalupe', 'Church History', 'Word on Fire'],
    isFullContentLoaded: true
  },
  // Hero Right Story 3 — EWTN News (Aaron Phillips)
  {
    id: 'ewtn-mother-mary-magdalene-virgin-mary-zero-ad',
    sourceId: 'ewtn-news',
    sourceName: 'EWTN News',
    title: 'Her mother played Mary Magdalene in ‘The Passion,’ now she plays the Virgin Mary in ‘Zero A.D.’',
    author: 'Aaron Phillips',
    publishedDate: 'December 12, 2026',
    readTime: '4 min read',
    summary: 'Actress Deva Cassel—whose mother, Monica Bellucci, portrayed Mary Magdalene in Mel Gibson’s The Passion of the Christ—reflects on portraying the Blessed Virgin Mary in Zero A.D.: The Birth of Christ.',
    content: `Portraying the Mother of Christ on the big screen is no small undertaking—especially when stepping into a cinematic tradition shaped by one’s own family. In Angel Studios’ new theatrical release Zero A.D.: The Birth of Christ, young actress Deva Cassel portrays the Blessed Virgin Mary—more than two decades after her mother, acclaimed Italian actress Monica Bellucci, portrayed Saint Mary Magdalene in Mel Gibson’s landmark 2004 film The Passion of the Christ.

Speaking about her preparation for the role, Cassel shared how deeply she felt both the weight and the quiet beauty of bringing the young Virgin of Nazareth to life. Rather than playing Mary as a distant statue, the film follows the very real perils surrounding the Nativity—from the journey to Bethlehem to King Herod’s deadly suspicion and the flight into Egypt—highlighting Mary’s courage, tenderness, and unwavering trust in God.

Cassel noted that watching her mother’s memorable performance in The Passion of the Christ gave her an early appreciation for how reverent storytelling on film can move audiences across generations and cultures. Stepping onto set for Zero A.D., she sought to capture Mary’s stillness, strength, and maternal devotion amid danger.

Released during the Advent and Christmas season, Zero A.D.: The Birth of Christ invites moviegoers to look beyond familiar Christmas-card imagery and rediscover the dramatic historical stakes—and quiet, world-changing holiness—of the night Christ was born.`,
    link: 'https://www.ewtnnews.com/world/us/her-mother-played-mary-magdalene-in-the-passion-now-she-plays-the-virgin-mary-in-zero-a-d',
    imageUrl: '/images/sunday-stories/zero-ad-virgin-mary.jpg',
    categories: ['Culture & Film', 'Advent', 'Blessed Virgin Mary', 'EWTN News'],
    isFullContentLoaded: true
  },
  // Second Sunday of Advent — Archive Reflection
  {
    id: 'lords-day-prepare-way-for-lord',
    sourceId: 'catholic-exchange',
    sourceName: 'Lord’s Day Reflection',
    title: 'Prepare a Way for the Lord!',
    author: 'Fr. Luke Gregory, OFM',
    publishedDate: 'December 6, 2026',
    readTime: '5 min read',
    summary: 'As the Church celebrates the Second Sunday of Advent, Fr. Luke Gregory, OFM, reflects on the theme: “Prepare a way for the Lord!”',
    content: `As the Church celebrates the Second Sunday of Advent, lighting the second candle on the Advent wreath alongside the first, the sacred liturgy lifts our gaze from the anxieties of our present hour to the urgent, joyful summons spoken through the Prophet Isaiah and Saint John the Baptist: “Prepare a way for the Lord!”

Throughout the Holy Land and across every parish of the universal Church, the voice crying out in the wilderness invites us not merely to rearrange our calendars for December, but to examine the terrain of our own hearts. In the Gospel of Saint Mark, we are brought at once to the threshold of salvation: “The beginning of the gospel of Jesus Christ, the Son of God.” Before Christ enters publicly into our midst, the Precursor calls us to make straight His paths, lowering the high mountains of pride and self-sufficiency and filling in the valleys of spiritual indifference, resentment, and fear.

Consider the tender consolation proclaimed by Isaiah in today’s First Reading: “Comfort, give comfort to my people, says your God. Speak tenderly to Jerusalem, and proclaim to her that her service is at an end, her guilt is expiated.” God does not approach His wounded world with harsh contempt, nor does He leave humanity abandoned in the desert of sin. Rather, like a shepherd gathering the lambs in His arms and carrying them in His bosom, the Lord draws near to bind up what is broken and to restore peace where division has reigned.

Yet true preparation requires honesty and conversion. Saint John the Baptist preaches a baptism of repentance for the forgiveness of sins, reminding us that the crooked paths of our daily habits—impatience in the home, harsh speech, grudges kept alive, neglect of prayer and of the poor—cannot simply be covered over with seasonal sentiment. Advent calls us to step into the sacrament of reconciliation, to ask forgiveness where we have wounded others, and to extend mercy generously where others have wounded us.

As Saint Peter reminds us in the Second Reading, the patience of the Lord is not slowness, but mercy—giving each of us time to repent and to be found “without spot or blemish before him, at peace,” awaiting new heavens and a new earth in which righteousness dwells. Every small act of fidelity, every quiet hour before the Blessed Sacrament, and every concrete gesture of charity toward those who suffer becomes a stone laid smooth along the Lord’s highway.

May the glow of two Advent candles burning together awaken within every home and sanctuary a renewed longing for peace. Clear away the clutter that crowds out the silent voice of grace, walk humbly in truth, and prepare a welcoming way for the Lord Jesus, who comes to bring His light into our darkness.`,
    link: 'https://avosa.org/news/lord-s-day-reflection-prepare-a-way-for-the-lord',
    imageUrl: '/images/sunday-stories/advent-main-story.jpg?v=2',
    categories: ['Second Sunday of Advent', 'Lord’s Day Reflection', 'Gospel of Mark', 'Advent'],
    isFullContentLoaded: true
  },
  // Hero Right Story 1 — St. Paul Center (Dr. Scott Hahn)
  {
    id: 'spc-straighten-the-path-advent-2',
    sourceId: 'st-paul-center',
    sourceName: 'St. Paul Center',
    title: 'Straighten the Path: Scott Hahn Reflects on the Second Sunday of Advent',
    author: 'Dr. Scott Hahn',
    publishedDate: 'December 5, 2026',
    readTime: '5 min read',
    summary: 'As John the Baptist cries out in the wilderness, Dr. Scott Hahn traces how Isaiah 40, Psalm 85, Second Peter, and Mark’s Gospel summon us to prepare a straight highway for our coming King.',
    content: `Our readings on this Second Sunday of Advent are filled with the urgency and hope of a New Exodus. God comes to bring comfort to His people, to gather His scattered flock like a tender shepherd, and to lead them home along a highway made straight across the wilderness.

In the First Reading from Isaiah 40, the prophet addresses a people who have endured exile and sorrow: “Comfort, give comfort to my people, says your God.” In the ancient Near East, before a royal king traveled to visit a distant province, heralds were dispatched ahead of him to command the inhabitants to clear boulders, level hills, fill in washed-out ravines, and prepare a straight, smooth road for the sovereign’s approach. Isaiah takes this royal imagery and elevates it into a prophecy of redemption: every soul and every nation is summoned to prepare a highway for the glory of the Lord.

Saint Mark opens his Gospel (Mark 1:1-8) by showing that this ancient prophecy reaches its fulfillment in the ministry of John the Baptist. Combining the words of Exodus, Malachi, and Isaiah, the Evangelist presents John as the promised messenger sent ahead of the Messiah—standing in the very wilderness near the Jordan where Israel first entered the Promised Land. Clad in camel’s hair like Elijah, John calls the people back to the desert to renew their covenant through repentance and confession of sins.

Why the wilderness? Because in the biblical story, the desert is the place where false securities fall away and Israel learns again to depend completely upon God’s word and mercy. As Psalm 85 sings today, when the people turn back to the Lord with contrite hearts, “kindness and truth shall meet; justice and peace shall kiss.”

In the Second Reading, Saint Peter lifts our eyes from the first coming of Christ to His glorious return at the end of time. The Lord delays His final judgment not out of forgetfulness, but out of fatherly patience, desiring that no one should perish and that all might come to repentance. While the heavens and earth of this passing age await renewal, Christians are called to live in holiness and devotion, hastening the coming of the “new heavens and a new earth in which righteousness dwells.”

How, then, do we straighten the path this week? We begin in the confessional and at the altar. John reminds us that he baptizes only with water, whereas Jesus—the One mightier than he—baptizes with the Holy Spirit. When we acknowledge our sins honestly and invite Christ to reign as King over our thoughts, families, and daily choices, the valleys of discouragement are lifted up, the mountains of pride are brought low, and the glory of the Lord is revealed in us.`,
    link: 'https://stpaulcenter.com/posts/straighten-the-path-scott-hahn-reflects-on-the-second-sunday-of-advent',
    imageUrl: '/images/sunday-stories/straighten-path-advent.jpg',
    categories: ['Second Sunday of Advent', 'Scott Hahn', 'Gospel of Mark', 'Biblical Theology'],
    isFullContentLoaded: true
  },
  // Hero Right Story 2 — EWTN News (Ishmael Adibuah)
  {
    id: 'ewtn-nobel-laureates-pope-leo-ai',
    sourceId: 'ewtn-news',
    sourceName: 'EWTN News',
    title: 'Nobel laureates meet Pope Leo XIV to discuss AI’s impact on world peace',
    author: 'Ishmael Adibuah',
    publishedDate: 'December 4, 2026',
    readTime: '5 min read',
    summary: 'Addressing delegates of the 20th World Summit of Nobel Peace Laureates in the Vatican’s Clementine Hall, Pope Leo XIV urged moral vigilance so artificial intelligence serves human dignity and genuine peace.',
    content: `VATICAN CITY — Pope Leo XIV welcomed delegates and recipients participating in the 20th World Summit of Nobel Peace Laureates to the Apostolic Palace’s Clementine Hall this week for a wide-ranging dialogue on artificial intelligence, disarmament, and the moral foundations of global peace.

Centered on the summit’s theme examining AI’s accelerating impact on international security and human solidarity, the papal audience brought together peace advocates, scientists, civil leaders, and human rights campaigners at a moment when algorithmic decision-making and autonomous systems increasingly shape modern warfare and public discourse.

Speaking directly to the laureates, the Holy Father cautioned against allowing rapid technological innovation to outpace ethical accountability. While recognizing that computational tools can assist medical research, humanitarian logistics, and education, Pope Leo XIV warned that delegating lethal judgment or social governance to unaccountable algorithms undermines human conscience and threatens fragile peace agreements around the world.

Quoting his encyclical Magnifica Humanitas, the Pope reminded the assembly that true progress can never be measured solely by technical efficiency or computational speed. Every invention of human genius must remain ordered to the truth of the human person, created in the image of God and endowed with an inviolable moral responsibility that no machine can replicate or replace.

The Holy Father specifically appealed for binding international ethical guardrails on lethal autonomous weapons systems and called upon technologists, educators, and lawmakers to ensure that artificial intelligence defends the dignity of the vulnerable rather than widening economic division or manipulating public trust.

Participants noted that the Clementine Hall meeting reinforced the growing partnership between the Holy See’s Pontifical Academies and global peace initiatives, emphasizing that authentic peace in a digital century requires not only smarter machines, but wiser, merciful human hearts committed to the common good.`,
    link: 'https://www.ewtnnews.com/vatican/nobel-laureates-meet-pope-leo-xiv-to-discuss-ai-impact-on-world-peace',
    imageUrl: '/assets/aistudio/NOBEL_LAUREATES_MEET_POPE_LEO_XIV_TO_DISCUSS_AI_S_IMPACT_ON_WORLD_PEACE_24b823db.webp',
    categories: ['Vatican', 'Pope Leo XIV', 'Artificial Intelligence', 'World Peace'],
    isFullContentLoaded: true
  },
  // Hero Right Story 3 — EWTN News (Tyler Arnold)
  {
    id: 'ewtn-vatican-approves-us-english-bible-mass',
    sourceId: 'ewtn-news',
    sourceName: 'EWTN News',
    title: 'Vatican approves U.S. bishops’ new English Bible translation for Mass',
    author: 'Tyler Arnold',
    publishedDate: 'December 4, 2026',
    readTime: '4 min read',
    summary: 'The Dicastery for Divine Worship and the Discipline of the Sacraments has confirmed the U.S. bishops’ updated English biblical translation for liturgical proclamation in the Lectionary for Mass.',
    content: `WASHINGTON — The Vatican has granted formal confirmation to the U.S. Conference of Catholic Bishops’ updated English translation of Sacred Scripture prepared for liturgical proclamation at Mass, marking a major milestone after years of scholarly, pastoral, and canonical collaboration.

Following final review by the Dicastery for Divine Worship and the Discipline of the Sacraments in accordance with the liturgical norms of the Holy See, the confirmed text paves the way for the publication of a newly revised Lectionary for Mass for use across dioceses in the United States.

Developed by biblical scholars, linguists, and bishop-members of the USCCB’s Committee on Divine Worship and Subcommittee on the Translation of Scripture Texts, the project sought to pair faithful fidelity to the original Hebrew, Aramaic, and Greek manuscripts—as well as the Nova Vulgata—with clear, reverent, and proclaimable English cadence suited for reading aloud from the parish ambo.

Church leaders noted that the revised Lectionary translation refines key Old and New Testament passages, clarifies doctrinal accuracy, and preserves memorability for the faithful listening in the pews every Sunday and weekday. Responsorial psalms and Gospel pericopes underwent extensive oral testing to ensure natural rhythm for lectors, deacons, priests, and congregations.

Bishops and liturgical publishers will now coordinate a multi-year preparation schedule—including catechetical resources for parishes and printing of new ritual editions—before the mandatory implementation date is announced for U.S. parishes, allowing clergy and faithful alike to enter more deeply into the Word of God proclaimed in the Sacred Liturgy.`,
    link: 'https://www.ewtnnews.com/church-in-the-us/vatican-approves-us-bishops-new-english-bible-translation-for-mass',
    imageUrl: '/assets/aistudio/CATHOLIC_AMERICAN_BIBLE_0520e461.webp',
    categories: ['Church in the U.S.', 'Sacred Liturgy', 'Vatican', 'Sacred Scripture'],
    isFullContentLoaded: true
  },
  // National Catholic Register — Archive Feature
  {
    id: 'ncregister-watch-as-advent-begins',
    sourceId: 'ncregister',
    sourceName: 'National Catholic Register',
    title: 'Watch as Advent Begins',
    author: 'Msgr. Charles Pope',
    publishedDate: 'November 27, 2026',
    readTime: '5 min read',
    summary: 'Sunday, Nov. 29, is the First Sunday of Advent. Today’s readings from Isaiah and Mark’s Gospel set forth our need for a Savior and summon us to spiritual vigilance: “Be watchful! Be alert!”',
    content: `Sunday, Nov. 29, is the First Sunday of Advent. Mass readings: Isaiah 63:16B-17, 19B; 64:2-7; Psalm 80:2-3, 15-16, 18-19; 1 Corinthians 1:3-9; Mark 13:33-37.

Today’s first reading, from Isaiah, sets forth our need for a Savior.

The text says, “Why [O Lord] do you let us wander from your ways?”

It is a common human tendency to wander or drift gradually. It is relatively rare for someone to suddenly decide to reject God, especially if he was raised with some faith. Rather, what usually happens is that we just drift away and get lost. And so we must depend on God being like a shepherd who seeks his lost sheep.

“Oh, that you would rend the heavens and come down, with the mountains quaking before you, while you wrought awesome deeds we could not hope for …” the text continues.

Here, Isaiah gives voice to the human demand to see on our own terms. We demand signs and wonders before we will believe.

We need a Savior to give us a new heart and mind, attuned to the small, still voice of God in a strident world.

The text adds, “Would that you might meet us doing right, that we were mindful of you in our ways! … [W]e are sinful; all of us have become as unclean people.”

We can be “unmindful” of God, too. And we are like unclean people as a group: We sin against God in numerous ways.

Save us, O Lord, from our mediocrity and fear. Come, Lord Jesus!

“All our good deeds are like polluted rags; we have all withered like leaves, and our guilt carries us away like the wind”: If we think there is no good in us at all, then we may think, “Why even bother?”

Thankfully, Isaiah ends on a final hopeful note:

“Yet, O LORD, you are our father; we are the clay and you the potter: We are all the work of your hands.”

God has so loved us that he sent his Son, who is not ashamed to call us brethren.

Our cry, “Come, Lord Jesus!” is heard and heeded by the Father, who loves us and is fashioning us into his very image. God will fix and fashion us well. Help is on the way!

May we watch, as Jesus instructs:

“Jesus said to his disciples: ‘Be watchful! Be alert! You do not know when the time will come. It is like a man traveling abroad. He leaves home and places his servants in charge, each with his own work, and orders the gatekeeper to be on the watch. Watch, therefore; you do not know when the lord of the house is coming, whether in the evening, or at midnight, or at cockcrow, or in the morning. May he not come suddenly and find you sleeping. What I say to you, I say to all: “Watch!”’”`,
    link: 'https://www.ncregister.com/features/112926-sunday-guide',
    imageUrl: '/images/sunday-stories/advent-main-story.jpg',
    categories: ['First Sunday of Advent', 'Sunday Guide', 'Gospel of Mark', 'Advent'],
    isFullContentLoaded: true
  },
  {
    id: 'catholic-exchange-christ-the-king',
    sourceId: 'catholic-exchange',
    sourceName: 'Catholic Exchange',
    title: 'How Is Christ the King in Your Life?',
    author: 'Carolyn McKinney',
    publishedDate: 'November 20, 2026',
    readTime: '6 min read',
    summary: 'In Sunday’s Gospel, Jesus turns from parable to prophecy. How have the parables prepared us for this prophecy on the Solemnity of Christ the King?',
    content: `In Sunday’s Gospel, Jesus turns from parable to prophecy. How have the parables prepared us for this prophecy?

Gospel (Read Mt. 25:31–46)

On this Solemnity of Christ the King, the last Sunday of the liturgical calendar, the Church gives us a Gospel reading that looks back and looks ahead (something we often routinely do at the end of our calendar year). Our readings lately in St. Matthew have taught us that Jesus, like the bridegroom and the master in the parables of the virgins and the talents, will return. We have understood from both of them that His return will precipitate an accounting. (Have we been wise? Have we been faithful stewards of His graces?) Here, Jesus describes this future event, no longer using stories to make His point.

Yet the lessons from those parables, instructing us to be rich in the good works that come from our faith in Him, pervade His description of it. What in it seems familiar?

First, we notice that in both the parables of the virgins and talents, there was an invitation given. At the wedding feast, after a long delay, a cry went up, “Behold, the bridegroom! Come out to meet him!” (Mt. 25:6). In the parable of the talents, also after a long delay, the faithful servants heard from their master, “Come, share your master’s joy!” (Mt. 25:21). Here, as Jesus describes His return as the Son of Man who sits on a throne (yes, after a long delay), with “all the nations…assembled before Him,” the righteous will hear, “Come, you who are blessed by My Father. Inherit the kingdom prepared for you from the foundation of the world” (Mt. 25:34).

The parables prepared us for this final invitation the Lord will extend to the righteous in “all nations.” Why do they receive the invitation? It is because throughout their lives, in response to their faith in Jesus, they took seriously His teaching about love of neighbor. They understand that true love of God must express itself in true love of neighbor. Any love of God that neglects neighbor is the kind Jesus constantly warned us about in the Gospels, in His many run-ins with the Pharisees. It is empty and hypocritical.

Next, notice that both the righteous and the accursed have trouble remembering actually seeing Jesus. They seem to have no sense of having cared for or neglected Him. They simply lived their lives according to their allegiances. The righteous cared about following Jesus and so heeded His words. Jesus counts their actions as having been done for Him, too, so closely does He identify Himself with people for whom He died. The “accursed” neglected or ignored others. Their allegiance was to themselves. They are shocked that in their self-absorption, they were blind to Jesus. In the end, they go to the place of utter, relentless self-absorption, an “eternal punishment.”

What a timely reading this is for us as we end one liturgical year and begin another! We are reminded of the inevitability of Christ’s return and our day of reckoning. We have our imaginations full of the many stories and teachings Jesus has given us in this past year to live our faith in Him, to be doers of the Word, not just hearers. No matter what we find in ourselves as we review our readiness to see Jesus, now is the time to check our allegiance. With Whom do we want to spend eternity? A babe and His mother will soon invite us to the side of a manger. May we be ready to answer their call to “Come!”

Possible response: Lord Jesus, help me to really believe that the best way I can prepare to see You is to see You now in my neighbor.

First Reading (Read Ezek. 34:11–12, 15–17)

This prophecy was written by Ezekiel during the time when Judah was in captivity in Babylon, about 592–570 B.C. Judah was in exile there because of the complete collapse of the kings who sat on David’s throne in Jerusalem. Although there were a few good kings from time to time, most of them broke faith with Israel’s covenant with God, often practicing idolatry and making alliances with foreign powers to protect them from enemies, instead of trusting God. Kings in Israel were supposed to be like the shepherd-king, David, described in Scripture as “a man after God’s own heart” (1 Sam. 13:13–14). By the time of the Exile, so utterly had the kings failed that God vows: “I Myself will look after and tend My sheep.”

The LORD goes on to describe Himself as the Good Shepherd, Who cares lovingly for His sheep, pasturing and protecting them, seeking out the lost and healing the injured. We know, of course, that this is a prophecy of the Incarnation. Jesus, the Son of David and true Shepherd-King, fulfills all these promises made so long ago: “I am the Good Shepherd. The Good Shepherd lays down His life for the sheep” (Jn. 10:11).

Notice that Ezekiel speaks of a coming judgment of the sheep and goats, just as Jesus did in our Gospel reading. The idea of a final judgment was not new in Israel. That is why Jesus, Who called Himself by the same name God gave Ezekiel, “Son of Man,” uses this prophecy to describe the separation of sheep from goats at the end of time. God has long prepared His people for this event in salvation history. He is still preparing us now, if we have ears to hear.

Possible response: Heavenly Father, thank You for not leaving Your sheep without a shepherd. Every bishop’s staff reminds me of Your love.

Psalm (Read Ps. 23:1–3, 5–6)

The psalm picks up the theme of Ezekiel’s prophecy and Jesus’ fulfillment of it: “The LORD is my shepherd; there is nothing I shall want.” How ironic that David, the first shepherd-king of Israel, wrote a beautiful poem that recognized the LORD as his own Shepherd. Even before the Incarnation, David experienced God’s loving kindness and protection in his life, making the comparison with how a good shepherd cares for his sheep. On this Solemnity of Christ the King, let us remember that Jesus will one day return as King over all the nations (He already rules as King in His Church) with a shepherd’s tender heart, and He will call His sheep to “dwell in the house of the LORD for years to come.”

Possible response: The psalm is, itself, a response to our other readings. Read it again prayerfully to make it your own.

Second Reading (Read 1 Cor. 15:20–26, 28)

St. Paul fills out for us some more details of the return of Christ the King at the end of time. He tells us that not only will all those “who belong to Christ” be brought to eternal life, but all God’s enemies will be thoroughly vanquished: “every sovereignty and every authority and power.” The last of His enemies to be destroyed will be death itself.

If we ever wonder why Jesus is taking so long to return, we can surmise that it has something to do with the royal battle happening now that is knocking out His enemies. We might be tempted to think, as we look around us, that it doesn’t look like the kingdom’s enemies are being defeated. However, did it look like sin, death, and the devil had been dealt a mortal blow while Jesus hung on the Cross? Looks can be deceiving.

When all has been accomplished, Jesus will hand over the kingdom to His God and Father. That is when His own will hear the words we long for: “Come, you who are blessed by My Father. Inherit the kingdom prepared for you from the foundation of the world.”

King Jesus, come!

Possible response: Lord Jesus, help me never to doubt the victory of goodness, truth, and life that You have already won.`,
    link: 'https://catholicexchange.com/how-is-christ-the-king-in-your-life/',
    imageUrl: '/assets/aistudio/CHRIST_THE_KING_2_04718613.jpg',
    categories: ['Christ the King', 'Gospel of Matthew', 'Good Shepherd', 'Liturgical Year', 'Prayer & Spirituality'],
    isFullContentLoaded: true
  },
  // EWTN News — Curated Fallback
  {
    id: 'ewtn-news-curated-1',
    sourceId: 'ewtn-news',
    sourceName: 'EWTN News',
    title: 'Global Catholic News & Vatican Reporting from EWTN News',
    author: 'EWTN News Editorial',
    publishedDate: 'Updated Daily',
    readTime: '3 min read',
    summary: 'Faithful reporting on the Holy See, the universal Church, saints, and Catholic life worldwide from EWTN News.',
    content: `EWTN News brings together live reporting from Rome, the Americas, Europe, Asia, and Africa to keep the faithful connected to the life of the universal Catholic Church.

Refresh the feed above to read the latest daily dispatches directly from EWTN News.`,
    link: 'https://www.ewtnnews.com',
    categories: ['Vatican', 'World News', 'EWTN News'],
    isFullContentLoaded: true
  },
  // Spirit Daily — Curated Fallback
  {
    id: 'spirit-daily-curated-1',
    sourceId: 'spirit-daily',
    sourceName: 'Spirit Daily',
    title: 'Daily Spiritual Reflections & Signs of the Times from Spirit Daily',
    author: 'Spirit Daily',
    publishedDate: 'Updated Daily',
    readTime: '3 min read',
    summary: 'Catholic spirituality, prayer reflections, Marian devotion, and spiritual discernment from Spirit Daily.',
    content: `Spirit Daily gathers daily meditations on prayer, the communion of saints, Marian devotion, and the spiritual life of the Church.

Refresh the feed above to load the latest articles directly from Spirit Daily.`,
    link: 'https://spiritdaily.org',
    categories: ['Spirituality', 'Marian Devotion', 'Spirit Daily'],
    isFullContentLoaded: true
  },
  // U.S. Catholic — Curated Fallback
  {
    id: 'us-catholic-curated-1',
    sourceId: 'us-catholic',
    sourceName: 'U.S. Catholic',
    title: 'Faith in Real Life: Religion & Catholic Living from U.S. Catholic',
    author: 'U.S. Catholic Editors',
    publishedDate: 'Updated Daily',
    readTime: '3 min read',
    summary: 'Essays and reporting on Catholic spirituality, theology, liturgy, and everyday parish life from U.S. Catholic.',
    content: `Published by the Claretian Missionaries in Chicago, U.S. Catholic explores Scripture, liturgy, prayer, and how the Gospel meets daily life in the modern world.

Refresh the feed above to read the latest religion stories directly from U.S. Catholic.`,
    link: 'https://uscatholic.org/topics/religion/',
    categories: ['Religion', 'Catholic Living', 'U.S. Catholic'],
    isFullContentLoaded: true
  },
  // Catholic Register — Curated Fallback
  {
    id: 'catholic-register-curated-1',
    sourceId: 'catholic-register',
    sourceName: 'Catholic Register',
    title: 'Features & Faith Reporting from The Catholic Register',
    author: 'The Catholic Register',
    publishedDate: 'Updated Daily',
    readTime: '3 min read',
    summary: 'In-depth Catholic features, Church history, culture, and faithful journalism from Canada’s national Catholic newspaper.',
    content: `The Catholic Register serves readers across Canada and around the world with thoughtful feature stories on Catholic culture, saints, theology, and the life of the Church.

Refresh the feed above to read the latest features and reports directly from The Catholic Register.`,
    link: 'https://www.catholicregister.org/features',
    categories: ['Features', 'Catholic Culture', 'Catholic Register'],
    isFullContentLoaded: true
  }
];

const fullArticleCache = new Map<string, { content: string; imageUrl?: string; readTime: string }>();

export function clearFullArticleCache(): void {
  fullArticleCache.clear();
}

export interface CatholicFeedFetchResult {
  articles: CatholicArticleItem[];
  isLive: boolean;
  liveCount: number;
  newestDate?: string;
  error?: string;
}

export async function fetchFullCatholicArticleContent(
  articleUrl: string
): Promise<{ content: string; imageUrl?: string; readTime: string } | null> {
  if (!articleUrl || !/^https?:\/\//i.test(articleUrl)) return null;
  if (fullArticleCache.has(articleUrl)) {
    return fullArticleCache.get(articleUrl)!;
  }

  try {
    const res = await fetch(`/api/catholic-article-full?url=${encodeURIComponent(articleUrl)}`, {
      signal: AbortSignal.timeout(9000)
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data && typeof data.content === 'string' && data.content.trim().length > 250) {
      const clean = data.content.trim();
      const words = clean.split(/\s+/).length;
      const mins = Math.max(3, Math.min(20, Math.round(words / 180)));
      const result = {
        content: clean,
        imageUrl: data.imageUrl || undefined,
        readTime: `${mins} min read`
      };
      fullArticleCache.set(articleUrl, result);
      return result;
    }
  } catch {
    // Ignore network timeout and keep existing content
  }

  return null;
}

export async function fetchCatholicRssFeedWithStatus(
  sourceId: string,
  forceRefresh: boolean = false
): Promise<CatholicFeedFetchResult> {
  const source = CATHOLIC_RSS_SOURCES.find(s => s.id === sourceId);
  if (!source) {
    return { articles: [], isLive: false, liveCount: 0, error: 'Unknown publication source' };
  }

  if (forceRefresh) {
    clearFullArticleCache();
  }

  const primaryCurated = CURATED_CATHOLIC_ARTICLES.filter(a => a.sourceId === sourceId);
  const fullFallbackList = primaryCurated;

  try {
    const cacheBuster = forceRefresh
      ? `&refresh=1&_t=${Date.now()}`
      : `&_t=${Math.floor(Date.now() / 60000)}`;
    const res = await fetch(`/api/catholic-rss?source=${encodeURIComponent(sourceId)}${cacheBuster}`, {
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, max-age=0',
        Pragma: 'no-cache'
      },
      signal: AbortSignal.timeout(15000)
    });
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error) msg = String(errJson.error);
      } catch {
        // Ignore non-JSON error body
      }
      throw new Error(msg);
    }
    const xml = await res.text();
    const parsed = parseRssXmlToArticles(xml, source);
    if (parsed.length > 0) {
      const combined = parsed.map(item => {
        const matchedCurated = primaryCurated.find(
          cur =>
            (cur.link && item.link && item.link.replace(/\/$/, '') === cur.link.replace(/\/$/, '')) ||
            item.title.toLowerCase() === cur.title.toLowerCase()
        );
        if (matchedCurated) {
          return {
            ...item,
            author: matchedCurated.author || item.author,
            readTime: matchedCurated.readTime || item.readTime,
            imageUrl: matchedCurated.imageUrl || item.imageUrl,
            imageCredit: matchedCurated.imageCredit || item.imageCredit,
            content:
              matchedCurated.isFullContentLoaded || matchedCurated.content.length > item.content.length
                ? matchedCurated.content
                : item.content,
            isFullContentLoaded: matchedCurated.isFullContentLoaded || item.isFullContentLoaded
          };
        }
        return item;
      });
      for (const cur of primaryCurated) {
        if (cur.publishedDate === 'Updated Daily') continue;
        if (!combined.some(p => p.title.toLowerCase() === cur.title.toLowerCase())) {
          combined.push(cur);
        }
      }
      return {
        articles: combined,
        isLive: true,
        liveCount: parsed.length,
        newestDate: parsed[0]?.publishedDate
      };
    }
    return {
      articles: fullFallbackList,
      isLive: false,
      liveCount: 0,
      error: 'No RSS items returned by upstream feed'
    };
  } catch (err: any) {
    return {
      articles: fullFallbackList,
      isLive: false,
      liveCount: 0,
      error: err?.message || 'Unable to reach live RSS feed'
    };
  }
}

export async function fetchCatholicRssArticlesForSource(
  sourceId: string,
  forceRefresh: boolean = false
): Promise<CatholicArticleItem[]> {
  const result = await fetchCatholicRssFeedWithStatus(sourceId, forceRefresh);
  return result.articles;
}

/**
 * Fetches fresh live articles for the 3 Homepage right-column Catholic Articles slots
 * (St. Paul Center, EWTN News, National Catholic Register) while deduplicating shared wire titles
 * and gracefully falling back to HERO_RIGHT_ARTICLES if any feed is unreachable.
 */
export async function fetchLiveHeroRightArticles(): Promise<HeroRightArticleConfig[]> {
  const results = await Promise.allSettled(
    HERO_RIGHT_ARTICLES.map(slot => fetchCatholicRssFeedWithStatus(slot.sourceId, true))
  );

  const usedTitles = new Set<string>();

  return HERO_RIGHT_ARTICLES.map((fallbackSlot, idx) => {
    const res = results[idx];
    if (res.status !== 'fulfilled' || !res.value.isLive || res.value.articles.length === 0) {
      usedTitles.add(normalizeMatchText(fallbackSlot.title));
      return fallbackSlot;
    }

    const liveItems = res.value.articles.filter(isLiveCatholicArticle);
    const picked =
      liveItems.find(item => {
        const key = normalizeMatchText(item.title);
        return key.length > 0 && !usedTitles.has(key);
      }) || liveItems[0];

    if (!picked) {
      usedTitles.add(normalizeMatchText(fallbackSlot.title));
      return fallbackSlot;
    }

    usedTitles.add(normalizeMatchText(picked.title));
    const authorLabel = picked.author || fallbackSlot.author;
    return {
      id: picked.link || picked.id,
      sourceId: fallbackSlot.sourceId,
      sourceName: fallbackSlot.sourceName,
      title: picked.title,
      author: authorLabel,
      byline: fallbackSlot.isLead ? `By ${authorLabel}` : `by ${authorLabel}`,
      link: picked.link,
      publishedDate: picked.publishedDate,
      readTime: picked.readTime,
      summary: picked.summary,
      isLead: fallbackSlot.isLead
    };
  });
}
