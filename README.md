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

## プロジェクト構成

```
├── index.html          # ホーム（プロトタイプ一覧）
├── register.html       # 新規アカウント登録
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
