# お誕生日カード

iPadで写真をとって、フレームをえらんで、色紙サイズのカードを作るWebアプリです。

- 写真とフレームは、そのiPadの中（ブラウザの保存領域）だけで扱います。サーバーには送りません。
- できあがったカードは、iPadの共有メニューから「"ファイル"に保存」（PCの共有フォルダ）や「プリント」で出せます。
- フレームはアプリの「フレームの管理」から追加できます（PNG・JPEG・PDF）。パワポは「PDF」で保存したものを使います。

## ファイル

- `index.html` … アプリ本体
- `sw.js`, `manifest.webmanifest`, `icon-*.png` … ホーム画面に置いたとき・オフライン用
- `vendor/` … PDFを読むための pdf.js 4.10.38（Apache License 2.0、`vendor/PDFJS-LICENSE`）

## 公開（GitHub Pages）

リポジトリの Settings → Pages → Branch を `main` / `(root)` にして保存すると、
`https://<ユーザー名>.github.io/<リポジトリ名>/` で開けるようになります。
