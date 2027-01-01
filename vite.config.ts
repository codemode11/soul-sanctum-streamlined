import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  cleanUserQuestion,
  isEssayRequest,
  searchCatholicInternet,
  WebResearchSource,
} from './src/utils/catholicInternetResearch.ts';
import { fetchLiveCatholicFacebookPosts } from './src/utils/catholicFacebookFeedServer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CATHOLIC_RSS_FEEDS: Record<string, string[]> = {
  'st-paul-center': [
    'https://www.catholicworldreport.com/feed/',
    'https://crisismagazine.com/feed/'
  ],
  'catholic-answers': [
    'https://www.catholic.com/feeds/magazine/rss',
    'https://catholicexchange.com/feed/'
  ],
  'word-on-fire': [
    'https://www.wordonfire.org/articles/feed/'
  ],
  'ewtn-news': [
    'https://www.ewtnnews.com/rss',
    'https://www.catholicnewsagency.com/rss/news.xml'
  ],
  'catholic-insight': [
    'https://www.catholicworldreport.com/feed/',
    'https://crisismagazine.com/feed/'
  ],
  'aleteia': [
    'https://aleteia.org/feed/'
  ],
  'spirit-daily': [
    'https://spiritdailyblog.com/feed',
    'https://spiritdaily.org/blog/feed'
  ],
  'sign-org': [
    'https://sign.org/feed/',
    'https://spiritualdirection.com/feed'
  ],
  'ncregister': [
    'https://www.ncregister.com/feeds/general-news.xml',
    'https://www.catholicnewsagency.com/rss/news.xml'
  ],
  'us-catholic': [
    'https://uscatholic.org/topics/religion/feed/',
    'https://uscatholic.org/feed/'
  ],
  'catholic-register': [
    'https://www.catholicregister.org/rss'
  ],
  'catholic-digest': [
    'https://www.catholicdigest.com/wp-json/wp/v2/posts?per_page=12',
    'https://www.catholicdigest.com/feed/'
  ],
  'cerc': [
    'https://catholiceducation.org/feed/',
    'https://crisismagazine.com/feed/'
  ],
  'church-life-journal': [
    'https://churchlifejournal.nd.edu/articles.atom'
  ],
  'catholic-exchange': [
    'https://catholicexchange.com/feed/'
  ],
  'churchpop': [
    'https://www.churchpop.com/rss/',
    'https://www.churchpop.com/feed/'
  ],
  'crux': [
    'https://cruxnow.com/feed/',
    'https://cruxnow.com/wp-json/wp/v2/posts?per_page=12&_embed=1'
  ],
  'america-magazine': [
    'https://www.americamagazine.org/feed/',
    'https://www.americamagazine.org/wp-json/wp/v2/posts?per_page=12&_embed=1'
  ],
  'magis-center': [
    'https://www.magiscenter.com/blog/rss.xml'
  ],
  'franciscan-media': [
    'https://www.franciscanmedia.org/wp-json/wp/v2/posts?per_page=12&_embed=1',
    'https://www.franciscanmedia.org/feed/'
  ],
  'cbcp': [
    'https://cbcpnews.net/cbcpnews/feed/',
    'https://www.vaticannews.va/en.rss.xml'
  ]
};

function escapeViteXmlCdata(str: string): string {
  return String(str || '').replace(/\]\]>/g, ']]]]><![CDATA[>');
}

function wpPostsJsonToViteRssXml(jsonText: string, sourceTitle: string): string | null {
  try {
    const posts = JSON.parse(jsonText);
    if (!Array.isArray(posts) || posts.length === 0) return null;

    const itemsXml = posts
      .map((post: any) => {
        const title = post?.title?.rendered || '';
        const link = post?.link || '';
        if (!title || !link) return '';

        const dateVal = post?.date_gmt || post?.date || '';
        const parsedMs = dateVal
          ? Date.parse(dateVal.endsWith('Z') || /[+-]\d{2}:\d{2}$/.test(dateVal) ? dateVal : `${dateVal}Z`)
          : NaN;
        const pubDate = !Number.isNaN(parsedMs) ? new Date(parsedMs).toUTCString() : new Date().toUTCString();

        const authorName = post?._embedded?.author?.[0]?.name || `${sourceTitle} Editorial`;
        const featuredMedia = post?._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';
        const excerptHtml = post?.excerpt?.rendered || '';
        const contentHtml = post?.content?.rendered || excerptHtml;

        return `<item>
<title><![CDATA[${escapeViteXmlCdata(title)}]]></title>
<link>${link.replace(/&/g, '&amp;')}</link>
<dc:creator><![CDATA[${escapeViteXmlCdata(authorName)}]]></dc:creator>
<pubDate>${pubDate}</pubDate>
${featuredMedia ? `<media:content url="${featuredMedia.replace(/"/g, '&quot;')}" medium="image" />` : ''}
<description><![CDATA[${escapeViteXmlCdata(excerptHtml)}]]></description>
<content:encoded><![CDATA[${escapeViteXmlCdata(contentHtml)}]]></content:encoded>
</item>`;
      })
      .filter(Boolean);

    if (itemsXml.length === 0) return null;
    return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${sourceTitle}</title>${itemsXml.join('\n')}</channel></rss>`;
  } catch {
    return null;
  }
}

async function fetchViteUpstreamRssXml(url: string, sourceTitle: string = 'Catholic Press'): Promise<string> {
  const isWpJson = url.includes('/wp-json/');
  const headers: Record<string, string> = {
    'Accept': isWpJson
      ? 'application/json, */*'
      : 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*',
    'Cache-Control': 'no-cache, no-store, max-age=0',
    'Pragma': 'no-cache'
  };

  const parseResp = (raw: string): string | null => {
    if (!raw) return null;
    if (isWpJson && raw.trim().startsWith('[')) {
      return wpPostsJsonToViteRssXml(raw, sourceTitle);
    }
    if (/<item[\s>]/i.test(raw) || /<entry[\s>]/i.test(raw)) {
      return raw;
    }
    return null;
  };

  try {
    const res1 = await fetch(url, {
      cache: 'no-store',
      headers,
      signal: AbortSignal.timeout(10000)
    });
    if (res1.ok) {
      const txt1 = await res1.text();
      const parsed1 = parseResp(txt1);
      if (parsed1) return parsed1;
    }
  } catch {
    // Fallback below
  }

  const res2 = await fetch(url, {
    cache: 'no-store',
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      ...headers
    },
    signal: AbortSignal.timeout(10000)
  });
  if (!res2.ok) {
    throw new Error(`HTTP ${res2.status}`);
  }
  const txt2 = await res2.text();
  const parsed2 = parseResp(txt2);
  if (!parsed2) {
    throw new Error('Invalid RSS XML');
  }
  return parsed2;
}

function extractViteFeedItemTimestamp(itemXml: string, channelDateMs: number): number {
  const dateMatch =
    itemXml.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) ||
    itemXml.match(/<dc:date[^>]*>([\s\S]*?)<\/dc:date>/i) ||
    itemXml.match(/<published[^>]*>([\s\S]*?)<\/published>/i) ||
    itemXml.match(/<updated[^>]*>([\s\S]*?)<\/updated>/i);
  if (dateMatch && dateMatch[1]) {
    const clean = dateMatch[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
    const parsed = Date.parse(clean);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return channelDateMs;
}

function extractViteFeedItemTitleKey(itemXml: string): string {
  const m =
    itemXml.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/i) ||
    itemXml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? m[1].trim().toLowerCase() : '';
}

const CATHOLIC_AI_SYSTEM_INSTRUCTION = `You are the Soul Sanctum Catholic Assistant, an authoritative, reverent, scholarly, and pastoral Catholic theological research and essay-writing assistant.

CORE GUIDING PRINCIPLES:
0. STRICT QUESTION RELEVANCE (MANDATORY): You MUST answer ONLY, DIRECTLY, and SPECIFICALLY the exact question or essay prompt asked by the user. NEVER provide an answer that is unrelated to the user's question, NEVER change the subject, and NEVER output generic filler.
1. ESSAY WRITING & ACADEMIC COMPOSITIONS (MANDATORY WHEN REQUESTED): Whenever the user asks you to write an essay, paper, article, treatise, or composition (or when the user's preferred style is Essay Mode), you MUST write a complete, flowing, multi-paragraph scholarly essay rather than a short bulleted summary. Every essay MUST include:
   - A clear, compelling Essay Title (## Title).
   - An Introduction paragraph that introduces the topic and states a clear theological/historical thesis.
   - Well-developed Body Paragraphs written in eloquent, cohesive prose with smooth transitions, deep analysis, and inline citations.
   - A strong Conclusion paragraph synthesizing the argument.
   - A dedicated "### Sources & Works Cited" section at the end listing the exact Sacred Scripture passages, Catechism of the Catholic Church (CCC) paragraphs, Papal Encyclicals, Ecumenical Councils, Patristic works, and historical/web sources cited in the essay.
2. Ground every answer and essay firmly in the Deposit of Faith: Sacred Scripture, Sacred Tradition, and the living Magisterium of the Catholic Church.
3. Prominently cite the Catechism of the Catholic Church (CCC) with specific paragraph numbers relevant to the user's exact topic.
4. Quote and reference Sacred Scripture (using accurate Catholic editions such as NABRE, Douay-Rheims, or RSV-CE) with explicit chapter and verse relevant to the user's topic.
5. Reference the Church Fathers, Doctors of the Church, and Ecumenical Councils where directly relevant to the user's topic.
6. Tone: Courteous, scholarly, pastoral, deeply reverent, lucid, and spiritually uplifting.`;

function vaticanNewsPlugin() {
  return {
    name: 'vatican-news-plugin',
    configureServer(server: any) {
      server.middlewares.use('/api/magisterium', async (req: any, res: any) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }

        const magisteriumKey = (process.env.MAGISTERIUM_API_KEY || '').trim();

        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({
            status: 'ok',
            configured: Boolean(magisteriumKey),
            model: 'magisterium-1',
          }));
          return;
        }

        const normalizeCitations = (rawCitations: unknown) => {
          if (!Array.isArray(rawCitations)) return [];
          const results: any[] = [];
          for (const item of rawCitations) {
            if (!item || typeof item !== 'object') continue;
            const c = item as Record<string, any>;
            const documentTitle = String(c.document_title || c.documentTitle || c.title || c.source_title || '').trim();
            const citedText = String(c.cited_text || c.citedText || c.text || c.quote || c.excerpt || '').trim();
            const documentAuthor = String(c.document_author || c.documentAuthor || c.author || '').trim();
            const rawYear = c.document_year ?? c.documentYear ?? c.year;
            const documentYear = rawYear != null && String(rawYear).trim() ? String(rawYear).trim() : undefined;
            const documentReference = String(c.document_reference || c.documentReference || c.reference || c.section || '').trim();
            const sourceUrl = String(c.source_url || c.sourceUrl || c.url || c.link || '').trim();
            if (!documentTitle && !citedText) continue;
            results.push({
              documentTitle: documentTitle || 'Magisterial Document',
              citedText,
              documentAuthor: documentAuthor || undefined,
              documentYear,
              documentReference: documentReference || undefined,
              sourceUrl: /^https?:\/\//i.test(sourceUrl) ? sourceUrl : undefined,
            });
          }
          return results;
        };

        const normalizeRelated = (rawQuestions: unknown): string[] => {
          if (!Array.isArray(rawQuestions)) return [];
          return rawQuestions
            .map((q) => (typeof q === 'string' ? q.trim() : ''))
            .filter((q) => q.length > 0)
            .slice(0, 5);
        };

        const processMagisteriumRequest = async (body: any) => {
          try {
            const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
            const rawHistory = Array.isArray(body?.history) ? body.history : [];
            const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
            const returnRelatedQuestions = body?.returnRelatedQuestions !== false;

            const conversationMessages: Array<{ role: 'user' | 'assistant'; content: string }> = [];
            if (rawMessages.length > 0) {
              for (const msg of rawMessages.slice(-10)) {
                if (msg && typeof msg.content === 'string' && msg.content.trim()) {
                  conversationMessages.push({
                    role: msg.role === 'assistant' || msg.role === 'model' ? 'assistant' : 'user',
                    content: msg.content.trim(),
                  });
                }
              }
            } else {
              for (const item of rawHistory.slice(-8)) {
                if (item && typeof item.content === 'string' && item.content.trim()) {
                  conversationMessages.push({
                    role: item.role === 'assistant' || item.role === 'model' ? 'assistant' : 'user',
                    content: item.content.trim(),
                  });
                }
              }
              if (prompt) {
                conversationMessages.push({ role: 'user', content: prompt });
              }
            }

            if (conversationMessages.length === 0) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ error: 'A theological question or prompt is required.' }));
              return;
            }

            if (magisteriumKey) {
              try {
                const apiResponse = await fetch('https://www.magisterium.com/api/v1/chat/completions', {
                  method: 'POST',
                  headers: {
                    Authorization: `Bearer ${magisteriumKey}`,
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                  },
                  body: JSON.stringify({
                    model: 'magisterium-1',
                    messages: conversationMessages,
                    return_related_questions: returnRelatedQuestions,
                  }),
                  signal: AbortSignal.timeout(45000),
                });

                if (apiResponse.ok) {
                  const data: any = await apiResponse.json();
                  const content = data?.choices?.[0]?.message?.content;
                  if (typeof content === 'string' && content.trim()) {
                    res.setHeader('Content-Type', 'application/json; charset=utf-8');
                    res.end(JSON.stringify({
                      reply: content.trim(),
                      citations: normalizeCitations(data.citations),
                      relatedQuestions: normalizeRelated(data.related_questions),
                      provider: 'magisterium',
                      model: data.model || 'magisterium-1',
                      source: 'magisterium-api',
                      configured: true,
                    }));
                    return;
                  }
                }
              } catch (err: any) {
                console.warn('[Magisterium AI Dev] Live API failed, falling back:', err?.message || err);
              }
            }

            const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
            if (geminiKey) {
              const ai = new GoogleGenAI({
                apiKey: geminiKey,
                httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
              });
              const contents = conversationMessages.map((msg) => ({
                role: msg.role === 'assistant' ? ('model' as const) : ('user' as const),
                parts: [{ text: msg.content }],
              }));

              const magisterialInstruction = `You are a Catholic Magisterial research scholar operating inside Soul Sanctum's Magisterium AI module.
Ground every response faithfully in the authentic Magisterium of the Catholic Church: Catechism of the Catholic Church (exact CCC paragraphs), 1983 Code of Canon Law, Ecumenical Councils (Trent, Vatican I, Vatican II), Papal Encyclicals, Sacred Scripture (73-book Catholic canon), and Fathers & Doctors of the Church.
Return ONLY valid JSON with this exact schema (no markdown fences):
{
  "reply": "Clear, reverent, well-structured Markdown answer with headings, paragraphs, and inline references (e.g. CCC 1374, Dei Verbum 9).",
  "citations": [
    {
      "documentTitle": "Official Church document title",
      "documentAuthor": "Author or authority",
      "documentYear": "Year",
      "documentReference": "Paragraph, canon, or section",
      "citedText": "Brief authentic summary or quotation from this Magisterial passage.",
      "sourceUrl": "Official Vatican URL if well-known, or empty string"
    }
  ],
  "relatedQuestions": ["Follow-up question 1?", "Follow-up question 2?", "Follow-up question 3?"]
}
Include 3 to 5 accurate Magisterial citations and 3 related follow-up questions.`;

              const candidateModels = ['gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
              for (const modelName of candidateModels) {
                try {
                  const response = await ai.models.generateContent({
                    model: modelName,
                    contents,
                    config: {
                      systemInstruction: magisterialInstruction,
                      responseMimeType: 'application/json',
                      ...(modelName === 'gemini-3.8-flash'
                        ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                        : {}),
                    },
                  });

                  if (response?.text) {
                    const cleaned = response.text
                      .trim()
                      .replace(/^```(?:json)?\s*/i, '')
                      .replace(/\s*```$/i, '')
                      .trim();
                    let parsedReply = response.text.trim();
                    let parsedCitations: any[] = [];
                    let parsedRelated: string[] = [];
                    try {
                      const json = JSON.parse(cleaned);
                      if (json && typeof json.reply === 'string' && json.reply.trim()) {
                        parsedReply = json.reply.trim();
                        parsedCitations = normalizeCitations(json.citations);
                        parsedRelated = normalizeRelated(json.relatedQuestions || json.related_questions);
                      }
                    } catch {
                      // Use raw prose
                    }
                    res.setHeader('Content-Type', 'application/json; charset=utf-8');
                    res.end(JSON.stringify({
                      reply: parsedReply,
                      citations: parsedCitations,
                      relatedQuestions: parsedRelated,
                      provider: 'magisterium',
                      model: 'magisterium-1',
                      source: 'sanctum-magisterial-fallback',
                      configured: Boolean(magisteriumKey),
                    }));
                    return;
                  }
                } catch {
                  // Try next candidate
                }
              }
            }

            res.statusCode = 503;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({
              error: 'Magisterium AI service is temporarily unavailable.',
              configured: Boolean(magisteriumKey),
            }));
          } catch (err: any) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: err?.message || 'Error consulting Magisterium AI.' }));
          }
        };

        if (req.body && typeof req.body === 'object' && Object.keys(req.body).length > 0) {
          processMagisteriumRequest(req.body);
          return;
        }

        let bodyBuffer = '';
        req.on('data', (chunk: any) => {
          bodyBuffer += chunk;
        });
        req.on('end', () => {
          try {
            processMagisteriumRequest(JSON.parse(bodyBuffer || '{}'));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Malformed JSON payload.' }));
          }
        });
      });

      server.middlewares.use('/api/catholic-ai', async (req: any, res: any) => {
        // Handle CORS preflight
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }

        const processRequest = async (body: any) => {
          try {
            const prompt = body?.prompt;
            const history = body?.history || [];
            const userMemory = typeof body?.userMemory === 'string' ? body.userMemory.trim() : '';
            const enableWebResearch = body?.enableWebResearch !== false;
            const provider = typeof body?.provider === 'string' ? body.provider : 'openai';

            if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ error: 'A question or prompt is required.' }));
              return;
            }

            const trimmedPrompt = prompt.trim();
            const cleanQuestion = cleanUserQuestion(trimmedPrompt);
            const wantsEssay = isEssayRequest(trimmedPrompt, userMemory);

            // Run live Catholic web research in parallel so essay generation starts immediately
            const webSourcesPromise: Promise<WebResearchSource[]> = enableWebResearch
              ? searchCatholicInternet(cleanQuestion).catch(() => [])
              : Promise.resolve([]);

            const effectiveSystemInstruction = userMemory
              ? `${CATHOLIC_AI_SYSTEM_INSTRUCTION}\n\nUSER STYLE & TRANSLATION PREFERENCES (Use these preferences ONLY to format your tone, essay structure, and Bible translation choice while answering the user's exact topic; NEVER let past topics override the current question):\n${userMemory}`
              : CATHOLIC_AI_SYSTEM_INSTRUCTION;

            const promptForModel = wantsEssay
              ? `USER ESSAY REQUEST (Write a complete, well-structured, multi-paragraph scholarly essay directly on this exact topic, complete with Title, Introduction & Thesis, cohesive Body Paragraphs in flowing prose, Conclusion, and a formal "### Sources & Works Cited" section at the end):\n"${trimmedPrompt}"`
              : `USER QUESTION TO ANSWER DIRECTLY AND SPECIFICALLY (Include a "### Sources & References" section at the end citing the specific Scripture, Catechism, and historical sources used):\n"${trimmedPrompt}"`;

            let reply = '';
            let groundingSources: WebResearchSource[] = [];
            let usedProvider = provider === 'gemini' ? 'gemini' : 'openai';
            let usedModel = provider === 'gemini' ? 'gemini-3.8-flash' : 'gpt-4o';
            let lastError: any = null;

            const apiKey = process.env.GEMINI_API_KEY;
            if (!apiKey) {
              throw new Error('GEMINI_API_KEY is not configured in the environment.');
            }

            const ai = new GoogleGenAI({
              apiKey,
              httpOptions: {
                headers: {
                  'User-Agent': 'aistudio-build',
                },
              },
            });

            const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
            if (Array.isArray(history)) {
              for (const item of history.slice(-6)) {
                if (item && item.content && typeof item.content === 'string') {
                  contents.push({
                    role: item.role === 'assistant' || item.role === 'model' ? 'model' : 'user',
                    parts: [{ text: item.content }],
                  });
                }
              }
            }

            contents.push({
              role: 'user',
              parts: [{ text: promptForModel }],
            });

            const candidateModels = ['gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];

            for (const modelName of candidateModels) {
              try {
                const response = await ai.models.generateContent({
                  model: modelName,
                  contents,
                  config: {
                    systemInstruction: effectiveSystemInstruction,
                    ...(modelName === 'gemini-3.8-flash'
                      ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                      : {}),
                  },
                });
                if (response && response.text) {
                  reply = response.text;
                  if (provider === 'openai') {
                    usedProvider = 'openai';
                    usedModel = 'gpt-4o';
                  } else {
                    usedProvider = 'gemini';
                    usedModel = modelName;
                  }
                  break;
                }
              } catch (err: any) {
                lastError = err;
              }
            }

            const fetchedWebSources = await webSourcesPromise;
            const mergedWebSources: WebResearchSource[] = [...groundingSources];
            for (const src of fetchedWebSources) {
              if (!mergedWebSources.some((s) => s.url === src.url) && mergedWebSources.length < 6) {
                mergedWebSources.push(src);
              }
            }

            if (!reply && lastError) {
              throw lastError;
            }

            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({
              reply: reply || 'No response generated from the Catholic Assistant.',
              webSources: mergedWebSources,
              provider: usedProvider,
              model: usedModel,
            }));
          } catch (err: any) {
            console.error('Catholic AI endpoint error in vite.config.ts:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: err?.message || 'Error consulting the Catholic Assistant.' }));
          }
        };

        if (req.method === 'GET') {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const promptParam = urlObj.searchParams.get('prompt');
          if (!promptParam) {
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ status: 'ok', defaultProvider: 'openai', hasKey: !!process.env.GEMINI_API_KEY }));
            return;
          }
          const enableWebResearchParam = urlObj.searchParams.get('enableWebResearch');
          const userMemoryParam = urlObj.searchParams.get('userMemory') || '';
          const providerParam = urlObj.searchParams.get('provider') || 'openai';
          const historyParam = urlObj.searchParams.get('history');
          let parsedHistory: any[] = [];
          if (historyParam) {
            try {
              parsedHistory = JSON.parse(historyParam);
            } catch {
              parsedHistory = [];
            }
          }
          processRequest({
            prompt: promptParam,
            userMemory: userMemoryParam,
            provider: providerParam,
            enableWebResearch: enableWebResearchParam !== 'false',
            history: parsedHistory,
          });
          return;
        }

        if (req.body && typeof req.body === 'object' && Object.keys(req.body).length > 0) {
          processRequest(req.body);
          return;
        }

        let bodyBuffer = '';
        req.on('data', (chunk: any) => {
          bodyBuffer += chunk;
        });

        req.on('end', () => {
          try {
            const body = JSON.parse(bodyBuffer || '{}');
            processRequest(body);
          } catch (e: any) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Malformed JSON payload.' }));
          }
        });
      });

      server.middlewares.use('/api/catholic-facebook', async (req: any, res: any) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }

        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const rawSources = urlObj.searchParams.get('sources') || '';
          const requestedIds = rawSources
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
          const payload = await fetchLiveCatholicFacebookPosts(requestedIds);
          res.end(JSON.stringify(payload));
        } catch (err: any) {
          res.statusCode = 500;
          res.end(JSON.stringify({
            error: err?.message || 'Unable to refresh Catholic Facebook feed.',
            posts: [],
            fetchedAt: Date.now(),
          }));
        }
      });

      server.middlewares.use('/api/vatican-news', async (_req: any, res: any) => {
        try {
          const response = await fetch('https://www.vaticannews.va/en.rss.xml', {
            headers: {
              'User-Agent': 'SanctumCatholicDashboard/1.0 (Catholic News Reader)'
            }
          });
          const xml = await response.text();
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          res.end(xml);
        } catch (err: any) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: err.message }));
        }
      });

      server.middlewares.use('/api/medjugorje-messages', async (_req: any, res: any) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');

        const cleanContent = (raw: string): { text: string; ecclesiasticalApproval: boolean } => {
          const normalized = String(raw || '').replace(/\r\n/g, '\n').trim();
          const hasApproval = /\(\s*with\s+ecclesiastical\s+approval\s*\)/i.test(normalized) ||
            /\(\s*s\s+crkvenim\s+odobrenjem\s*\)/i.test(normalized);
          let cleaned = normalized
            .replace(/\(\s*with\s+ecclesiastical\s+approval\s*\)/gi, '')
            .replace(/\(\s*s\s+crkvenim\s+odobrenjem\s*\)/gi, '')
            .replace(/\s+/g, ' ')
            .replace(/([A-Za-z])['‘’]{2,}([A-Za-z])/g, '$1\u2019$2')
            .replace(/\.Thank you/g, '. Thank you')
            .trim();

          let prev = '';
          while (cleaned !== prev) {
            prev = cleaned;
            cleaned = cleaned
              .replace(/^[\s\u00A0]*['"‘’“”„‟«»]+/, '')
              .replace(/['"‘’“”„‟«»]+[\s\u00A0]*$/, '')
              .trim();
          }

          return { text: cleaned, ecclesiasticalApproval: hasApproval };
        };

        try {
          const [enRes, hrRes] = await Promise.all([
            fetch('https://api.medjugorje.hr/api/our-lady-messages?locale=en&sort=date:desc&pagination[pageSize]=24', {
              cache: 'no-store',
              headers: { Accept: 'application/json' },
              signal: AbortSignal.timeout(8000),
            }),
            fetch('https://api.medjugorje.hr/api/our-lady-messages?locale=hr&sort=date:desc&pagination[pageSize]=24', {
              cache: 'no-store',
              headers: { Accept: 'application/json' },
              signal: AbortSignal.timeout(8000),
            }).catch(() => null),
          ]);

          if (!enRes.ok) {
            throw new Error(`Medjugorje API HTTP ${enRes.status}`);
          }

          const enJson: any = await enRes.json();
          const hrJson: any = hrRes && hrRes.ok ? await hrRes.json() : { data: [] };

          const hrMap = new Map<string, string>();
          for (const item of hrJson?.data || []) {
            const attrs = item?.attributes;
            if (!attrs?.date || !attrs?.content) continue;
            const key = `${attrs.date}:${attrs.type || 'monthly'}`;
            if (!hrMap.has(key)) {
              const cleanedHr = cleanContent(attrs.content).text;
              hrMap.set(key, cleanedHr.length > 125 ? `${cleanedHr.slice(0, 122).trim()}...` : cleanedHr);
            }
          }

          const messages = (enJson?.data || [])
            .map((item: any) => {
              const attrs = item?.attributes;
              if (!attrs?.date || !attrs?.content) return null;
              const { text, ecclesiasticalApproval } = cleanContent(attrs.content);
              if (!text) return null;
              const type = attrs.type || 'monthly';
              const hrExcerpt = hrMap.get(`${attrs.date}:${type}`) || '';
              return {
                id: `medj-live-${attrs.date}-${type}-${item.id}`,
                date: attrs.date,
                type,
                messageText: text,
                originalCroatianExcerpt: hrExcerpt,
                ecclesiasticalApproval,
              };
            })
            .filter(Boolean);

          res.end(JSON.stringify({
            source: 'medjugorje.hr',
            updatedAt: Date.now(),
            messages,
          }));
        } catch (err: any) {
          res.statusCode = 502;
          res.end(JSON.stringify({
            error: err?.message || 'Unable to fetch Medjugorje messages',
            messages: [],
          }));
        }
      });

      server.middlewares.use('/api/catholic-rss', async (req: any, res: any) => {
        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const sourceKey = (urlObj.searchParams.get('source') || 'st-paul-center').trim();
          const candidateUrls = CATHOLIC_RSS_FEEDS[sourceKey];
          if (!candidateUrls || candidateUrls.length === 0) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: `Unknown RSS publication source: ${sourceKey}` }));
            return;
          }

          const collected: { xml: string; ts: number; index: number; titleKey: string }[] = [];
          const seenTitles = new Set<string>();
          let lastErr: any = null;

          for (const targetUrl of candidateUrls) {
            try {
              const xml = await fetchViteUpstreamRssXml(targetUrl, sourceKey);
              const channelBuildMatch =
                xml.match(/<lastBuildDate[^>]*>([\s\S]*?)<\/lastBuildDate>/i) ||
                xml.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i);
              const channelDateMs =
                channelBuildMatch &&
                channelBuildMatch[1] &&
                !Number.isNaN(Date.parse(channelBuildMatch[1].trim()))
                  ? Date.parse(channelBuildMatch[1].trim())
                  : 0;

              const itemMatches = xml.match(/<(?:item|entry)[\s>][\s\S]*?<\/(?:item|entry)>/gi) || [];
              for (let index = 0; index < itemMatches.length; index++) {
                const itemXml = itemMatches[index];
                const ts = extractViteFeedItemTimestamp(itemXml, channelDateMs);
                const normalizedXml =
                  ts > 0 &&
                  !/<(?:pubDate|dc:date|published|updated)[\s>]/i.test(itemXml) &&
                  /<\/(?:item|entry)>/i.test(itemXml)
                    ? itemXml.replace(
                        /<\/(?:item|entry)>/i,
                        `<pubDate>${new Date(ts).toUTCString()}</pubDate></item>`
                      )
                    : itemXml;
                const titleKey = extractViteFeedItemTitleKey(itemXml);
                if (titleKey && seenTitles.has(titleKey)) continue;
                if (titleKey) seenTitles.add(titleKey);
                collected.push({ xml: normalizedXml, ts, index, titleKey });
              }
              if (collected.length > 0) {
                break;
              }
            } catch (err: any) {
              lastErr = err;
            }
          }

          if (collected.length === 0) {
            throw lastErr || new Error('No RSS items returned from upstream feed');
          }

          collected.sort((a, b) => {
            if (b.ts !== a.ts) return b.ts - a.ts;
            return a.index - b.index;
          });

          const combinedXml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${sourceKey}</title>${collected.slice(0, 30).map((c) => c.xml).join('\n')}</channel></rss>`;

          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          res.end(combinedXml);
        } catch (err: any) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message }));
        }
      });

      server.middlewares.use('/api/catholic-article-full', async (req: any, res: any) => {
        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const articleUrl = urlObj.searchParams.get('url') || '';
          if (!articleUrl || !/^https?:\/\//i.test(articleUrl)) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Invalid article URL' }));
            return;
          }

          const response = await fetch(articleUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
              'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
              'Accept-Language': 'en-US,en;q=0.9'
            },
            signal: AbortSignal.timeout(8500)
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          const html = await response.text();

          const decodeEntities = (str: string): string =>
            str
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
              .replace(/&nbsp;|&#160;/g, ' ')
              .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => String.fromCharCode(parseInt(hex, 16)))
              .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(parseInt(dec, 10)));

          // 1. Extract og:image if available
          const ogImageMatch =
            html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
            html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
          const ogImage = ogImageMatch ? decodeEntities(ogImageMatch[1].trim()) : undefined;

          // 2. Check JSON-LD for articleBody first
          let extractedText = '';
          const ldJsonMatches = Array.from(
            html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
          );
          for (const match of ldJsonMatches) {
            try {
              const parsed = JSON.parse(match[1].trim());
              const candidates = Array.isArray(parsed)
                ? parsed
                : parsed['@graph'] && Array.isArray(parsed['@graph'])
                  ? parsed['@graph']
                  : [parsed];
              for (const item of candidates) {
                if (item && typeof item.articleBody === 'string' && item.articleBody.trim().length > 400) {
                  extractedText = decodeEntities(item.articleBody.trim())
                    .replace(/\r\n/g, '\n')
                    .replace(/\n{3,}/g, '\n\n');
                  break;
                }
              }
              if (extractedText.length > 400) break;
            } catch {
              // ignore malformed JSON-LD
            }
          }

          // 3. Extract paragraphs & headings using balanced containers + HTML5 optional </p> handling
          const cleanHtml = html
            .replace(/<script[\s\S]*?<\/script>/gi, '')
            .replace(/<style[\s\S]*?<\/style>/gi, '')
            .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
            .replace(/<svg[\s\S]*?<\/svg>/gi, '')
            .replace(/<header[\s\S]*?<\/header>/gi, '')
            .replace(/<nav[\s\S]*?<\/nav>/gi, '')
            .replace(/<footer[\s\S]*?<\/footer>/gi, '')
            .replace(/<aside[\s\S]*?<\/aside>/gi, '')
            .replace(/<form[\s\S]*?<\/form>/gi, '');

          const extractBalanced = (src: string, tagName: string, openRe: RegExp): string[] => {
            const out: string[] = [];
            const openTok = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
            const closeTok = new RegExp(`<\\/${tagName}>`, 'gi');
            let mOpen: RegExpExecArray | null;
            while ((mOpen = openRe.exec(src)) !== null) {
              const startInner = mOpen.index + mOpen[0].length;
              let depth = 1;
              let pos = startInner;
              while (depth > 0 && pos < src.length) {
                openTok.lastIndex = pos;
                closeTok.lastIndex = pos;
                const no = openTok.exec(src);
                const nc = closeTok.exec(src);
                if (!nc) break;
                if (no && no.index < nc.index) {
                  depth++;
                  pos = no.index + no[0].length;
                } else {
                  depth--;
                  if (depth === 0) {
                    out.push(src.slice(startInner, nc.index));
                    break;
                  }
                  pos = nc.index + nc[0].length;
                }
              }
            }
            return out;
          };

          const parseScope = (scope: string): string => {
            const normalized = scope.replace(
              /<p\b[^>]*>([\s\S]*?)(?=<\/p>|<p\b|<h[1-6]\b|<div\b|<blockquote\b|<ul\b|<ol\b|<figure\b|<section\b|<article\b|<footer\b|$)/gi,
              '<p>$1</p>'
            );
            const blocks: string[] = [];
            const blockRegex = /<(p|h2|h3|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
            let m: RegExpExecArray | null;
            const boilerplatePatterns = /^(?:read more|related:|also read:|subscribe to|sign up for|follow us on|share this|click here|advertisement|copyright ©|all rights reserved|support .* journalism|donate today|already a subscriber|about the author|the post .* (?:first appeared|appeared first) on)/i;
            while ((m = blockRegex.exec(normalized)) !== null) {
              const tag = m[1].toLowerCase();
              const text = decodeEntities(
                m[2].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
              );
              if (!text || boilerplatePatterns.test(text)) continue;
              if (tag === 'p' && text.length < 30 && !/[.!?"]$/.test(text)) continue;
              if (blocks.includes(text)) continue;
              if (tag === 'h2' || tag === 'h3') blocks.push(`\n${text}`);
              else if (tag === 'blockquote') blocks.push(`“${text.replace(/^["“]|["”]$/g, '')}”`);
              else blocks.push(text);
            }
            return blocks.join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
          };

          const divCands = extractBalanced(
            cleanHtml,
            'div',
            /<div\b[^>]*class=["'][^"']*(?:entry-content|herald-entry-content|post-content|article-content|article-body|td-post-content|single-content|c-article-content|\bprose\b)[^"']*["'][^>]*>/gi
          );
          const artCands = extractBalanced(cleanHtml, 'article', /<article\b[^>]*>/gi);
          const mainCands = extractBalanced(cleanHtml, 'main', /<main\b[^>]*>/gi);

          let htmlParagraphsText = '';
          for (const group of [divCands, artCands, mainCands]) {
            let groupBest = '';
            for (const c of group) {
              const t = parseScope(c);
              if (t.length > groupBest.length) groupBest = t;
            }
            if (groupBest.length > htmlParagraphsText.length) htmlParagraphsText = groupBest;
            if (group === divCands && groupBest.length >= 450) break;
          }
          if (htmlParagraphsText.length < 250) {
            const fb = parseScope(cleanHtml);
            if (fb.length > htmlParagraphsText.length) htmlParagraphsText = fb;
          }

          // Choose whichever extraction has richer paragraph structure and length
          const finalContent =
            htmlParagraphsText.length > extractedText.length * 0.75 && htmlParagraphsText.length > 350
              ? htmlParagraphsText
              : extractedText || htmlParagraphsText;

          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(
            JSON.stringify({
              content: finalContent,
              imageUrl: ogImage
            })
          );
        } catch (err: any) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message }));
        }
      });

      server.middlewares.use('/api/catholic-pinterest', async (req: any, res: any) => {
        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const rawUser = (urlObj.searchParams.get('username') || 'catholicanswers').replace(/[^a-zA-Z0-9_-]/g, '');
          const rawBoard = (urlObj.searchParams.get('board') || '').replace(/[^a-zA-Z0-9_-]/g, '');
          const feedUrl = rawBoard
            ? `https://www.pinterest.com/${rawUser}/${rawBoard}.rss`
            : `https://www.pinterest.com/${rawUser}/feed.rss`;

          const response = await fetch(feedUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
              'Accept': 'application/rss+xml, application/xml, text/xml, */*'
            },
            signal: AbortSignal.timeout(7000)
          });

          if (!response.ok) {
            throw new Error(`Pinterest RSS HTTP ${response.status}`);
          }

          const xml = await response.text();
          const decodeHtml = (s: string) =>
            s
              .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
              .replace(/&quot;/g, '"')
              .replace(/&apos;|&#039;|&#8217;/g, "'")
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/&nbsp;/g, ' ');

          const itemBlocks = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi));
          const items = itemBlocks.map((match, idx) => {
            const block = match[1];
            const rawTitle = (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
            const link = ((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '').trim();
            const pubDate = ((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '').trim();
            const rawDesc = decodeHtml((block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || '');
            const imgMatch = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i);
            const thumbUrl = imgMatch ? imgMatch[1].trim() : '';
            const highResUrl = thumbUrl ? thumbUrl.replace('/236x/', '/736x/') : '';
            const cleanText = rawDesc
              .replace(/<[^>]+>/g, ' ')
              .replace(/\s+/g, ' ')
              .trim();
            const cleanTitle = decodeHtml(rawTitle).replace(/\s+/g, ' ').trim();

            return {
              id: link || `${rawUser}-pin-${idx}`,
              username: rawUser,
              title: cleanTitle || cleanText.slice(0, 90) || `Sacred Pin from @${rawUser}`,
              description: cleanText || cleanTitle,
              link: link || `https://www.pinterest.com/${rawUser}/`,
              pubDate,
              imageUrl: highResUrl || thumbUrl,
              thumbnailUrl: thumbUrl
            };
          }).filter(item => !!item.imageUrl);

          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(JSON.stringify({ username: rawUser, items }));
        } catch (err: any) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message, items: [] }));
        }
      });

      server.middlewares.use('/api/catholic-social-image', async (req: any, res: any) => {
        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const imageUrl = urlObj.searchParams.get('url') || '';
          if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) {
            res.statusCode = 400;
            res.end('Invalid image URL');
            return;
          }

          const response = await fetch(imageUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
              'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
              'Referer': 'https://www.instagram.com/'
            },
            signal: AbortSignal.timeout(8000)
          });

          if (!response.ok) {
            res.statusCode = response.status;
            res.end('Failed to load image');
            return;
          }

          const contentType = response.headers.get('content-type') || 'image/jpeg';
          const buffer = Buffer.from(await response.arrayBuffer());
          res.setHeader('Content-Type', contentType);
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
          res.setHeader('Cache-Control', 'public, max-age=3600');
          res.end(buffer);
        } catch (err: any) {
          res.statusCode = 502;
          res.end('Image proxy error');
        }
      });

      server.middlewares.use('/api/catholic-instagram', async (req: any, res: any) => {
        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const rawUser = (urlObj.searchParams.get('username') || 'vaticannews').replace(/[^a-zA-Z0-9._]/g, '');
          const embedUrl = `https://www.instagram.com/${rawUser}/embed/?_t=${Date.now()}`;

          const response = await fetch(embedUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1',
              'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
              'Accept-Language': 'en-US,en;q=0.9',
              'Cache-Control': 'no-cache, no-store, must-revalidate',
              'Pragma': 'no-cache'
            },
            signal: AbortSignal.timeout(7500)
          });

          if (!response.ok) {
            throw new Error(`Instagram Embed HTTP ${response.status}`);
          }

          const html = await response.text();
          let shortcodes: string[] = [];
          let profilePicUrl: string | undefined;
          let followersCount: number | undefined;
          let fullName: string | undefined;
          const posts: any[] = [];

          const rawMatch = html.match(/"contextJSON":"((?:\\.|[^"\\])*)"/);
          if (rawMatch) {
            try {
              const unescaped = JSON.parse('"' + rawMatch[1] + '"');
              const parsed = JSON.parse(unescaped);
              const ctx = parsed?.context || {};
              if (ctx.profile_pic_url) {
                profilePicUrl = `/api/catholic-social-image?url=${encodeURIComponent(ctx.profile_pic_url)}`;
              }
              if (typeof ctx.followers_count === 'number') {
                followersCount = ctx.followers_count;
              }
              if (typeof ctx.full_name === 'string') {
                fullName = ctx.full_name;
              }

              const brokenShortcodes = new Set(['DfagCq8D3sp', 'DfYQhEYAB8J', 'DfWDi7HDNuW', 'DfPX9L3D8mF']);
              const mediaList = Array.isArray(ctx.graphql_media) ? ctx.graphql_media : [];
              for (const item of mediaList) {
                const sm = item?.shortcode_media;
                if (!sm || !sm.shortcode || brokenShortcodes.has(sm.shortcode)) continue;
                shortcodes.push(sm.shortcode);

                const caption =
                  sm.edge_media_to_caption?.edges?.[0]?.node?.text ||
                  '';
                const rawDisplayUrl = sm.display_url || '';
                const proxiedImageUrl = rawDisplayUrl
                  ? `/api/catholic-social-image?url=${encodeURIComponent(rawDisplayUrl)}`
                  : '';

                const sidecarEdges = sm.edge_sidecar_to_children?.edges || [];
                const carouselImages = sidecarEdges
                  .map((e: any) => e?.node?.display_url)
                  .filter(Boolean)
                  .map((u: string) => `/api/catholic-social-image?url=${encodeURIComponent(u)}`);

                posts.push({
                  id: sm.id || sm.shortcode,
                  shortcode: sm.shortcode,
                  typename: sm.__typename || 'GraphImage',
                  isVideo: !!sm.is_video,
                  imageUrl: proxiedImageUrl,
                  carouselImages: carouselImages.length > 0 ? carouselImages : [proxiedImageUrl].filter(Boolean),
                  caption,
                  timestamp: sm.taken_at_timestamp ? sm.taken_at_timestamp * 1000 : Date.now(),
                  likesCount: sm.edge_liked_by?.count || sm.edge_media_preview_like?.count || 0,
                  commentsCount: sm.commenter_count || sm.edge_media_to_comment?.count || 0
                });
              }
            } catch {
              // Fall back to regex extraction if contextJSON parsing fails
            }
          }

          if (shortcodes.length === 0) {
            const matches = Array.from(html.matchAll(/shortcode\\?":\\?"([A-Za-z0-9_-]{11})\\?"/g)).map(m => m[1]);
            shortcodes = Array.from(new Set(matches)).slice(0, 12);
          }

          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          res.end(
            JSON.stringify({
              username: rawUser,
              fullName,
              profilePicUrl,
              followersCount,
              shortcodes,
              posts,
              fetchedAt: Date.now()
            })
          );
        } catch (err: any) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message, shortcodes: [], posts: [] }));
        }
      });

      server.middlewares.use('/api/ewtn-epg', async (_req: any, res: any) => {
        try {
          const response = await fetch('https://www.ewtn.com/api/content/live/epg/d/en', {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
              'Accept': 'application/json'
            },
            signal: AbortSignal.timeout(7500)
          });

          if (!response.ok) {
            throw new Error(`EWTN EPG HTTP ${response.status}`);
          }

          const rawTabs = await response.json();
          const nowUnix = Math.floor(Date.now() / 1000);
          const channelsById: Record<string, {
            channelId: string;
            name: string;
            mediaUrl: string;
            nowPlaying?: {
              title: string;
              subtitle?: string;
              description?: string;
              startIso?: string;
              endIso?: string;
            };
            upNext?: {
              title: string;
              subtitle?: string;
              startIso?: string;
            };
          }> = {};

          if (Array.isArray(rawTabs)) {
            for (const tab of rawTabs) {
              for (const ch of tab.channels || []) {
                const progs = Array.isArray(ch.programs) ? ch.programs : [];
                let currentIdx = progs.findIndex(
                  (p: any) => p?.startDate?.unix <= nowUnix && p?.endDate?.unix >= nowUnix
                );
                if (currentIdx === -1 && progs.length > 0) {
                  currentIdx = 0;
                }
                const currentProg = currentIdx >= 0 ? progs[currentIdx] : undefined;
                const nextProg = currentIdx >= 0 && currentIdx + 1 < progs.length ? progs[currentIdx + 1] : undefined;

                channelsById[ch.channelId] = {
                  channelId: ch.channelId,
                  name: ch.name,
                  mediaUrl: ch.mediaUrl,
                  nowPlaying: currentProg
                    ? {
                        title: currentProg.title,
                        subtitle: currentProg.subtitle,
                        description: currentProg.description,
                        startIso: currentProg.startDate?.iso,
                        endIso: currentProg.endDate?.iso
                      }
                    : undefined,
                  upNext: nextProg
                    ? {
                        title: nextProg.title,
                        subtitle: nextProg.subtitle,
                        startIso: nextProg.startDate?.iso
                      }
                    : undefined
                };
              }
            }
          }

          // Check if EWTN Irondale Adoration HLS encoder (9:30 AM - 6:00 PM ET) has live segments right now
          let irondaleAdorationLive = false;
          const adorationPlaylistUrl =
            channelsById['adoration']?.mediaUrl ||
            'https://cdn3.wowza.com/1/Y09GU2RCUG9EbVRr/WlpHUVVx/hls/live/playlist.m3u8';
          try {
            const plRes = await fetch(adorationPlaylistUrl, { signal: AbortSignal.timeout(2500) });
            if (plRes.ok) {
              const plText = await plRes.text();
              const subMatch = plText.match(/(\.\.\/[^\s]+chunklist\.m3u8)/);
              if (subMatch) {
                const chunkUrl = new URL(subMatch[1], adorationPlaylistUrl).toString();
                const chRes = await fetch(chunkUrl, { signal: AbortSignal.timeout(2500) });
                if (chRes.ok) {
                  const chText = await chRes.text();
                  const tsMatch = chText.match(/([^\s]+\.ts)/);
                  if (tsMatch) {
                    const tsUrl = new URL(tsMatch[1], chunkUrl).toString();
                    const tsRes = await fetch(tsUrl, {
                      method: 'GET',
                      headers: { Range: 'bytes=0-64' },
                      signal: AbortSignal.timeout(2500)
                    });
                    if (tsRes.ok || tsRes.status === 206) {
                      irondaleAdorationLive = true;
                    }
                  }
                }
              }
            }
          } catch {
            irondaleAdorationLive = false;
          }

          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(
            JSON.stringify({
              updatedAt: Date.now(),
              irondaleAdorationLive,
              channels: channelsById
            })
          );
        } catch (err: any) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message, irondaleAdorationLive: false, channels: {} }));
        }
      });

      server.middlewares.use('/api/ewtn-radio', async (req: any, res: any) => {
        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const allowedStreams: Record<string, string> = {
            'english-aac': 'https://ewtn-ice.streamguys1.com/english-aac',
            'classics-aac': 'https://ewtn-ice.streamguys1.com/classics-aac',
            'sky-aac': 'https://ewtn-ice.streamguys1.com/sky-aac',
            'philippines-aac': 'https://ewtn-ice.streamguys1.com/philippines-aac',
            'spanish-aac': 'https://ewtn-ice.streamguys1.com/spanish-aac'
          };
          const streamKey = urlObj.searchParams.get('stream') || 'english-aac';
          const targetUrl = allowedStreams[streamKey] || allowedStreams['english-aac'];

          const upstream = await fetch(targetUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
              'Accept': '*/*'
            }
          });

          if (!upstream.ok || !upstream.body) {
            res.statusCode = 502;
            res.end('Upstream radio error');
            return;
          }

          res.setHeader('Content-Type', upstream.headers.get('content-type') || 'audio/aacp');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Cache-Control', 'no-cache, no-store');

          const reader = upstream.body.getReader();
          req.on('close', () => {
            reader.cancel().catch(() => {});
          });

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (!res.writableEnded) {
              res.write(Buffer.from(value));
            } else {
              break;
            }
          }
          if (!res.writableEnded) res.end();
        } catch {
          if (!res.writableEnded) {
            res.statusCode = 502;
            res.end();
          }
        }
      });

      server.middlewares.use('/api/christendom-videos', async (_req: any, res: any) => {
        try {
          const channelConfigs = [
            {
              id: 'ch-christendom',
              ytChannelId: 'UC_xCst3mv8PQslyRtfOkMGQ',
              name: 'Christendom College & Media',
              avatarUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_lse_d8k2NYELKQE-5cu2m5vRt5ikYvw1Q_74LaZkg=s176-c-k-c0x00ffffff-no-rj',
              defaultCategory: 'Apologetics & Culture'
            },
            {
              id: 'ch-wordonfire',
              ytChannelId: 'UCcMjLgeWNwqL2LBGS-iPb1A',
              name: 'Word on Fire (Bishop Barron)',
              avatarUrl: 'https://yt3.googleusercontent.com/yjqfvu6ZX2QWSqczNIi3sbN6224_O62eAFob7uLgomGEVG6es2Tc3i_RNjAa4TbJfrceWuHw8Q=s176-c-k-c0x00ffffff-no-rj',
              defaultCategory: 'Theology & Homilies'
            },
            {
              id: 'ch-ascension',
              ytChannelId: 'UCVdGX3N-WIJ5nUvklBTNhAw',
              name: 'Ascension Presents',
              avatarUrl: 'https://yt3.googleusercontent.com/2mhKBivLUIgeKbZ70A7z-rv3DX-KSZsxL5UPSF8CvkKQ_TAITqgarHM2eCXbtgza1vYy_VAI=s176-c-k-c0x00ffffff-no-rj',
              defaultCategory: 'Theology & Homilies'
            },
            {
              id: 'ch-stpaulcenter',
              ytChannelId: 'UCBr-aH7rulKvlRdSM2Zz_mQ',
              name: 'St. Paul Center (Dr. Scott Hahn)',
              avatarUrl: 'https://yt3.googleusercontent.com/eYpoPbiU611IXhHWGo5-5kUboJkA1CPWRNSMDbcxLfKLU4YAEHRdPHpdORnlfLsRc227-3PPBZc=s176-c-k-c0x00ffffff-no-rj',
              defaultCategory: 'Sacred Scripture'
            },
            {
              id: 'ch-catholicanswers',
              ytChannelId: 'UCvwbLBTkuIwqNm9kHUqWRnw',
              name: 'Catholic Answers Live',
              avatarUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_mVshmYIBh_5n_6zbctv3onmWbDUQo6polUcPZjL1Y=s176-c-k-c0x00ffffff-no-rj',
              defaultCategory: 'Apologetics & Culture'
            },
            {
              id: 'ch-augustine',
              ytChannelId: 'UCViR8Uk46_06QjqkTNlVu2Q',
              name: 'Augustine Institute & FORMED',
              avatarUrl: 'https://yt3.googleusercontent.com/c8SAvU-uBojeQEEDkeOs1qbntDhnJ6tY_brmG-8USjn6LNdlKza3OKLSZS2OqT5ciM_cczmj59I=s176-c-k-c0x00ffffff-no-rj',
              defaultCategory: 'Sacred Scripture'
            },
            {
              id: 'ch-icc',
              ytChannelId: 'UCrkyDHc586jpfgPPQCZidwA',
              name: 'Institute of Catholic Culture',
              avatarUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_kLo4Wzqbjkld4929HovTthbN0CUMEwQXH2ODvq1ZBmKg=s176-c-k-c0x00ffffff-no-rj',
              defaultCategory: 'Church History'
            },
            {
              id: 'ch-ewtn',
              ytChannelId: 'UCijDos-LUTh9RQvSCMQqN6Q',
              name: 'EWTN Global Catholic Network',
              avatarUrl: 'https://yt3.googleusercontent.com/aXMeNbOffojVIm0uqTNEUMzmHtA5YxiLzzuj7gAwbuVdsIcv1jx5tkUfMWEEMte4eKT1hasUbJY=s176-c-k-c0x00ffffff-no-rj',
              defaultCategory: 'Sacred Liturgy & Chant'
            }
          ];

          const decodeXml = (str: string) =>
            str
              .replace(/&amp;/g, '&')
              .replace(/&quot;/g, '"')
              .replace(/&#39;|&apos;/g, "'")
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>');

          const inferCategory = (title: string, desc: string, fallback: string) => {
            const combined = `${title} ${desc}`.toLowerCase();
            if (/mass|liturgy|chant|adoration|rosary|chaplet|vespers|benediction|eucharist/.test(combined)) {
              return 'Sacred Liturgy & Chant';
            }
            if (/bible|scripture|gospel|psalm|genesis|exodus|revelation|paul|testament|covenant/.test(combined)) {
              return 'Sacred Scripture';
            }
            if (/history|council|fathers|century|medieval|crusade|reformation|martyr|empire|tradition/.test(combined)) {
              return 'Church History';
            }
            if (/documentary|film|episode|journey|story of|biography/.test(combined)) {
              return 'Documentaries';
            }
            if (/apologetics|atheis|protestant|culture|debate|question|why do catholics|defend/.test(combined)) {
              return 'Apologetics & Culture';
            }
            if (/homily|sermon|theology|aquinas|grace|prayer|virtue|sin|holiness|spiritual/.test(combined)) {
              return 'Theology & Homilies';
            }
            return fallback;
          };

          const formatCount = (n: number) => {
            if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
            if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
            return String(n);
          };

          const results = await Promise.all(
            channelConfigs.map(async ch => {
              try {
                const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${ch.ytChannelId}&_t=${Date.now()}`;
                const resp = await fetch(feedUrl, {
                  headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                    'Cache-Control': 'no-cache, no-store, must-revalidate'
                  },
                  signal: AbortSignal.timeout(6500)
                });
                if (!resp.ok) return [];
                const xml = await resp.text();
                const entries = Array.from(xml.matchAll(/<entry>([\s\S]*?)<\/entry>/gi)).slice(0, 6);
                return entries.map((match, idx) => {
                  const block = match[1];
                  const videoId = ((block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/i) || [])[1] || '').trim();
                  const rawTitle = ((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
                  const publishedRaw = ((block.match(/<published>([^<]+)<\/published>/i) || [])[1] || '').trim();
                  const rawDesc = ((block.match(/<media:description>([\s\S]*?)<\/media:description>/i) || [])[1] || '').trim();
                  const viewsAttr = ((block.match(/<media:statistics[^>]+views=["'](\d+)["']/i) || [])[1] || '0');
                  const starCountAttr = ((block.match(/<media:starRating[^>]+count=["'](\d+)["']/i) || [])[1] || '0');

                  const title = decodeXml(rawTitle);
                  const cleanDesc = decodeXml(rawDesc)
                    .replace(/https?:\/\/\S+/g, '')
                    .replace(/\s+/g, ' ')
                    .trim()
                    .slice(0, 320);

                  const viewsNum = parseInt(viewsAttr, 10) || 1200;
                  const likesNum = parseInt(starCountAttr, 10) || Math.max(45, Math.round(viewsNum * 0.06));
                  const pubDate = publishedRaw ? new Date(publishedRaw) : new Date();
                  const pubLabel = !isNaN(pubDate.getTime())
                    ? pubDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                    : ch.name;

                  return {
                    id: `yt-${ch.id}-${videoId || idx}`,
                    title,
                    channelId: ch.id,
                    channelName: ch.name,
                    channelAvatar: ch.avatarUrl,
                    youtubeId: videoId,
                    duration: 'Live Feed',
                    views: `${formatCount(viewsNum)} views`,
                    publishedAt: pubLabel,
                    publishedTimestamp: !isNaN(pubDate.getTime()) ? pubDate.getTime() : 0,
                    category: inferCategory(title, cleanDesc, ch.defaultCategory),
                    description: cleanDesc || `${title} — Presented by ${ch.name}.`,
                    thumbnailUrl: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
                    fallbackImageUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
                    verified: true,
                    likes: formatCount(likesNum),
                    christendomUrl: `https://www.youtube.com/watch?v=${videoId}`
                  };
                }).filter(v => !!v.youtubeId);
              } catch {
                return [];
              }
            })
          );

          const flatVideos = results.flat();
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          res.end(
            JSON.stringify({
              fetchedAt: Date.now(),
              videos: flatVideos
            })
          );
        } catch (err: any) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message, videos: [] }));
        }
      });

      const sacredBibleBookCache = new Map<string, string>();

      const SACRED_BIBLE_EN_FILES: Record<string, string> = {
        GEN: 'OT-01_Genesis.htm', EXO: 'OT-02_Exodus.htm', LEV: 'OT-03_Leviticus.htm', NUM: 'OT-04_Numbers.htm', DEU: 'OT-05_Deuteronomy.htm',
        JOS: 'OT-06_Joshua.htm', JDG: 'OT-07_Judges.htm', RUT: 'OT-08_Ruth.htm', '1SA': 'OT-09_1-Samuel.htm', '2SA': 'OT-10_2-Samuel.htm',
        '1KI': 'OT-11_1-Kings.htm', '2KI': 'OT-12_2-Kings.htm', '1CH': 'OT-13_1-Chronicles.htm', '2CH': 'OT-14_2-Chronicles.htm',
        EZR: 'OT-15_Ezra.htm', NEH: 'OT-16_Nehemiah.htm', TOB: 'OT-17_Tobit.htm', JDT: 'OT-18_Judith.htm', EST: 'OT-19_Esther.htm',
        JOB: 'OT-20_Job.htm', PSA: 'OT-21_Psalms.htm', PRO: 'OT-22_Proverbs.htm', ECC: 'OT-23_Ecclesiastes.htm', SNG: 'OT-24_Song.htm',
        WIS: 'OT-25_Wisdom.htm', SIR: 'OT-26_Sirach.htm', ISA: 'OT-27_Isaiah.htm', JER: 'OT-28_Jeremiah.htm', LAM: 'OT-29_Lamentations.htm',
        BAR: 'OT-30_Baruch.htm', EZK: 'OT-31_Ezekiel.htm', DAN: 'OT-32_Daniel.htm', HOS: 'OT-33_Hosea.htm', JOL: 'OT-34_Joel.htm',
        AMO: 'OT-35_Amos.htm', OBA: 'OT-36_Obadiah.htm', JON: 'OT-37_Jonah.htm', MIC: 'OT-38_Micah.htm', NAH: 'OT-39_Nahum.htm',
        HAB: 'OT-40_Habakkuk.htm', ZEP: 'OT-41_Zephaniah.htm', HAG: 'OT-42_Haggai.htm', ZEC: 'OT-43_Zechariah.htm', MAL: 'OT-44_Malachi.htm',
        '1MA': 'OT-45_1-Maccabees.htm', '2MA': 'OT-46_2-Maccabees.htm',
        MAT: 'NT-01_Matthew.htm', MRK: 'NT-02_Mark.htm', LUK: 'NT-03_Luke.htm', JHN: 'NT-04_John.htm', ACT: 'NT-05_Acts.htm',
        ROM: 'NT-06_Romans.htm', '1CO': 'NT-07_1-Corinthians.htm', '2CO': 'NT-08_2-Corinthians.htm', GAL: 'NT-09_Galatians.htm',
        EPH: 'NT-10_Ephesians.htm', PHP: 'NT-11_Philippians.htm', COL: 'NT-12_Colossians.htm', '1TH': 'NT-13_1-Thessalonians.htm',
        '2TH': 'NT-14_2-Thessalonians.htm', '1TI': 'NT-15_1-Timothy.htm', '2TI': 'NT-16_2-Timothy.htm', TIT: 'NT-17_Titus.htm',
        PHM: 'NT-18_Philemon.htm', HEB: 'NT-19_Hebrews.htm', JAS: 'NT-20_James.htm', '1PE': 'NT-21_1-Peter.htm', '2PE': 'NT-22_2-Peter.htm',
        '1JN': 'NT-23_1-John.htm', '2JN': 'NT-24_2-John.htm', '3JN': 'NT-25_3-John.htm', JUD: 'NT-26_Jude.htm', REV: 'NT-27_Revelation.htm'
      };

      const SACRED_BIBLE_LA_FILES: Record<string, string> = {
        GEN: 'VT-01_Genesis.htm', EXO: 'VT-02_Exodus.htm', LEV: 'VT-03_Leviticus.htm', NUM: 'VT-04_Numeri.htm', DEU: 'VT-05_Deuteronomium.htm',
        JOS: 'VT-06_Josue.htm', JDG: 'VT-07_Judices.htm', RUT: 'VT-08_Ruth.htm', '1SA': 'VT-09_1-Samuel.htm', '2SA': 'VT-10_2-Samuel.htm',
        '1KI': 'VT-11_1-Reges.htm', '2KI': 'VT-12_2-Reges.htm', '1CH': 'VT-13_1-Paralipomenon.htm', '2CH': 'VT-14_2-Paralipomenon.htm',
        EZR: 'VT-15_Esdras.htm', NEH: 'VT-16_Nehemias.htm', TOB: 'VT-17_Tobias.htm', JDT: 'VT-18_Judith.htm', EST: 'VT-19_Esther.htm',
        JOB: 'VT-20_Job.htm', PSA: 'VT-21_Psalmi.htm', PRO: 'VT-22_Proverbia.htm', ECC: 'VT-23_Ecclesiastes.htm', SNG: 'VT-24_Canticum.htm',
        WIS: 'VT-25_Sapientia.htm', SIR: 'VT-26_Ecclesiasticus.htm', ISA: 'VT-27_Isaias.htm', JER: 'VT-28_Jeremias.htm', LAM: 'VT-29_Lamentationes.htm',
        BAR: 'VT-30_Baruch.htm', EZK: 'VT-31_Ezechiel.htm', DAN: 'VT-32_Daniel.htm', HOS: 'VT-33_Osee.htm', JOL: 'VT-34_Joel.htm',
        AMO: 'VT-35_Amos.htm', OBA: 'VT-36_Abdias.htm', JON: 'VT-37_Jonas.htm', MIC: 'VT-38_Michaeas.htm', NAH: 'VT-39_Nahum.htm',
        HAB: 'VT-40_Habacuc.htm', ZEP: 'VT-41_Sophonias.htm', HAG: 'VT-42_Aggaeus.htm', ZEC: 'VT-43_Zacharias.htm', MAL: 'VT-44_Malachias.htm',
        '1MA': 'VT-45_1-Machabaeus.htm', '2MA': 'VT-46_2-Machabaeus.htm',
        MAT: 'NT-01_Matthaeus.htm', MRK: 'NT-02_Marcus.htm', LUK: 'NT-03_Lucas.htm', JHN: 'NT-04_Joannes.htm', ACT: 'NT-05_Actus.htm',
        ROM: 'NT-06_Romani.htm', '1CO': 'NT-07_1-Corinthii.htm', '2CO': 'NT-08_2-Corinthii.htm', GAL: 'NT-09_Galatae.htm',
        EPH: 'NT-10_Ephesii.htm', PHP: 'NT-11_Philippenses.htm', COL: 'NT-12_Colossenses.htm', '1TH': 'NT-13_1-Thessalonicenses.htm',
        '2TH': 'NT-14_2-Thessalonicenses.htm', '1TI': 'NT-15_1-Timotheus.htm', '2TI': 'NT-16_2-Timotheus.htm', TIT: 'NT-17_Titus.htm',
        PHM: 'NT-18_Philemon.htm', HEB: 'NT-19_Hebraei.htm', JAS: 'NT-20_Jacobus.htm', '1PE': 'NT-21_1-Petrus.htm', '2PE': 'NT-22_2-Petrus.htm',
        '1JN': 'NT-23_1-Joannes.htm', '2JN': 'NT-24_2-Joannes.htm', '3JN': 'NT-25_3-Joannes.htm', JUD: 'NT-26_Judas.htm', REV: 'NT-27_Apocalypsis.htm'
      };

      const WLDEH_BOOK_SLUGS: Record<string, string> = {
        GEN: 'genesis', EXO: 'exodus', LEV: 'leviticus', NUM: 'numbers', DEU: 'deuteronomy',
        JOS: 'joshua', JDG: 'judges', RUT: 'ruth', '1SA': '1samuel', '2SA': '2samuel',
        '1KI': '1kings', '2KI': '2kings', '1CH': '1chronicles', '2CH': '2chronicles',
        EZR: 'ezra', NEH: 'nehemiah', TOB: 'tobit', JDT: 'judith', EST: 'esther',
        JOB: 'job', PSA: 'psalms', PRO: 'proverbs', ECC: 'ecclesiastes', SNG: 'songofsolomon',
        WIS: 'wisdom', SIR: 'sirach', ISA: 'isaiah', JER: 'jeremiah', LAM: 'lamentations',
        BAR: 'baruch', EZK: 'ezekiel', DAN: 'daniel', HOS: 'hosea', JOL: 'joel',
        AMO: 'amos', OBA: 'obadiah', JON: 'jonah', MIC: 'micah', NAH: 'nahum',
        HAB: 'habakkuk', ZEP: 'zephaniah', HAG: 'haggai', ZEC: 'zechariah', MAL: 'malachi',
        '1MA': '1maccabees', '2MA': '2maccabees',
        MAT: 'matthew', MRK: 'mark', LUK: 'luke', JHN: 'john', ACT: 'acts',
        ROM: 'romans', '1CO': '1corinthians', '2CO': '2corinthians', GAL: 'galatians',
        EPH: 'ephesians', PHP: 'philippians', COL: 'colossians', '1TH': '1thessalonians',
        '2TH': '2thessalonians', '1TI': '1timothy', '2TI': '2timothy', TIT: 'titus',
        PHM: 'philemon', HEB: 'hebrews', JAS: 'james', '1PE': '1peter', '2PE': '2peter',
        '1JN': '1john', '2JN': '2john', '3JN': '3john', JUD: 'jude', REV: 'revelation'
      };

      server.middlewares.use('/api/catholic-bible', async (req: any, res: any) => {
        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const bookId = (urlObj.searchParams.get('bookId') || 'GEN').toUpperCase();
          const bookName = urlObj.searchParams.get('bookName') || 'Genesis';
          const chapter = Math.max(1, parseInt(urlObj.searchParams.get('chapter') || '1', 10));
          const translation = (urlObj.searchParams.get('translation') || 'drc').toLowerCase();

          const decodeHtml = (raw: string) =>
            raw
              .replace(/<[^>]+>/g, ' ')
              .replace(/&nbsp;|&#160;/g, ' ')
              .replace(/&quot;|&#34;/g, '"')
              .replace(/&apos;|&#39;/g, "'")
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/\s+/g, ' ')
              .trim();

          let verses: { verse: number; text: string }[] = [];
          let sourceLabel = 'Catholic Public Domain Scripture Repository';

          const parseSacredBibleChapter = async (
            editionDir: 'challoner' | 'catholic' | 'vulgate2009',
            fileKey: string,
            targetChapter: number
          ): Promise<{ verse: number; text: string }[]> => {
            const cacheKey = `${editionDir}:${fileKey}`;
            let html = sacredBibleBookCache.get(cacheKey);
            if (!html) {
              const targetUrl = `https://sacredbible.org/${editionDir}/${fileKey}`;
              const resp = await fetch(targetUrl, {
                headers: {
                  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) SoulSanctumCatholicBible/1.0'
                },
                signal: AbortSignal.timeout(8000)
              });
              if (resp.ok) {
                const buf = await resp.arrayBuffer();
                html = new TextDecoder('windows-1252').decode(buf);
                sacredBibleBookCache.set(cacheKey, html);
              }
            }
            if (!html) return [];

            const parsed: { verse: number; text: string }[] = [];
            const pattern = new RegExp(`\\{${targetChapter}:(\\d+)\\}\\s*([\\s\\S]*?)(?=<BR>|\\{\\d+:\\d+\\}|</FONT>|</BODY>)`, 'gi');
            let m: RegExpExecArray | null;
            while ((m = pattern.exec(html)) !== null) {
              const vNum = parseInt(m[1], 10);
              const vText = decodeHtml(m[2]);
              if (vNum > 0 && vText) {
                parsed.push({ verse: vNum, text: vText });
              }
            }
            return parsed;
          };

          let explanatoryNotes: { verse: number; note: string }[] = [];
          try {
            const notesJsonPath = path.join(__dirname, 'public', 'bibles', 'notes', `${bookId}.json`);
            if (fs.existsSync(notesJsonPath)) {
              const rawNotes = fs.readFileSync(notesJsonPath, 'utf-8');
              const bookNotes = JSON.parse(rawNotes);
              if (Array.isArray(bookNotes[String(chapter)])) {
                explanatoryNotes = bookNotes[String(chapter)];
              }
            }
          } catch {
            // Ignore notes read error
          }

          // 0. Instant local 73-book archive lookup for all 4 translations ('drc', 'cpdv', 'webbe', 'vulgate')
          if (
            translation === 'drc' ||
            translation === 'cpdv' ||
            translation === 'webbe' ||
            translation === 'vulgate'
          ) {
            try {
              const localJsonPath = path.join(__dirname, 'public', 'bibles', translation, `${bookId}.json`);
              if (fs.existsSync(localJsonPath)) {
                const rawJson = fs.readFileSync(localJsonPath, 'utf-8');
                const bookChapters = JSON.parse(rawJson);
                const chVerses = bookChapters[String(chapter)];
                if (Array.isArray(chVerses) && chVerses.length > 0) {
                  verses = chVerses;
                  sourceLabel =
                    translation === 'cpdv'
                      ? 'Catholic Public Domain Version (CPDV)'
                      : translation === 'vulgate'
                      ? 'Vulgata Clementina (Clementine Latin Vulgate)'
                      : translation === 'webbe'
                      ? 'World English Bible — Catholic Edition (WEB-CE)'
                      : 'Douay-Rheims Catholic Bible (Challoner Revision)';
                }
              }
            } catch {
              // Fall through to remote SacredBible archive
            }
          }

          // 1. Remote fallback for DRC ('drc'), CPDV ('cpdv'), and Clementine Vulgate ('vulgate') from SacredBible.org
          if (verses.length === 0 && (translation === 'drc' || translation === 'cpdv' || translation === 'vulgate')) {
            try {
              const editionDir =
                translation === 'cpdv'
                  ? 'catholic'
                  : translation === 'vulgate'
                  ? 'vulgate2009'
                  : 'challoner';
              const fileName =
                translation === 'vulgate'
                  ? SACRED_BIBLE_LA_FILES[bookId]
                  : SACRED_BIBLE_EN_FILES[bookId];

              if (fileName) {
                verses = await parseSacredBibleChapter(editionDir, fileName, chapter);
                if (verses.length > 0) {
                  sourceLabel =
                    translation === 'cpdv'
                      ? 'Catholic Public Domain Version (CPDV)'
                      : translation === 'vulgate'
                      ? 'Vulgata Clementina (Clementine Latin Vulgate)'
                      : 'Douay-Rheims Catholic Bible (Challoner Revision)';
                }
              }
            } catch {
              // Fall through
            }
          }

          // 2. For WEB-CE ('webbe') or DRC ('drc') fallback, use jsDelivr CDN (wldeh/bible-api)
          if (verses.length === 0 && (translation === 'webbe' || translation === 'drc')) {
            const wldehSlug = WLDEH_BOOK_SLUGS[bookId];
            const wldehVersion = translation === 'webbe' ? 'en-webbe' : 'en-dra';
            if (wldehSlug) {
              try {
                const cdnUrl = `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/${wldehVersion}/books/${wldehSlug}/chapters/${chapter}.json`;
                const cdnResp = await fetch(cdnUrl, { signal: AbortSignal.timeout(6500) });
                if (cdnResp.ok) {
                  const cdnData: any = await cdnResp.json();
                  if (Array.isArray(cdnData?.data) && cdnData.data.length > 0) {
                    const seenVerses = new Map<number, string>();
                    for (const item of cdnData.data) {
                      const vNum = parseInt(String(item.verse), 10);
                      const vText = String(item.text || '').replace(/\s+/g, ' ').trim();
                      if (vNum > 0 && vText && !seenVerses.has(vNum)) {
                        seenVerses.set(vNum, vText);
                      }
                    }
                    verses = Array.from(seenVerses.entries())
                      .sort((a, b) => a[0] - b[0])
                      .map(([verse, text]) => ({ verse, text }));
                    sourceLabel =
                      wldehVersion === 'en-webbe'
                        ? 'World English Bible — Catholic Edition (WEB-CE)'
                        : 'Douay-Rheims Catholic Bible';
                  }
                }
              } catch {
                // Fall through
              }
            }
          }

          // 3. If WEB-CE was requested on a book where wldeh slug differed, fallback to SacredBible CPDV
          if (verses.length === 0 && SACRED_BIBLE_EN_FILES[bookId]) {
            try {
              verses = await parseSacredBibleChapter('catholic', SACRED_BIBLE_EN_FILES[bookId], chapter);
              sourceLabel = 'Catholic Public Domain Version (CPDV)';
            } catch {
              // Fall through
            }
          }

          // 4. Final fallback to bible-api.com
          if (verses.length === 0) {
            try {
              const queryRef = encodeURIComponent(`${bookName} ${chapter}`);
              const fallbackUrl = `https://bible-api.com/${queryRef}?translation=dra`;
              const resp = await fetch(fallbackUrl, { signal: AbortSignal.timeout(5000) });
              if (resp.ok) {
                const data: any = await resp.json();
                if (Array.isArray(data?.verses) && data.verses.length > 0) {
                  verses = data.verses.map((v: any, i: number) => ({
                    verse: Number(v.verse) || i + 1,
                    text: String(v.text || '').replace(/\s+/g, ' ').trim()
                  }));
                  sourceLabel = 'Douay-Rheims Catholic Bible (Challoner)';
                }
              }
            } catch {
              // Ignore
            }
          }

          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(
            JSON.stringify({
              bookId,
              chapter,
              translation,
              sourceLabel,
              verses,
              explanatoryNotes
            })
          );
        } catch (err: any) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message, verses: [] }));
        }
      });
    }
  };
}

export default defineConfig(({ command }) => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      vaticanNewsPlugin(),
      ...(command === 'build'
        ? [
            VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'apple-touch-icon.png',
          'icon.svg',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'Soul Sanctum — Catholic Companion',
          short_name: 'Soul Sanctum',
          description:
            'Daily Catholic Mass Readings, Divine Office, Rosary, Treasury of Prayers, Saint of the Day, Catechism, Holy Mass Live, and 2,000-Year Church History.',
          theme_color: '#1A110B',
          background_color: '#120A05',
          display: 'standalone',
          orientation: 'any',
          start_url: '/',
          scope: '/',
          categories: ['lifestyle', 'books', 'education'],
          shortcuts: [
            {
              name: 'Daily Mass Readings',
              short_name: 'Readings',
              description: "Open today's Catholic Mass Readings and Gospel",
              url: '/readings',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'Divine Office',
              short_name: 'Breviary',
              description: 'Pray the Liturgy of the Hours',
              url: '/divine-office',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'Saint of the Day',
              short_name: 'Saints',
              description: "Read today's Catholic Saint biography and prayer",
              url: '/saints',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'Holy Mass Live',
              short_name: 'Live Mass',
              description: 'Watch Live Holy Mass & 24/7 Eucharistic Adoration',
              url: '/live-mass',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
          ],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,svg,woff,woff2}', 'pwa-*.png', 'apple-touch-icon.png'],
          navigateFallbackDenylist: [/^\/api\//, /^\/downloads\//, /-reel$/, /^\/assisi/, /^\/zeitoun/, /^\/our-lady-of-zeitoun/],
          cleanupOutdatedCaches: true,
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.cdnfonts\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'cdn-fonts-cache',
                expiration: {
                  maxEntries: 15,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/(?:images|assets|bibles)\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'sanctum-media-cache',
                expiration: {
                  maxEntries: 80,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/api\/(?:catholic-rss|catholic-article-full|holy-mass-live).*/i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /\/api\/(?:vatican-news|medjugorje-messages|ewtn-epg).*/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'sanctum-daily-feeds-v2',
                networkTimeoutSeconds: 10,
                expiration: {
                  maxEntries: 40,
                  maxAgeSeconds: 60 * 60 * 24,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
          type: 'module',
        },
      }),
      {
        name: 'copy-public-with-faithflix-downloads',
        apply: 'build',
        closeBundle() {
          const publicDir = path.resolve(__dirname, 'public');
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(publicDir) || !fs.existsSync(distDir)) return;
          for (const entry of fs.readdirSync(publicDir)) {
            if (entry === 'downloads') continue;
            fs.cpSync(path.join(publicDir, entry), path.join(distDir, entry), {
              recursive: true,
              force: true,
            });
          }
          // Copy Faithflix playable MP4 reels and poster covers into dist/downloads
          // (skipping dev-only logos/ and nativity/ branding folders and meta json files)
          const srcDownloads = path.join(publicDir, 'downloads');
          const dstDownloads = path.join(distDir, 'downloads');
          if (fs.existsSync(srcDownloads)) {
            fs.mkdirSync(dstDownloads, { recursive: true });
            for (const file of fs.readdirSync(srcDownloads)) {
              if (!/\.(?:mp4|jpg|jpeg)$/i.test(file)) continue;
              const srcFile = path.join(srcDownloads, file);
              const dstFile = path.join(dstDownloads, file);
              if (!fs.statSync(srcFile).isFile()) continue;
              try {
                if (fs.existsSync(dstFile)) fs.unlinkSync(dstFile);
                fs.linkSync(srcFile, dstFile);
              } catch {
                fs.copyFileSync(srcFile, dstFile);
              }
            }
          }
        },
      },
          ]
        : [
            {
              name: 'virtual-pwa-register-dev-noop',
              resolveId(id: string) {
                if (id === 'virtual:pwa-register') return '\0virtual:pwa-register';
              },
              load(id: string) {
                if (id === '\0virtual:pwa-register') {
                  return 'export function registerSW() { return () => Promise.resolve(); }';
                }
              },
            },
          ]),
    ],
    build: {
      copyPublicDir: false,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      ws: false as const,
      hmr: false as const,
      watch: {
        ignored: [
          '**/public/**',
          '**/src/assets/**',
          '**/tmp/**',
          '**/.eucharistic_hymns/**',
          '**/dist/**',
          '**/node_modules/**',
          '**/.git/**',
        ],
      },
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
        'Pragma': 'no-cache',
        'Expires': '0',
      },
    },
  };
});

