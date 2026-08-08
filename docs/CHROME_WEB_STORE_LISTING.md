# Chrome Web Store 掲載情報

GeoGuessr Ctrl+Enter Chat `1.0.3` のChrome Web Store提出用情報です。

ホームページはCloudflare Workersで公開しています。

## 基本情報（日本語・デフォルト）

### 商品名

```text
GeoGuessr Ctrl+Enter Chat
```

### 概要

```text
対戦中チャットの誤送信を防ぎ、Movingの高速移動とControl／Command+Enter送信を両立します。
```

### 詳細な説明

```text
GeoGuessr Ctrl+Enter Chatは、GeoGuessrの対戦中チャットで、Enterや日本語の変換確定による意図しない送信を防ぐChrome拡張機能です。

チャット入力中はEnter単体で送信せず、Control+EnterまたはCommand+Enterでメッセージを送信します。日本語の変換中に押したEnterは変換確定だけに使われ、メッセージを送信しません。ShiftまたはOptionを含むEnterも送信操作として扱いません。

Movingモードでは、Street Viewの移動矢印にフォーカスを当ててEnterを長押しすると、チャットを開かず高速移動できます。Spaceを長押しして高速移動した場合は、キーを離したときにゲスが確定するのを防ぎます。移動矢印にフォーカスせずSpaceを押した場合は介入せず、GeoGuessr本来のゲス確定操作を利用できます。

外部通信、広告、分析ツール、Cookie、ストレージ、外部JavaScriptは使用しません。チャット本文やキーストロークは記録、保存、送信しません。キーイベント、チャット入力欄が空かどうか、現在フォーカスされている要素は、操作を判定するためページ内で一時的に処理するだけです。

本拡張機能は非公式であり、GeoGuessrまたはその運営会社との提携、承認、関係を示すものではありません。
```

### カテゴリと言語

- カテゴリ: `ツール`
- デフォルトの言語: `日本語`
- 成人向けコンテンツ: `なし`

## English listing

### Name

```text
GeoGuessr Ctrl+Enter Chat
```

### Summary

```text
Prevent accidental chat sends while preserving Moving fast travel and Control/Command+Enter sending.
```

### Detailed description

```text
GeoGuessr Ctrl+Enter Chat is a Chrome extension that prevents accidental messages caused by Enter or Japanese text conversion in GeoGuessr match chat.

While typing in chat, Enter alone does not send a message. Use Control+Enter or Command+Enter to send. Enter pressed during Japanese text conversion only confirms the conversion and does not send the message. Enter combined with Shift or Option is not treated as a send shortcut.

In Moving mode, focus a Street View movement arrow and hold Enter to fast travel without opening chat. When fast traveling with Space, releasing the key does not submit your guess. Space retains GeoGuessr's normal guess submission behavior when a movement arrow was not focused as the key press began.

The extension does not use external network requests, advertising, analytics tools, cookies, storage, or remote JavaScript. It does not log, store, or transmit chat messages or keystrokes. Key events, whether the chat field is empty, and the currently focused element are processed temporarily within the page only to determine the intended action.

This is an unofficial extension and is not affiliated with, endorsed by, or otherwise associated with GeoGuessr or its operators.
```

## URL

- Chrome Web Store: `https://chromewebstore.google.com/detail/lkemfhnkoiicmidagaajpcodidmjnbpm`
- ホームページ: `https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/`
- プライバシーポリシー: `https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/privacy/`
- 英語版ホームページ: `https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/en/`
- 英語版プライバシーポリシー: `https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/en/privacy/`
- サポート: `https://github.com/geoguessrwaiwai-lab/geoguessr-ctrl-enter/issues`

## プライバシーに関する取り組み

### 単一用途

```text
GeoGuessrの対戦中チャットでEnterと日本語の変換確定による誤送信を防ぎ、Control+EnterまたはCommand+Enterで送信できるようにし、MovingではEnter長押しの高速移動を維持してSpace長押し後の意図しないゲス確定を防ぐこと。
```

### Single purpose (English)

```text
Prevent accidental GeoGuessr match chat messages caused by Enter or Japanese text conversion, enable sending with Control+Enter or Command+Enter, preserve Enter fast travel in Moving mode, and prevent unintended guess submission after Space fast travel.
```

### サイトアクセスの理由

```text
本拡張機能はhttps://www.geoguessr.com/*でのみコンテンツスクリプトを実行します。対戦中チャット入力欄とMovingモードのStreet View移動矢印を検出し、EnterとSpaceのキーイベントを利用者の意図した送信または移動操作として処理するために必要です。チャット入力欄が空かどうかと現在のフォーカス要素はページ内で一時的に確認するだけで、チャット本文やキーストロークを収集、記録、保存、送信しません。
```

### Host access justification (English)

```text
The content script runs only on https://www.geoguessr.com/* so it can detect the match chat field and focused Street View movement arrows in Moving mode, then handle Enter and Space as the user-intended send or movement action. Whether the chat field is empty and the currently focused element are checked temporarily within the page. Chat text and keystrokes are not collected, logged, stored, or transmitted.
```

### 権限

- `permissions`: なし
- `host_permissions`: なし
- GeoGuessrへのアクセスは`content_scripts.matches`の`https://www.geoguessr.com/*`だけに限定

### リモートコード

- リモートコードを使用していますか: `いいえ`
- 説明: 外部JavaScript、WebAssembly、`eval`、動的コード取得を使用しません。実行コードは提出ZIPにすべて含まれます。

### データ利用

- 個人を特定できる情報: `収集しない`
- 健康情報: `収集しない`
- 財務・支払い情報: `収集しない`
- 認証情報: `収集しない`
- 個人的なコミュニケーション: `収集しない`
- 位置情報: `収集しない`
- ウェブ履歴: `収集しない`
- ユーザーのアクティビティ: `収集しない`
- ウェブサイトのコンテンツ: `収集しない`

キーイベント、チャット入力欄が空かどうか、現在のフォーカス要素は、送信と高速移動を判定するためページ内で一時的に処理します。チャット本文、キーストローク、移動先のpano属性を記録、保存、送信しません。Cookie、Web Storage、拡張機能ストレージは使用しません。

### 開示・認証項目

- データを販売または第三者へ転送する: `いいえ`
- 単一用途と無関係な目的でデータを使用する: `いいえ`
- 信用判断または融資目的でデータを使用する: `いいえ`
- ユーザーデータの取り扱い: `収集しない`

## グラフィックアセット

| 用途 | ファイル | サイズ | 状態 |
| --- | --- | --- | --- |
| ストアアイコン | `icon128.png` | 128×128 | 必須・準備済み |
| スクリーンショット | `store-assets/screenshot-chat-640x400.png` | 640×400 | 必須・準備済み |
| 小さいプロモーションタイル | `store-assets/small-promo-440x280.png` | 440×280 | 準備済み |
| マーキー画像 | なし | 1400×560 | 任意・未作成 |
| YouTube動画 | なし | URL | 任意・未登録 |

スクリーンショットは、Chrome Web Storeの掲載ガイドが認める640×400形式です。

## 提出ファイル

```text
dist/geoguessr-ctrl-enter-1.0.3.zip
```

ZIPには拡張機能の実行に必要なファイルだけが含まれ、ホームページやストア画像は含まれません。

## 公開設定の推奨値

- 公開範囲: `一般公開`
- 地域: `すべての地域`
- 価格: `無料`
- テスト手順: インストール後、GeoGuessrの対戦中チャットへ文字を入力し、Enter単体では送信されず、Control+EnterまたはCommand+Enterで送信されることを確認する。日本語の変換中にEnterを押した場合は変換だけが確定することを確認する。MovingモードでStreet Viewの移動矢印をクリックしてからEnterを長押しし、チャットが開かず高速移動することを確認する。同じ状態でSpaceを長押しし、キーを離してもゲスが確定しないことを確認する。移動矢印にフォーカスせず、マップへピンを置いた状態でSpaceを押すと従来どおりゲスが確定することを確認する

## 公式ガイド

- [掲載ページ作成のベストプラクティス](https://developer.chrome.com/docs/webstore/best-listing)
- [掲載情報の入力](https://developer.chrome.com/docs/webstore/cws-dashboard-listing)
- [Chrome Web Storeプログラムポリシー](https://developer.chrome.com/docs/webstore/program-policies/policies)
