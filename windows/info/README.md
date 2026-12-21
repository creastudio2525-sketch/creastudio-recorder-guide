# アプリ内インフォメーションの更新

Windows版 v1.5.4以降のⓘモーダルと、このフォルダーのWebページは、`content.json` を毎回オンラインで読み込みます。案内文・リンク・QR画像はアプリに埋め込んでいません。

## 更新方法

1. GitHubで `windows/info/content.json` を編集します。
2. `main` ブランチへ反映し、GitHub Pagesのデプロイ完了を待ちます。
3. アプリのⓘを開き直すか「再読み込み」を押します。アプリの再インストールは不要です。

`schemaVersion` は `1` を維持してください。`sections` は1～6件です。各項目の `title`（120文字まで）、`body`（1800文字まで、改行は `\n`）、`linkLabel`（100文字まで）、`url` は必須です。

リンク先はHTTPSの `creastudio.co.jp` と `member.creastudio.co.jp` に対応します。HTMLやスクリプトは表示せず、文字列として扱います。

QR画像を変更するときは `QRsns.png` を差し替えます。`image` はこのフォルダー以下のPNG画像の相対パスを指定します。JSONは64KB、画像は512KBまでです。画像URLにクエリーやフラグメントを付けないでください。

ブラウザー確認: https://creastudio2525-sketch.github.io/creastudio-recorder-guide/windows/info/

通信できない場合、アプリは取得失敗と再読み込みを表示します。過去の案内文への差し替えやローカル保存はしません。
