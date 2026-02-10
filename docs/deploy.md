# Cloudflareデプロイ手順

## 1. Cloudflareアカウントの準備

[Cloudflareダッシュボード](https://dash.cloudflare.com/)にログインし、wrangler CLIで認証します。

```bash
pnpm wrangler login
```

## 2. D1データベースの作成

```bash
pnpm wrangler d1 create contact-db
```

出力されるデータベースIDを `wrangler.jsonc` に設定します。

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "contact-db",
      "database_id": "<出力されたID>"
    }
  ]
}
```

## 3. テーブルの作成

本番環境:

```bash
pnpm wrangler d1 execute contact-db --remote --file=schema.sql
```

ローカル開発環境:

```bash
pnpm wrangler d1 execute contact-db --local --file=schema.sql
```

## 4. デプロイ

```bash
pnpm deploy
```

これにより `astro build` → `wrangler pages deploy ./dist` が順に実行されます。

## 5. データの確認

D1に保存されたデータを確認するには:

```bash
pnpm wrangler d1 execute contact-db --remote --command="SELECT * FROM contacts"
```

## 環境変数・シークレットの管理

```bash
# シークレットの追加
pnpm wrangler pages secret put <KEY名>
```

## ビルドログの確認

デプロイ時にCloudflare側で以下の警告が出る場合があります:

- **`SESSION` KVバインディング**: Astro SessionsのためにKVが必要と表示されますが、本アプリでは使用していないため無視して問題ありません
- **sharp非対応**: Cloudflareランタイムではsharpが使えません。画像最適化が必要な場合は `imageService: "compile"` を設定してください
