import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";

import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const GENRES = {
  "1": "music",
  "2": "movie",
  "3": "programming",
  "4": "illust",
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = async (q, defaultVal = "") => {
  const suffix = defaultVal ? ` (${defaultVal})` : "";
  const ans = (await rl.question(`${q}${suffix}: `)).trim();
  return ans || defaultVal;
};

const escapeYaml = (str) => str.replaceAll('"', '\\"');

try {
  while (true) {
    console.log("\n--- 新しい作品データを追加 ---");
    const slug = await ask("ファイル名（例: my-app-2026）");
    const title = await ask("作品タイトル");

    if (!slug || !title) {
      console.log("ファイル名とタイトルは必須のためスキップしました。");
    } else {
      const description = await ask("説明文");
      const imageFile = await ask("画像ファイル名（例: work.png / 空なら省略）");
      const year = await ask("制作年", "2026");
      const month = await ask("制作月（1〜12 / 空なら省略）");
      const genreInput = await ask("ジャンル [1:楽曲 / 2:映像 / 3:PG / 4:イラスト]", "3");
      const genre = GENRES[genreInput] ?? genreInput;
      const tools = await ask("使用ソフト・ツール（空なら省略）");
      const youtubeUrl = await ask("YouTube URL（空なら省略）");
      const twitterUrl = await ask("Twitter URL（空なら省略）");
      const githubUrl = await ask("GitHub URL（空なら省略）");

      const lines = [
        "---",
        `title: "${escapeYaml(title)}"`,
        `description: "${escapeYaml(description)}"`,
      ];

      if (imageFile) {
        const normalizedImg = imageFile.startsWith("/") ? imageFile : `/images/${imageFile}`;
        lines.push(`image: "${normalizedImg}"`);
      }
      if (year) lines.push(`year: "${escapeYaml(year)}"`);
      if (year && month) {
        const paddedMonth = month.padStart(2, "0");
        lines.push(`date: "${escapeYaml(year)}-${escapeYaml(paddedMonth)}"`);
      }
      if (genre) lines.push(`genre: "${escapeYaml(genre)}"`);
      if (tools) lines.push(`tools: "${escapeYaml(tools)}"`);
      if (youtubeUrl) lines.push(`youtube_url: "${escapeYaml(youtubeUrl)}"`);
      if (twitterUrl) lines.push(`twitter_url: "${escapeYaml(twitterUrl)}"`);
      if (githubUrl) lines.push(`GitHub_url: "${escapeYaml(githubUrl)}"`);
      lines.push("---", "");

      const outDir = path.join(projectRoot, "src", "works");
      fs.mkdirSync(outDir, { recursive: true });
      const outPath = path.join(outDir, `${slug}.md`);

      let shouldWrite = true;
      if (fs.existsSync(outPath)) {
        const overwrite = (
          await rl.question(`${outPath} は既に存在します。上書きしますか？ (y/N): `)
        )
          .trim()
          .toLowerCase();
        shouldWrite = overwrite === "y" || overwrite === "yes";
      }

      if (shouldWrite) {
        fs.writeFileSync(outPath, lines.join("\n"), "utf8");
        console.log(`作成しました: ${outPath}`);
      } else {
        console.log("作成をキャンセルしました。");
      }
    }

    const again = (await rl.question("\n続けて別の作品を追加しますか？ (y/N): "))
      .trim()
      .toLowerCase();
    if (again !== "y" && again !== "yes") {
      break;
    }
  }
} finally {
  rl.close();
}