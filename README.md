# 副業確定申告 税額簡易シミュレーター

給与収入と副業収入を入力して、おおよその税額と確定申告の必要性を手軽に確認できる Web ツールです。
Claude AI による日本語での個別解説機能を搭載しています。

## 機能

- 給与収入・副業収入・経費・控除を入力して税額を簡易計算
- 確定申告が必要かどうかを自動判定（副業所得20万円超で必要）
- 所得・控除・税額の内訳をカード形式で見やすく表示
- 副業による追加税負担（概算）と実効税率を表示
- Claude API による税務の専門家視点での日本語解説
- アプリURL のクリップボードコピー（シェア機能）

---

## 計算基準

- 給与所得控除：2025年度（国税庁基準）
- 基礎控除：48万円（合計所得2,400万円以下）
- 所得税：超過累進税率（5〜45%）
- 復興特別所得税：所得税 × 2.1%
- 住民税：課税所得 × 10%

---

## セットアップ手順

### 1. リポジトリのクローン

```bash
git clone <your-repo-url>
cd <repo-dir>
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
> API キーを `NEXT_PUBLIC_` プレフィックスで設定すると公開されてしまうため、絶対に付けないでください。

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

Vercel のプロジェクト設定 → **Settings** → **Environment Variables** で以下を追加:

| 変数名 | 値 |
|---|---|
| `ANTHROPIC_API_KEY` | `sk-ant-xxxxxxxxxxxxxxxxxx`（実際のキー） |

> `NEXT_PUBLIC_` プレフィックスは **絶対に付けないでください**（フロントエンドに API キーが露出します）。

### 3. デプロイ

「Deploy」ボタンをクリックするとビルド・デプロイが開始されます。
以降は `main` ブランチへのプッシュで自動デプロイされます。

---

## 技術スタック

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Anthropic Claude API](https://www.anthropic.com/)
- Vercel デプロイ前提

---

## 免責事項

本ツールは概算シミュレーションを目的としており、計算結果の正確性を保証するものではありません。
実際の税額・申告方法・控除の適用可否については、必ず税理士または最寄りの税務署にご確認ください。
本ツールの利用によって生じたいかなる損害についても、開発者は責任を負いません。

---

## ライセンス

MIT
