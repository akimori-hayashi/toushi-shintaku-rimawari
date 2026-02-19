# 投資信託 利回り比較・計算ツール

複利＋毎月積立シミュレーションで複数のファンドを横並び比較できる Web ツールです。
Claude AI による日本語解説機能と URL シェア機能を搭載しています。

## 機能

- 初期投資・毎月積立・運用期間を入力して複数ファンドの将来資産をシミュレーション
- ファンドを最大 5 本まで比較（ファンド名・年利回り・信託報酬を設定可能）
- 結果をテーブルと棒グラフで可視化（recharts）
- Claude API による日本語解説
- 設定を URL クエリパラメータでシェア

---

## セットアップ手順

### 1. リポジトリのクローン

```bash
git clone <your-repo-url>
cd my-fund-tool
```

### 2. 依存パッケージのインストール

```bash
npm install
```

### 3. 環境変数の設定

`.env.local` ファイルをルートに作成し、Anthropic API キーを設定してください。

```bash
cp .env.local.example .env.local
```

`.env.local` を編集:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxx
```

> **注意**: `.env.local` は `.gitignore` に含まれており、Git にコミットされません。

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

---

## Vercel へのデプロイ

### 1. GitHub リポジトリと連携

1. [Vercel](https://vercel.com) にログイン
2. 「New Project」→ GitHub リポジトリをインポート
3. Framework Preset が **Next.js** になっていることを確認

### 2. 環境変数の設定（重要）

Vercel のプロジェクト設定 → **Environment Variables** で以下を追加:

| 変数名 | 値 |
|---|---|
| `ANTHROPIC_API_KEY` | `sk-ant-xxxxxxxxxxxxxxxxxx` |

> `NEXT_PUBLIC_` プレフィックスは **絶対に付けないでください**（API キーが公開されます）。

### 3. デプロイ

「Deploy」ボタンをクリックするとビルド・デプロイが開始されます。
以降は `main` ブランチへのプッシュで自動デプロイされます。

---

## 技術スタック

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Anthropic Claude API](https://www.anthropic.com/)

---

## ライセンス

MIT
