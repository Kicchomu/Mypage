# Mypage

吉川泰生の現在地、仕事、暮らし、考えていることを長期的に記録する、Astro製のパーソナルサイトです。

## ページ構成

- `/` — Home + Now
- `/about/` — 価値観、性格、好きなこと
- `/career/` — 研究、就職活動、スキル、キャリア計画
- `/career/decision-2026/` — Life OS版のキャリアストーリー
- `/life/` — 家族、暮らし、趣味、人生設計
- `/journal/` — 日々の記録と振り返り
- `/timeline/` — 学生時代から現在までの年表

## 技術スタック

- Astro 6
- JavaScript / Astro Components
- GSAP

## セットアップ

```sh
npm ci
```

## 開発コマンド

| Command | Action |
| :-- | :-- |
| `npm run dev` | 開発サーバーを起動（`http://localhost:4321`） |
| `npm run build` | 本番用ビルドを生成（`dist/`） |
| `npm run preview` | ビルド結果をローカル確認 |

## ディレクトリ構成（抜粋）

```text
/
├── public/                 # 画像などの静的アセット
├── src/
│   ├── components/         # セクション別UIコンポーネント
│   ├── layouts/            # 共通レイアウト
│   ├── pages/
│   │   ├── index.astro     # Life OS トップページ
│   │   ├── about.astro
│   │   ├── career/         # CareerとLife OS版キャリア記事
│   │   ├── journal/
│   │   ├── life.astro
│   │   └── timeline.astro
│   ├── scripts/            # アニメーション等のフロント処理
│   └── styles/             # スタイルシート
├── astro.config.mjs        # GitHub Pages向け設定（site/base）
└── package.json
```

## デプロイに関する補足

このリポジトリは `astro.config.mjs` で GitHub Pages 向けに `base: '/Mypage'` を設定しています。別URLや別リポジトリ名で公開する場合は、`site` と `base` を合わせて変更してください。
