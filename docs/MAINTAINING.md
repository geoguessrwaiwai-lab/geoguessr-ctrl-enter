# メンテナンスガイド

この文書は、GeoGuessr Ctrl+Enter ChatのリリースとChrome ウェブストア掲載の運用手順をまとめたものです。一般の開発参加手順は[`CONTRIBUTING.md`](../CONTRIBUTING.md)を参照してください。

## バージョン管理

拡張機能のバージョンは`manifest.json`を正とし、[Semantic Versioning](https://semver.org/)の`MAJOR.MINOR.PATCH`形式で管理します。

- `PATCH`: 不具合修正、DOM変更への対応、互換性改善
- `MINOR`: 後方互換性を保った機能追加
- `MAJOR`: 操作方法や対象範囲の大きな変更

リリースでは`manifest.json`、`CHANGELOG.md`、Gitタグ、GitHub Releaseのバージョンを一致させます。

## リリース手順

1. `main`が最新で、作業ツリーがクリーンであることを確認する。
2. `manifest.json`の`version`を更新する。
3. `CHANGELOG.md`の`Unreleased`をリリース日付つきのバージョンへ移す。
4. 次を実行する。

   ```bash
   make clean
   make validate
   make package
   ```

5. `dist/geoguessr-ctrl-enter-unpacked`または生成したZIPをChromeへ読み込み、READMEの動作確認項目を手動で確認する。
6. Pull RequestのCIが成功したことを確認し、`main`へマージする。
7. `v<version>`形式のannotated tagを作成してpushする。

   ```bash
   git tag -a v1.0.1 -m "Release v1.0.1"
   git push origin v1.0.1
   ```

8. GitHub Releaseを作成し、変更点、確認内容、Chrome ウェブストアへのリンクを記載する。
9. Chrome ウェブストアへ`dist/geoguessr-ctrl-enter-<version>.zip`を提出する。
10. 動作や説明を変更した場合は、`browser-extensions-site`リポジトリの案内ページとプライバシーポリシーを更新する。

## Chrome ウェブストア

提出時に入力する日本語・英語の説明、プライバシー項目、アセット、テスト手順は[`CHROME_WEB_STORE_LISTING.md`](CHROME_WEB_STORE_LISTING.md)を正とします。掲載内容の基準は次のとおりです。

- 商品名: `GeoGuessr Ctrl+Enter Chat`
- カテゴリー: ツール
- 言語: 日本語
- リモートコード: 使用しない
- 収集するユーザーデータ: なし
- ホストアクセス: GeoGuessrの対戦中チャットでキーイベントを制御するため
- 単一用途: Enterと日本語の変換確定による誤送信を防ぎ、Control+EnterまたはCommand+Enterで送信し、MovingではEnter長押しの高速移動を維持してSpace長押し後のゲス確定を防ぐ
- GeoGuessrの非公式拡張機能であることを説明文へ明記する

権限、外部通信、データ収集、プライバシーポリシーの内容が実装と一致することを、提出ごとに確認します。連絡先メールアドレスはDeveloper Dashboard上で管理し、リポジトリへは記載しません。

## ホームページ

案内サイトは[`browser-extensions-site`](https://github.com/geoguessrwaiwai-lab/browser-extensions-site)リポジトリで管理します。

- ホームページ: `https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/`
- プライバシーポリシー: `https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/privacy/`
- お問い合わせ: `https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/contact/`
