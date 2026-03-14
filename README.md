# 新規アカウント登録 UI

新規アカウント登録画面のUIプロトタイプです。デスクトップ向けに設計されています。

## 開発環境

- Node.js 18+
- Vite 6
- Tailwind CSS 3

## 必要環境

- Node.js 18 以上（推奨: 20 LTS）

nvm を使用している場合:

```bash
nvm use
```

## セットアップ

```bash
npm install
```

## 開発サーバー

```bash
npm run dev
```

ブラウザで http://localhost:3000 が自動で開きます。ファイルを編集するとホットリロードされます。

## ビルド

```bash
npm run build
```

`dist/` に本番用の静的ファイルが出力されます。

## プレビュー

ビルド後のファイルをローカルで確認する場合：

```bash
npm run preview
```

## デプロイ（GitHub + Vercel）

### 1. GitHub にプッシュ

1. [GitHub](https://github.com/new) で新しいリポジトリを作成（例: `cursor-test-0308`）。README や .gitignore は追加しない。
2. 以下を実行（`YOUR_USERNAME` を自分のユーザー名に置き換え）:

```bash
git remote add origin https://github.com/YOUR_USERNAME/cursor-test-0308.git
git push -u origin main
```

### 2. Vercel でデプロイ

1. [Vercel](https://vercel.com) にログインし、**Add New → Project** を選択。
2. 先ほどプッシュした GitHub リポジトリをインポート。
3. **Build Command**: `npm run build`、**Output Directory**: `dist` は自動検出されます。**Deploy** をクリック。

以降は main に push するたびに自動でデプロイされます。

## プロジェクト構成

```
├── index.html          # ホーム（プロトタイプ一覧）
├── register.html       # 新規アカウント登録
├── vercel.json         # Vercel 用設定
├── src/
│   ├── main.js        # ホーム用
│   ├── register.js    # 登録画面用
│   └── styles/
│       ├── home.css   # ホームのスタイル
│       └── main.css   # 登録画面のスタイル（Tailwind + カスタム）
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```
