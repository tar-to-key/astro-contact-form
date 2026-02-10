# データベース（Cloudflare D1）

## スキーマ

`schema.sql` で定義されているテーブル:

### contacts テーブル

| カラム | 型 | 説明 |
|--------|------|------|
| id | INTEGER | 主キー（自動採番） |
| name | TEXT | お名前（必須） |
| email | TEXT | メールアドレス（必須） |
| subject | TEXT | 件名（デフォルト: 空文字） |
| message | TEXT | メッセージ本文（必須） |
| created_at | TEXT | 登録日時（自動設定） |

## ローカル開発でのD1

`astro.config.mjs` で `platformProxy.enabled: true` を設定しているため、`pnpm dev` 実行時にD1がローカルでエミュレーションされます。

ローカルのD1データは `.wrangler/state/` に保存されます。

### ローカルDBにスキーマを適用

```bash
pnpm wrangler d1 execute contact-db --local --file=schema.sql
```

### ローカルDBのデータを確認

```bash
pnpm wrangler d1 execute contact-db --local --command="SELECT * FROM contacts"
```

## バリデーションルール

`src/actions/index.ts` のZodスキーマで定義:

| フィールド | ルール |
|-----------|--------|
| name | 必須、1〜100文字 |
| email | 必須、メールアドレス形式 |
| subject | 任意、最大200文字 |
| message | 必須、10〜5000文字 |
