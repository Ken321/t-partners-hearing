# T-Partners・歯科参謀　確認用サイト

[制作物の一覧と確認事項](https://ken321.github.io/t-partners-hearing/)から各案を開けます。関係者がデザインと原稿を見比べるための仮案です。一般公開しているため、実際の個人情報は入力しないでください。お申し込みは送信されません。

## 確認するページ

会社のメイン画像とサービスの絵柄は別々に切り替えられます。経営会議と支援スタッフはAI生成のイメージです。

| 制作物 | リンク |
| --- | --- |
| 歯科参謀 | [線画](https://ken321.github.io/t-partners-hearing/sanbo/?art=line) ・ [アイソメ](https://ken321.github.io/t-partners-hearing/sanbo/?art=iso) ・ [模型](https://ken321.github.io/t-partners-hearing/sanbo/?art=photo) ・ [スタッフ写真](https://ken321.github.io/t-partners-hearing/sanbo/?art=support) |
| T-Partners | [シンボル](https://ken321.github.io/t-partners-hearing/company/?visual=identity) ・ [成長](https://ken321.github.io/t-partners-hearing/company/?visual=structure) ・ [経営会議](https://ken321.github.io/t-partners-hearing/company/?visual=meeting) |
| 売上のLP | [A案](https://ken321.github.io/t-partners-hearing/sanbo/lp/uriage/?h=a) ・ [B案](https://ken321.github.io/t-partners-hearing/sanbo/lp/uriage/?h=b) ・ [C案](https://ken321.github.io/t-partners-hearing/sanbo/lp/uriage/?h=c) ・ [スタッフ写真](https://ken321.github.io/t-partners-hearing/sanbo/lp/uriage/?art=support) |
| 採用のLP | [A案](https://ken321.github.io/t-partners-hearing/sanbo/lp/saiyo/?h=a) ・ [B案](https://ken321.github.io/t-partners-hearing/sanbo/lp/saiyo/?h=b) ・ [C案](https://ken321.github.io/t-partners-hearing/sanbo/lp/saiyo/?h=c) ・ [スタッフ写真](https://ken321.github.io/t-partners-hearing/sanbo/lp/saiyo/?art=support) |
| チラシ | [A4両面](https://ken321.github.io/t-partners-hearing/chirashi/歯科参謀_チラシ_A4両面.pdf) ・ [確認中の印つき](https://ken321.github.io/t-partners-hearing/chirashi/歯科参謀_チラシ_確認中の印つき.pdf) |
| 原稿 | [依頼書から変えた箇所と追加した箇所](https://ken321.github.io/t-partners-hearing/henkouten.html) |

左下の「確認用」で絵柄やT番号の表示を切り替えられます。LPでは同じ場所で見出し案も選べます。修正意見にはページ名、絵柄、該当するT番号や見出し案を添えてください。公開リポジトリのコメントに非公開の資料や個人情報を書き込まないでください。

## 共同編集と公開

1. [共同編集の手順](AGENTS.md)に従い、本人のアカウントと権限、最新の変更を確認してください。
2. 制作元は `main` の `dist/` です。`python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` で確認できます。依存パッケージは不要です。
3. PCとスマートフォンで絵柄の切り替え、見出し、確認印、PDF、フォームのデモ動作を確かめてから変更をコミットしてください。フォントとライセンスは `dist/assets/fonts/` に同梱しています。
4. 公開するときは `main` の最新の `dist` と同じファイル一式を `gh-pages` のルートに反映します。`git subtree split --prefix=dist` の出力を使う場合は公開ブランチから早送りできることを確認してください。GitHub連携で反映する場合は現在の `gh-pages` を親とし、`dist` と同じツリーを使います。共有ブランチへの強制プッシュは禁止です。
5. [Pagesのデプロイ結果](https://github.com/Ken321/t-partners-hearing/actions)と上記URLを確認してください。各HTMLの検索除外指定に閲覧制限の効果はありません。 

## 共同編集者とCodexの認証

各ユーザーのCodexはリポジトリルートの `AGENTS.md` を読み、本人のGitHubアカウントで認証・プッシュしてください。ChatGPTプロジェクトの共有とGitHubの書き込み権限は別です。招待は送信済みでも、まだ承諾待ちの可能性があります。GitHubから届いた招待メールを開き、招待された本人のGitHubアカウントでログインして承諾してください。メールが見つからない場合は迷惑メールやリポジトリ上の招待表示を確認し、見つからない・期限切れの場合は所有者へ再招待を依頼してください。各自のCodexでは、招待の承諾と本人の書き込み権限を確認してから、本人の設定・認証でコミット・プッシュしてください。Ken321の認証情報を共有・流用しないでください。

各自のCodexへの依頼例:

> Ken321/t-partners-hearing を開き、AGENTS.mdを読んでください。GitHubの認証先が私本人のアカウントであることを確認し、そのアカウントでコミットとプッシュを行ってください。招待が承諾待ちなら、招待メールから本人が承諾するよう案内し、承諾と書き込み権限を確認できるまでコミット・プッシュを待ってください。別人の認証の場合もコミット・プッシュせず、私に接続の切り替えを依頼してください。
