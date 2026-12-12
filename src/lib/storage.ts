import { promises as fs } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), ".local-data");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readJsonStore<T>(filename: string, fallback: T): Promise<T> {
  try {
    const filePath = path.join(DATA_DIR, filename);
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeJsonStore<T>(filename: string, data: T): Promise<void> {
  try {
    await ensureDir();
    const filePath = path.join(DATA_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Graceful no-op on read-only serverless filesystems
  }
}

export async function incrementClickCount(slug: string): Promise<Record<string, number>> {
  const clicks = await readJsonStore<Record<string, number>>("clicks.json", {});
  clicks[slug] = (clicks[slug] ?? 0) + 1;
  await writeJsonStore("clicks.json", clicks);
  return clicks;
}

export interface StoredInquiry {
  ticketId: string;
  createdAt: string;
  contactName: string;
  organization: string;
  email: string;
  phone: string;
  campaignType: string;
  deliverables: string[];
  budgetRange: string;
  timeline: string;
  brief: string;
}

export async function saveInquiry(inquiry: StoredInquiry): Promise<void> {
  const list = await readJsonStore<StoredInquiry[]>("inquiries.json", []);
  list.unshift(inquiry);
  await writeJsonStore("inquiries.json", list.slice(0, 100));
}
