import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, "..");
const worksDir = path.join(projectRoot, "src", "works");

const GENRES = {
  "1": "music",
  "2": "movie",
  "3": "programming",
  "4": "illust",
  music: "music",
  movie: "movie",
  programming: "programming",
  illust: "illust",
};

const GENRE_LABELS = "1: 楽曲 / 2: 映像 / 3: PG / 4: イラスト";
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function ask(question, defaultValue = "") {
  const suffix = defaultValue ? ` (${defaultValue})` : "";
  const answer = (await rl.question(`${question}${suffix}: `)).trim();
  return answer || defaultValue;
}

async function askRequired(question) {
  while (true) {
    const answer = await ask(question);
    if (answer) return answer;
    console.log("この項目は必須です。");
  }
}

async function askSlug() {
  while (true) {
    const input = await askRequired("ファイル名（例: my-app-2026）");
    const slug = input.replace(/\.md$/i, "");

    if (
      slug.length > 0 &&
      slug !== "." &&
      slug !== ".." &&
      !/[<>:"/\\|?*\x00-\x1f]/u.test(slug) &&
      !/[. ]$/u.test(slug)
    ) {
      return slug;
    }

    console.log("ファイル名に使用できない文字、または末尾のドット・空白が含まれています。");
  }
}

async function askGenres() {
  while (true) {
    const input = await ask(
      `ジャンル（${GENRE_LABELS} / 複数はカンマ区切り / 空なら省略）`,
    );
    if (!input) return [];

    const values = input.split(/[,\s、]+/u).filter(Boolean);
    const genres = values.map((value) => {
      const key = value.toLowerCase();
      return Object.hasOwn(GENRES, key) ? GENRES[key] : undefined;
    });
    if (genres.every(Boolean)) return [...new Set(genres)];

    console.log(`ジャンルは ${GENRE_LABELS} から選んでください。`);
  }
}

async function askYear() {
  while (true) {
    const year = await ask("制作年（4桁 / 空なら省略）");
    if (!year || /^\d{4}$/u.test(year)) return year;
    console.log("制作年は4桁の数字で入力してください。");
  }
}

async function askMonth() {
  while (true) {
    const month = await ask("制作月（1〜12 / 空なら省略）");
    if (!month) return "";
    if (/^(?:[1-9]|1[0-2])$/u.test(month)) return month.padStart(2, "0");
    console.log("月は1〜12の数字で入力してください。");
  }
}

function yamlString(value) {
  return JSON.stringify(value);
}

function buildWorkMarkdown(work) {
  const lines = [
    "---",
    `title: ${yamlString(work.title)}`,
    `description: ${yamlString(work.description)}`,
  ];

  if (work.descriptionEn) lines.push(`description_en: ${yamlString(work.descriptionEn)}`);
  if (work.descriptionZh) lines.push(`description_zh: ${yamlString(work.descriptionZh)}`);
  if (work.image) lines.push(`image: ${yamlString(work.image)}`);
  if (work.year) lines.push(`year: ${yamlString(work.year)}`);
  if (work.year && work.month) {
    lines.push(`date: ${yamlString(`${work.year}-${work.month}`)}`);
  }
  if (work.genres.length > 0) lines.push(`genre: ${yamlString(work.genres.join(" "))}`);
  if (work.tools) lines.push(`tools: ${yamlString(work.tools)}`);
  if (work.youtubeUrl) lines.push(`youtube_url: ${yamlString(work.youtubeUrl)}`);
  if (work.twitterUrl) lines.push(`twitter_url: ${yamlString(work.twitterUrl)}`);
  if (work.githubUrl) lines.push(`GitHub_url: ${yamlString(work.githubUrl)}`);

  lines.push("---", "");
  return lines.join("\n");
}

async function askOverwrite(filePath) {
  if (!fs.existsSync(filePath)) return true;

  const answer = (await rl.question(`${filePath} は既に存在します。上書きしますか？ (y/N): `))
    .trim()
    .toLowerCase();
  return answer === "y" || answer === "yes";
}

async function addWork() {
  const slug = await askSlug();
  const title = await askRequired("作品タイトル（日本語）");
  const description = await askRequired("説明文（日本語）");
  const descriptionEn = await ask("説明文（英語 / 空なら省略）");
  const descriptionZh = await ask("説明文（簡体字中国語 / 空なら省略）");
  const imageInput = await ask("画像ファイル名（例: work.png / 空なら省略）");
  const image = imageInput
    ? imageInput.startsWith("/images/works/")
      ? imageInput
      : `/images/works/${path.basename(imageInput)}`
    : "";
  const year = await askYear();
  const month = year ? await askMonth() : "";

  const genres = await askGenres();
  const tools = await ask("使用ソフト・ツール（複数はカンマ区切り / 空なら省略）");
  const youtubeUrl = await ask("YouTube URL（空なら省略）");
  const twitterUrl = await ask("Twitter / X URL（空なら省略）");
  const githubUrl = await ask("GitHub URL（空なら省略）");

  const filePath = path.join(worksDir, `${slug}.md`);
  if (!(await askOverwrite(filePath))) {
    console.log("作成をキャンセルしました。");
    return true;
  }

  const markdown = buildWorkMarkdown({
    title,
    description,
    descriptionEn,
    descriptionZh,
    image,
    year,
    month,
    genres,
    tools,
    youtubeUrl,
    twitterUrl,
    githubUrl,
  });

  fs.mkdirSync(worksDir, { recursive: true });
  fs.writeFileSync(filePath, markdown, "utf8");
  console.log(`作成しました: ${filePath}`);
  return true;
}

try {
  while (true) {
    console.log("\n--- 新しい作品データを追加 ---");
    const completed = await addWork();

    if (completed) {
      const again = (await rl.question("\n続けて別の作品を追加しますか？ (y/N): "))
        .trim()
        .toLowerCase();
      if (again !== "y" && again !== "yes") break;
    }
  }
} catch (error) {
  console.error("作品データの作成に失敗しました。", error);
  process.exitCode = 1;
} finally {
  rl.close();
}
