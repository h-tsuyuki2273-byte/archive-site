# 二十歳のアーカイブ

アンケートの回答を匿名でまとめた、静的なアーカイブサイトです。HTML・CSS・JavaScriptだけで動作し、ビルドやパッケージのインストールは不要です。

## ファイル構成

- `index.html` — サイト本体
- `assets/css/styles.css` — デザイン
- `assets/js/script.js` — 絞り込み・検索
- `private/` — 元資料などの非公開ファイル（Git対象外）

## GitHub Pagesで公開

1. `index.html`、`assets/`、`.nojekyll`、`README.md`、`.gitignore`をGitHubリポジトリのルートに置きます。
2. リポジトリの **Settings → Pages** を開き、公開元に **Deploy from a branch** を選びます。
3. ブランチを `main`、フォルダを `/ (root)` にして保存します。

`private/` 内の元資料は公開しないでください。`.gitignore`で除外していますが、公開前にリポジトリへ含まれていないことを確認してください。
