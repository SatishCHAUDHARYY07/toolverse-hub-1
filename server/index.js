import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PDFDocument } from 'pdf-lib';
import { TOOLS_CATALOG, TOOL_CATEGORIES, getToolBySlug } from '../shared/catalog.js';
import { ARTICLES_DATA, getArticleBySlug } from '../shared/articles.js';
import {
  getToolUsesMap,
  incrementToolUse,
  saveContactMessage,
  saveSubscriber,
} from './store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const app = express();
const INITIAL_PORT = Number(process.env.PORT) || 3000;

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);
app.use(cors());
app.use(compression());
app.use(express.json({ limit: '2mb' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024,
    files: 25,
  },
});

function parsePageRanges(rangeStr, totalPages) {
  const pages = new Set();
  const parts = String(rangeStr || '')
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-').map((s) => s.trim());
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);
      if (Number.isNaN(start) || Number.isNaN(end) || start < 1 || end < start) {
        return null;
      }
      for (let i = start; i <= Math.min(end, totalPages); i += 1) {
        pages.add(i - 1);
      }
    } else {
      const num = parseInt(part, 10);
      if (Number.isNaN(num) || num < 1) {
        return null;
      }
      if (num <= totalPages) {
        pages.add(num - 1);
      }
    }
  }
  const sorted = Array.from(pages).sort((a, b) => a - b);
  return sorted.length > 0 ? sorted : null;
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ToolVerse Full-Stack API',
    toolsCount: TOOLS_CATALOG.length,
    articlesCount: ARTICLES_DATA.length,
    timestamp: new Date().toISOString(),
  });
});

// Tools catalog + search + usage counts
app.get('/api/tools', (req, res) => {
  const { q = '', category = '' } = req.query;
  const usesMap = getToolUsesMap();
  const query = String(q).trim().toLowerCase();
  const cat = String(category).trim().toLowerCase();

  let items = TOOLS_CATALOG.map((tool) => ({
    ...tool,
    uses: usesMap[tool.slug] ?? tool.initialUses ?? 0,
  }));

  if (cat && cat !== 'all') {
    items = items.filter((t) => t.category === cat);
  }

  if (query) {
    items = items.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.shortDesc.toLowerCase().includes(query) ||
        t.categoryLabel.toLowerCase().includes(query) ||
        t.keywords.some((k) => k.toLowerCase().includes(query))
    );
  }

  res.json({
    categories: TOOL_CATEGORIES,
    tools: items,
    total: items.length,
  });
});

// Popular tools endpoint
app.get('/api/tools/popular', (req, res) => {
  const limit = Math.min(Math.max(parseInt(req.query.limit || '6', 10), 1), 15);
  const usesMap = getToolUsesMap();
  const sorted = TOOLS_CATALOG.map((tool) => ({
    ...tool,
    uses: usesMap[tool.slug] ?? tool.initialUses ?? 0,
  })).sort((a, b) => b.uses - a.uses);

  res.json({
    tools: sorted.slice(0, limit),
  });
});

// Track tool usage
app.post('/api/tools/:slug/track', (req, res) => {
  const { slug } = req.params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return res.status(404).json({ error: 'Tool not found' });
  }
  const uses = incrementToolUse(slug);
  return res.json({ slug, uses });
});

// Articles API
app.get('/api/articles', (req, res) => {
  const limit = req.query.limit ? parseInt(req.query.limit, 10) : ARTICLES_DATA.length;
  const category = String(req.query.category || '').trim().toLowerCase();
  let list = ARTICLES_DATA;
  if (category && category !== 'all') {
    list = list.filter((a) => a.category.toLowerCase() === category);
  }
  res.json({
    articles: list.slice(0, Math.max(1, limit)),
    total: list.length,
  });
});

app.get('/api/articles/:slug', (req, res) => {
  const article = getArticleBySlug(req.params.slug);
  if (!article) {
    return res.status(404).json({ error: 'Article not found' });
  }
  const related = (article.relatedTools || [])
    .map((s) => getToolBySlug(s))
    .filter(Boolean);
  return res.json({ article, relatedTools: related });
});

// Contact form API
app.post('/api/contact', (req, res) => {
  const { name = '', email = '', subject = '', message = '' } = req.body || {};
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanSubject = String(subject).trim() || 'General Inquiry';
  const cleanMessage = String(message).trim();

  if (cleanName.length < 2) {
    return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (cleanMessage.length < 10) {
    return res.status(400).json({ error: 'Please enter a message of at least 10 characters.' });
  }

  const saved = saveContactMessage({
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject,
    message: cleanMessage,
  });

  return res.status(201).json({
    success: true,
    ticketId: saved.ticketId,
    message: 'Thank you for contacting ToolVerse. Our team will respond within 24–48 business hours.',
  });
});

// Newsletter subscription API
app.post('/api/newsletter', (req, res) => {
  const email = String(req.body?.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  const result = saveSubscriber(email);
  return res.status(201).json({
    success: true,
    alreadySubscribed: result.alreadySubscribed,
    message: result.alreadySubscribed
      ? 'You are already subscribed to ToolVerse updates.'
      : 'Subscribed! You will receive new tool launches and productivity guides.',
  });
});

// Server-side PDF Merge endpoint
app.post('/api/pdf/merge', upload.array('files', 20), async (req, res) => {
  try {
    const files = req.files || [];
    if (files.length < 2) {
      return res.status(400).json({ error: 'Please upload at least 2 PDF files to merge.' });
    }
    const mergedPdf = await PDFDocument.create();
    for (const file of files) {
      const pdf = await PDFDocument.load(file.buffer, { ignoreEncryption: true });
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }
    const bytes = await mergedPdf.save();
    incrementToolUse('pdf-merge');
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="toolverse-merged.pdf"');
    return res.send(Buffer.from(bytes));
  } catch (err) {
    return res.status(400).json({
      error: 'Unable to merge one or more PDF files. Ensure they are valid, uncorrupted PDFs.',
      details: err.message,
    });
  }
});

// Server-side PDF Split (range extract) endpoint
app.post('/api/pdf/split', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload a PDF file.' });
    }
    const srcPdf = await PDFDocument.load(req.file.buffer, { ignoreEncryption: true });
    const totalPages = srcPdf.getPageCount();
    const indices = parsePageRanges(req.body?.ranges || `1-${totalPages}`, totalPages);

    if (!indices) {
      return res.status(400).json({
        error: `Invalid page range. Enter numbers or ranges between 1 and ${totalPages} (e.g., 1-3, 5).`,
      });
    }

    const outPdf = await PDFDocument.create();
    const copied = await outPdf.copyPages(srcPdf, indices);
    copied.forEach((p) => outPdf.addPage(p));
    const bytes = await outPdf.save();
    incrementToolUse('pdf-split');

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="toolverse-split.pdf"');
    return res.send(Buffer.from(bytes));
  } catch (err) {
    return res.status(400).json({
      error: 'Failed to split PDF. Ensure the uploaded file is a valid PDF.',
      details: err.message,
    });
  }
});

// Server-side JPG/PNG to PDF endpoint
app.post('/api/pdf/jpg-to-pdf', upload.array('files', 25), async (req, res) => {
  try {
    const files = req.files || [];
    if (files.length === 0) {
      return res.status(400).json({ error: 'Please upload at least one JPG or PNG image.' });
    }
    const pageSize = String(req.body?.pageSize || 'a4').toLowerCase();
    const margin = Math.max(0, Math.min(60, parseInt(req.body?.margin ?? '24', 10) || 0));

    const pdfDoc = await PDFDocument.create();
    const sizes = {
      a4: [595.28, 841.89],
      letter: [612, 792],
    };

    for (const file of files) {
      const mime = (file.mimetype || '').toLowerCase();
      const isPng = mime.includes('png') || file.originalname.toLowerCase().endsWith('.png');
      const img = isPng ? await pdfDoc.embedPng(file.buffer) : await pdfDoc.embedJpg(file.buffer);
      const dims = img.scale(1);

      let pageW = dims.width + margin * 2;
      let pageH = dims.height + margin * 2;
      if (sizes[pageSize]) {
        [pageW, pageH] = sizes[pageSize];
      }

      const page = pdfDoc.addPage([pageW, pageH]);
      const availW = Math.max(20, pageW - margin * 2);
      const availH = Math.max(20, pageH - margin * 2);
      const scale = Math.min(availW / dims.width, availH / dims.height, 1);
      const drawW = dims.width * scale;
      const drawH = dims.height * scale;
      const x = (pageW - drawW) / 2;
      const y = (pageH - drawH) / 2;

      page.drawImage(img, { x, y, width: drawW, height: drawH });
    }

    const bytes = await pdfDoc.save();
    incrementToolUse('jpg-to-pdf');
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="toolverse-images.pdf"');
    return res.send(Buffer.from(bytes));
  } catch (err) {
    return res.status(400).json({
      error: 'Unable to convert image(s) to PDF. Make sure files are valid JPG or PNG images.',
      details: err.message,
    });
  }
});

// Dynamic robots.txt pointing to active domain sitemap
app.get('/robots.txt', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

// Dynamic XML Sitemap for SEO & Google AdSense
app.get('/sitemap.xml', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const staticPaths = [
    '/',
    '/tools',
    '/articles',
    '/about',
    '/contact',
    '/privacy-policy',
    '/cookie-policy',
    '/disclaimer',
    '/terms-and-conditions',
  ];

  const urls = [
    ...staticPaths.map((p) => ({ loc: `${baseUrl}${p}`, priority: p === '/' ? '1.0' : '0.8' })),
    ...TOOLS_CATALOG.map((t) => ({ loc: `${baseUrl}/tools/${t.slug}`, priority: '0.9' })),
    ...ARTICLES_DATA.map((a) => ({ loc: `${baseUrl}/articles/${a.slug}`, priority: '0.7' })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.header('Content-Type', 'application/xml');
  res.send(xml);
});

// Route-aware SEO meta helper for production dist
function resolveSeoMeta(reqPath) {
  const clean = reqPath.replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return {
      title: 'ToolVerse — Free Online Calculators, PDF, Image & Text Tools',
      description:
        'Use 15 free online tools on ToolVerse: EMI, SIP, GST, Age, Percentage, Loan Calculators, PDF Merge/Split/Convert, Image Compressor/Resizer, and Text Utilities.',
    };
  }
  if (clean.startsWith('/tools/')) {
    const slug = clean.replace('/tools/', '');
    const tool = getToolBySlug(slug);
    if (tool) {
      return {
        title: `${tool.name} — Free Online ${tool.categoryLabel} | ToolVerse`,
        description: tool.shortDesc,
      };
    }
  }
  if (clean.startsWith('/articles/')) {
    const slug = clean.replace('/articles/', '');
    const article = getArticleBySlug(slug);
    if (article) {
      return {
        title: `${article.title} | ToolVerse Guides`,
        description: article.excerpt,
      };
    }
  }
  const routeMap = {
    '/tools': ['All 15 Free Online Tools | ToolVerse', 'Browse all calculator, PDF, image, and text tools on ToolVerse.'],
    '/articles': ['Latest Guides & Articles | ToolVerse', 'Read tutorials on personal finance, PDF workflows, web image optimization, and SEO writing.'],
    '/about': ['About Us | ToolVerse', 'Learn about ToolVerse, our mission to provide fast, accurate, privacy-first online utilities.'],
    '/contact': ['Contact Us | ToolVerse', 'Get in touch with the ToolVerse support and editorial team.'],
    '/privacy-policy': ['Privacy Policy | ToolVerse', 'Read ToolVerse Privacy Policy covering data handling, cookies, and Google AdSense disclosures.'],
    '/cookie-policy': ['Cookie Policy | ToolVerse', 'Understand how ToolVerse uses essential storage and Google AdSense cookies and manage your preferences.'],
    '/disclaimer': ['Disclaimer | ToolVerse', 'Important financial, informational, and tool accuracy disclaimers for ToolVerse.'],
    '/terms-and-conditions': ['Terms & Conditions | ToolVerse', 'Terms of service governing the use of ToolVerse online tools and content.'],
  };
  if (routeMap[clean]) {
    return { title: routeMap[clean][0], description: routeMap[clean][1] };
  }
  return {
    title: 'ToolVerse — Free Online Tools & Guides',
    description: 'Fast, accurate, privacy-focused online calculators, PDF tools, image optimizers, and text utilities.',
  };
}

function escapeHtmlAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Serve built frontend in production
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { index: false }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    const indexPath = path.join(DIST_DIR, 'index.html');
    if (!fs.existsSync(indexPath)) return res.status(404).send('Frontend build not found.');
    let html = fs.readFileSync(indexPath, 'utf-8');
    const meta = resolveSeoMeta(req.path);
    html = html
      .replace(/<title>.*?<\/title>/i, `<title>${escapeHtmlAttr(meta.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
      );
    return res.send(html);
  });
}

function startServer(port, attemptsLeft = 20) {
  const server = app.listen(port, () => {
    console.log(`ToolVerse server running at http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      const nextPort = port + 1;
      console.warn(`Port ${port} is already in use, trying port ${nextPort}...`);
      startServer(nextPort, attemptsLeft - 1);
    } else {
      console.error('Failed to start server:', err);
      process.exit(1);
    }
  });
}

startServer(INITIAL_PORT);
