import fs from "fs/promises";
import path from "path";

// Next.js file tracing only treats string literals in this file as a fixed
// folder. A `category` variable makes the pattern `/data/<dynamic>/...` and
// the build walks far more files than the runtime path actually uses.
// Keep every directory name as a literal in path.join.

type StoreDir =
  | "articles"
  | "plans"
  | "exams"
  | "progress"
  | "materials"
  | "cases"
  | "hs-materials"
  | "school-materials"
  | "hero-stories"
  | "hero-portraits"
  | "gaokao"
  | "zhongkao";

function dirFor(category: StoreDir): string {
  switch (category) {
    case "articles":
      return path.join(process.cwd(), "data", "articles");
    case "plans":
      return path.join(process.cwd(), "data", "plans");
    case "exams":
      return path.join(process.cwd(), "data", "exams");
    case "progress":
      return path.join(process.cwd(), "data", "progress");
    case "materials":
      return path.join(process.cwd(), "data", "materials");
    case "cases":
      return path.join(process.cwd(), "data", "cases");
    case "hs-materials":
      return path.join(process.cwd(), "data", "hs-materials");
    case "school-materials":
      return path.join(process.cwd(), "data", "school-materials");
    case "hero-stories":
      return path.join(process.cwd(), "data", "hero-stories");
    case "hero-portraits":
      return path.join(process.cwd(), "data", "hero-portraits");
    case "gaokao":
      return path.join(process.cwd(), "data", "gaokao");
    case "zhongkao":
      return path.join(process.cwd(), "data", "zhongkao");
  }
}

function fileFor(category: StoreDir, fileName: string): string {
  switch (category) {
    case "articles":
      return path.join(process.cwd(), "data", "articles", fileName);
    case "plans":
      return path.join(process.cwd(), "data", "plans", fileName);
    case "exams":
      return path.join(process.cwd(), "data", "exams", fileName);
    case "progress":
      return path.join(process.cwd(), "data", "progress", fileName);
    case "materials":
      return path.join(process.cwd(), "data", "materials", fileName);
    case "cases":
      return path.join(process.cwd(), "data", "cases", fileName);
    case "hs-materials":
      return path.join(process.cwd(), "data", "hs-materials", fileName);
    case "school-materials":
      return path.join(process.cwd(), "data", "school-materials", fileName);
    case "hero-stories":
      return path.join(process.cwd(), "data", "hero-stories", fileName);
    case "hero-portraits":
      return path.join(process.cwd(), "data", "hero-portraits", fileName);
    case "gaokao":
      return path.join(process.cwd(), "data", "gaokao", fileName);
    case "zhongkao":
      return path.join(process.cwd(), "data", "zhongkao", fileName);
  }
}

export const HS_WRONG_ANSWERS_DIR = path.join(process.cwd(), "data", "hs-wrong-answers");
export const SCHOOL_WRONG_ANSWERS_DIR = path.join(process.cwd(), "data", "school-wrong-answers");

async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true });
}

export async function writeText(
  category: StoreDir,
  id: string,
  content: string
): Promise<string> {
  const dir = dirFor(category);
  await ensureDir(dir);
  const filePath = fileFor(category, `${id}.txt`);
  await fs.writeFile(filePath, content, "utf-8");
  return filePath;
}

export async function readText(filePath: string): Promise<string> {
  try {
    return await fs.readFile(filePath, "utf-8");
  } catch {
    return "";
  }
}

export async function writeMarkdown(
  category: StoreDir,
  id: string,
  content: string
): Promise<string> {
  const dir = dirFor(category);
  await ensureDir(dir);
  const filePath = fileFor(category, `${id}.md`);
  await fs.writeFile(filePath, content, "utf-8");
  return filePath;
}

export async function readMarkdown(filePath: string): Promise<string> {
  try {
    return await fs.readFile(filePath, "utf-8");
  } catch {
    return "";
  }
}

export async function deleteText(filePath: string): Promise<void> {
  try {
    await fs.unlink(filePath);
  } catch {
    // ignore if file doesn't exist
  }
}

export async function writeBinary(
  category: StoreDir,
  id: string,
  ext: string,
  data: Buffer
): Promise<string> {
  const dir = dirFor(category);
  await ensureDir(dir);
  const filePath = fileFor(category, `${id}.${ext}`);
  await fs.writeFile(filePath, data);
  return filePath;
}

export async function readBinaryAsBase64(filePath: string): Promise<string | null> {
  try {
    const buf = await fs.readFile(filePath);
    return buf.toString("base64");
  } catch {
    return null;
  }
}
