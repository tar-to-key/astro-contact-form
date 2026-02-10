# アーキテクチャ

## 技術スタック

| 技術 | 役割 |
|------|------|
| Astro 5 | Webフレームワーク（SSR） |
| @astrojs/cloudflare | Cloudflare Pagesアダプター |
| Cloudflare Pages | ホスティング |
| Cloudflare D1 | データベース（SQLite） |
| TypeScript | 型安全な開発 |

## プロジェクト構造

```
.
├── src/
│   ├── actions/
│   │   └── index.ts          # Astro Actions（フォーム処理 + D1保存）
│   ├── components/
│   │   └── ContactForm.astro # フォームUIコンポーネント
│   ├── layouts/
│   │   └── Layout.astro      # 共通HTMLレイアウト
│   ├── pages/
│   │   └── index.astro       # トップページ
│   └── env.d.ts              # TypeScript型定義
├── docs/                      # ドキュメント
├── astro.config.mjs           # Astro設定
├── wrangler.jsonc             # Cloudflare設定
├── schema.sql                 # D1テーブル定義
├── package.json
└── tsconfig.json
```

## リクエストフロー

```
ブラウザ → フォーム送信（POST）
  → Astro Actions（バリデーション）
    → Cloudflare D1（データ保存）
      → レスポンス（成功/エラー表示）
```

## フォーム処理の仕組み

1. ユーザーがフォームに入力して送信
2. Astro Actionsがフォームデータを受け取る
3. Zodスキーマでバリデーション（名前、メール、メッセージの検証）
4. バリデーション成功時、D1データベースにINSERT
5. 結果をページに返却（成功メッセージ or エラー表示）

## Astro Actions

`src/actions/index.ts` でフォーム処理を定義しています。

- `accept: 'form'` でHTMLフォームのPOSTデータを受け取る
- Zodスキーマで自動バリデーション
- `context.locals.runtime.env.DB` でD1にアクセス
- バリデーションエラーは自動的にフィールド単位のエラーとして返却される
