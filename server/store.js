import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOOLS_CATALOG } from '../shared/catalog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

function buildInitialData() {
  const toolUses = {};
  for (const tool of TOOLS_CATALOG) {
    toolUses[tool.slug] = tool.initialUses || 100;
  }
  return {
    toolUses,
    contacts: [],
    subscribers: [],
  };
}

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial = buildInitialData();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!parsed.toolUses) parsed.toolUses = {};
    for (const tool of TOOLS_CATALOG) {
      if (typeof parsed.toolUses[tool.slug] !== 'number') {
        parsed.toolUses[tool.slug] = tool.initialUses || 100;
      }
    }
    if (!Array.isArray(parsed.contacts)) parsed.contacts = [];
    if (!Array.isArray(parsed.subscribers)) parsed.subscribers = [];
    return parsed;
  } catch {
    const fallback = buildInitialData();
    fs.writeFileSync(STORE_PATH, JSON.stringify(fallback, null, 2), 'utf-8');
    return fallback;
  }
}

function writeStore(data) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export function getToolUsesMap() {
  const data = ensureStore();
  return data.toolUses;
}

export function incrementToolUse(slug) {
  const data = ensureStore();
  if (typeof data.toolUses[slug] !== 'number') {
    data.toolUses[slug] = 0;
  }
  data.toolUses[slug] += 1;
  writeStore(data);
  return data.toolUses[slug];
}

export function saveContactMessage({ name, email, subject, message }) {
  const data = ensureStore();
  const ticketId = `TV-${Date.now().toString(36).toUpperCase()}`;
  const entry = {
    ticketId,
    name,
    email,
    subject,
    message,
    createdAt: new Date().toISOString(),
  };
  data.contacts.unshift(entry);
  if (data.contacts.length > 500) {
    data.contacts = data.contacts.slice(0, 500);
  }
  writeStore(data);
  return entry;
}

export function saveSubscriber(email) {
  const data = ensureStore();
  const normalized = email.trim().toLowerCase();
  const exists = data.subscribers.some((s) => s.email === normalized);
  if (!exists) {
    data.subscribers.push({
      email: normalized,
      subscribedAt: new Date().toISOString(),
    });
    writeStore(data);
  }
  return { alreadySubscribed: exists };
}
