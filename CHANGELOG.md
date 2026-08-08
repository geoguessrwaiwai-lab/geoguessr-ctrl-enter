# 変更履歴

このプロジェクトの主な変更はこのファイルに記録します。バージョン番号は`manifest.json`に合わせます。

## [Unreleased]

## [1.0.3] - 2026-08-08

### Changed

- 案内サイトを共通の`browser-extensions-site`リポジトリへ移行
- Enterの長押しで対戦中チャットが連続して開閉しないように変更
- MovingモードでEnter長押しによる高速移動中にチャットを開かないように変更
- MovingモードでSpace長押しによる高速移動後にゲスが確定しないように変更
- Chrome Web Store掲載情報をリポジトリ内の文書として追加
- 行動規範を削除

## [1.0.2] - 2026-07-26

### Changed

- チャット入力欄の判定から、表示言語によって変わる`placeholder`条件を削除

## [1.0.1] - 2026-07-26

### Added

- GeoGuessrの対戦中チャットで、Enter単体による誤送信を防ぐChrome拡張機能
- Control+EnterまたはCommand+Enterによる送信
- 日本語の変換中のEnterを送信として扱わない制御
- プライバシーポリシー、案内サイト、開発・コントリビューション文書

[Unreleased]: https://github.com/geoguessrwaiwai-lab/geoguessr-ctrl-enter/compare/v1.0.3...HEAD
[1.0.3]: https://github.com/geoguessrwaiwai-lab/geoguessr-ctrl-enter/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/geoguessrwaiwai-lab/geoguessr-ctrl-enter/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/geoguessrwaiwai-lab/geoguessr-ctrl-enter/releases/tag/v1.0.1
