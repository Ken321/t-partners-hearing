# T-Partners ヒアリング用プロトタイプ

歯科医院の経営・運営に関する天雲さんのノウハウを活用したコンサルティング、という情報のみ確定しています。

- `dist/index.html`: 標準サービスサイト（セクションで構成）
- `dist/lp.html`: 獲得型LP
- 独立したページです。相互切替UIはありません。
- サービスサイトのヘッダー: ロゴ、支援内容、支援の流れ、運営者紹介、FAQ、相談CTA。スマートフォンではナビゲーションをメニューに格納します。
- LPのヘッダー: ページ先頭へ戻るロゴと相談CTA。
- 相談導線はローカルで完結するデモです。個人情報の収集、外部送信、保存、予約はありません。
- 対象・支援内容・流れ・コピーは仮説です。価格・条件・運営主体・経歴・実績は未確認です。
- 架空実績、推薦、無許可の顔写真・連絡先はありません。
- noindexとrobots.txtは検索抑制の指定であり、アクセス制限ではありません。

## 共有リンク

- サービスサイト: https://ken321.github.io/t-partners-hearing/
- LP: https://ken321.github.io/t-partners-hearing/lp.html
- GitHub: https://github.com/Ken321/t-partners-hearing

リポジトリとGitHub Pagesは一般公開です。検索抑制はアクセス制限ではありません。公開内容はヒアリング用の仮案のみです。

## 確認方法

依存パッケージは不要です。`dist` を静的ホスティングするか、`python3 -m http.server 4173 --directory dist` を実行します。

## ヒアリングで確認する事項

対象医院、主な課題、支援範囲、方法、期間、価格、相談条件、運営主体、経歴、公開許可済み実績、問い合わせ先、個人情報の取り扱い。

## 公開

`.openai/hosting.json` はSitesの公開設定です。GitHub Pagesに展開する場合は `dist` の内容を公開対象にしてください。デプロイ用の秘密情報をリポジトリに保存しないでください。

## 更新手順

`main` の `dist` を編集した後、`git subtree split --prefix dist -b pages-update` で公開用の履歴を生成し、`git push github pages-update:gh-pages` で更新します。GitHub Pagesは `gh-pages` のルートを公開します。

## テーマ別LP

`dist/lp.html` は制作・ヒアリング用の3案一覧です。各LPは相互切り替えUIのない独立ページです。

- グリーン: `lp-recruitment.html` — 衛生士さんの採用と定着
- ブルー: `lp-management.html` — 持続可能な経営
- パープル: `lp-succession.html` — 事業継承

課題と支援メニューはいずれも仮説です。人材紹介・採用代行、継承仲介・法務・税務などの提供範囲は未確定です。

## サービスサイトのカラー

てんくもさんの参照画像の水色（代表値 #018CCF）を基準にしています。文字・ボタンには可読性を考慮した濃色 #0075AE を併用。`service-theme.css` はサービスサイトだけに適用しています。

## 共同編集者とCodexの認証

各ユーザーのCodexはリポジトリルートの `AGENTS.md` を読み、本人のGitHubアカウントで認証・プッシュしてください。ChatGPTプロジェクトの共有とGitHubの書き込み権限は別です。GitHubから届く招待を本人が承諾した後、各自のCodexでGitHubを接続してください。Ken321の認証情報を共有・流用しないでください。

各自のCodexへの依頼例:

> Ken321/t-partners-hearing を開き、AGENTS.mdを読んでください。GitHubの認証先が私本人のアカウントであることを確認し、そのアカウントでコミットとプッシュを行ってください。別人の認証の場合はプッシュせず、私に接続の切り替えを依頼してください。
