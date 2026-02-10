# セットアップ手順

## 前提条件

- Node.js >= 18.20.8（推奨: v20 LTS以上）
- pnpm

## インストール

```bash
pnpm install
```

## ローカル開発

```bash
pnpm dev
```

`http://localhost:4321` で開発サーバーが起動します。

## ビルド

```bash
pnpm build
```

`dist/` にビルド成果物が出力されます。

## ローカルプレビュー（Cloudflare環境エミュレーション）

```bash
pnpm preview
```

wranglerを使ってCloudflare Pages環境をローカルでエミュレーションします。
