# portfolio-Astro

Astroで構築したポートフォリオサイトです。日本語・英語・簡体字中国語に対応し、作品一覧、スキル、連絡先を掲載しています。ライトモード／ダークモードの切り替えにも対応しています。

## 主な機能

- 日本語・英語・簡体字中国語の切り替え
- ライトモード／ダークモードの切り替え（選択をブラウザーに保存）
- 作品一覧の年代・ジャンルによる絞り込みと並べ替え
- 作品の詳細表示と外部リンク
- Markdownで管理できるブログ記事と新しい順・古い順の切り替え
- スマートフォンに対応したレイアウト

## 使用技術

- Astro
- TypeScript
- HTML / CSS

## 開発環境

- Node.js `>=22.23.4`

## 開発サーバー

```sh
npm install
npm run dev
```

## ビルドとプレビュー

```sh
npm run build
npm run preview
```

## ディレクトリ構成

```text
.
├─ scripts/
│  └─ new-work.mjs
└─ src/
   ├─ blog/
   │  └─ *.md
   ├─ pages/
   │  ├─ index.astro
   │  ├─ works.astro
   │  ├─ contact.astro
   │  ├─ blog/
   │  │  ├─ index.astro
   │  │  └─ [slug].astro
   │  └─ [lang]/
   │     ├─ index.astro
   │     ├─ works.astro
   │     ├─ contact.astro
   │     └─ blog/
   │        ├─ index.astro
   │        └─ [slug].astro
   ├─ components/
   │  ├─ Header.astro
   │  ├─ Footer.astro
   │  ├─ HomeContent.astro
   │  ├─ WorksContent.astro
   │  ├─ BlogContent.astro
   │  ├─ BlogArticle.astro
   │  ├─ ContactContent.astro
   │  └─ WorkCard.astro
   ├─ layouts/
   │  └─ Layout.astro
   ├─ works/
   │  └─ *.md
   ├─ scripts/
   │  ├─ filter.ts
   │  ├─ blogSort.ts
   │  ├─ workModal.ts
   │  └─ workSort.ts
   ├─ styles/
   │  ├─ style.css
   │  ├─ tokens.css
   │  ├─ layout.css
   │  ├─ home.css
   │  ├─ works.css
   │  ├─ blog.css
   │  ├─ controls.css
   │  └─ responsive.css
   ├─ content.config.ts
   └─ i18n.ts
```

### ファイルの役割

- `src/pages/`: ページのルート定義。ルート直下が日本語版、`[lang]/` 配下が英語（`/en/`）・簡体字中国語（`/zh/`）版です。
- `src/components/`: ページ共通の表示要素と各ページの本文を定義します。
- `src/layouts/Layout.astro`: 共通HTMLレイアウト、テーマ設定、ヘッダー・フッターを管理します。
- `src/i18n.ts`: ナビゲーション、見出し、ボタンなど、ページ共通の翻訳文を管理します。
- `src/works/`: 作品ごとのMarkdownデータを保存します。
- `src/blog/`: ブログ記事ごとのMarkdownデータを保存します。
- `src/content.config.ts`: 作品・ブログ記事データの項目と型を定義します。
- `src/scripts/`: 作品の絞り込み、並べ替え、詳細モーダルのブラウザー処理です。
- `scripts/new-work.mjs`: 対話形式で作品Markdownを作成する補助スクリプトです。
- `src/styles/style.css`: 分割したCSSを読み込む入口です。個別のスタイルは `tokens.css`（色・変数）、`layout.css`（共通レイアウト）、`home.css`（ホーム・連絡先）、`works.css`、`blog.css`、`controls.css`（ボタン・リンク型コントロール）、`responsive.css` で管理します。

## 作品の追加と翻訳

`src/works/` に作品ごとのMarkdownファイルを追加します。`title` は全言語で日本語表示されます。日本語の説明文は `description`、英語は `description_en`、簡体字中国語は `description_zh` に記入してください。英語・中国語の説明文がない場合は、日本語の説明文が表示されます。

```yaml
---
title: "作品タイトル（日本語）"
description: "作品の説明（日本語）"
description_en: "Work description in English."
description_zh: "作品说明（简体中文）。"
image: "/images/works/example.jpg"
year: "2026"
date: "2026-12"
genre: "music"
tools: "FL Studio"
youtube_url: "https://example.com"
---
```

利用可能なジャンルは `music`（楽曲）、`movie`（映像）、`programming`（PG）、`illust`（イラスト）です。作品画像は `public/images/works/` に配置し、`image` には `/images/works/ファイル名` の形式で指定します。

作品データは次のコマンドでも対話形式で追加できます。画面の案内に従ってタイトル、説明、翻訳、ジャンルなどを入力すると `src/works/` にMarkdownファイルが作成されます。ジャンルは番号で指定でき、複数選択も可能です。

```sh
node scripts/new-work.mjs
```

## ブログ記事の追加

`src/blog/` に記事ごとのMarkdownファイルを追加すると、ブログ一覧と記事ページが自動で生成されます。日付は `YYYY-MM-DD` 形式で記入し、一覧では新しい順・古い順に切り替えられます。記事本文の `##`・`###` 見出しから目次が自動生成されます。

```md
---
title: "記事タイトル"
description: "一覧に表示する短い説明"
date: "2026-12-10"
image: "/images/blog/example.jpg"
---

## 見出し

本文をMarkdownで記述します。
```

ブログ用の画像は`public/images/blog/`に配置します。Frontmatterの`image`は記事一覧カード用です。本文の途中に画像を入れる場合は、`![画像の説明](/images/blog/ファイル名.jpg)` と記述します。2枚を横に並べる場合は、次のようにHTMLで囲みます。スマートフォンなど幅の狭い画面では縦並びになります。

```html
<div class="blog-image-row">
  <img src="/images/blog/photo-a.jpg" alt="写真Aの説明" />
  <img src="/images/blog/photo-b.jpg" alt="写真Bの説明" />
</div>
```

リンクをクリックしたときに別タブで開くには、本文にHTMLのリンクを記述します。

```html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
  リンク先を開く
</a>
```

画像を使わない場合は `image` を省略できます。記事URLはファイル名（拡張子を除く）になります。

## スキルの編集

スキル一覧は `src/components/HomeContent.astro` の `skillGroups` で管理します。既存ジャンルのスキルを追加する場合は、そのジャンルの `skills` 配列を編集します。ジャンル名の翻訳は `src/i18n.ts` にあります。
