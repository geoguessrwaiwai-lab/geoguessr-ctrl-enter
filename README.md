# GeoGuessr Ctrl+Enter Chat

[![CI](https://github.com/geoguessrwaiwai-lab/geoguessr-ctrl-enter/actions/workflows/ci.yml/badge.svg)](https://github.com/geoguessrwaiwai-lab/geoguessr-ctrl-enter/actions/workflows/ci.yml)

GeoGuessrの対戦中チャットで、日本語の変換確定やEnterキーによる誤送信を防ぐChrome拡張機能です。

Enter単体では送信せず、Control+EnterまたはCommand+Enterでメッセージを送信します。Movingモードでは、移動矢印にフォーカスを当てたEnter長押しによる高速移動をチャットに妨げられないようにし、Space長押し後のゲス確定を防ぎます。Manifest V3のローカル拡張機能として動作し、外部ライブラリやビルド処理は必要ありません。

本プロジェクトは非公式であり、GeoGuessrまたはその運営会社との提携、承認、関係を示すものではありません。

- [Chrome ウェブストアからインストール](https://chromewebstore.google.com/detail/lkemfhnkoiicmidagaajpcodidmjnbpm)
- [公式案内サイト](https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/)

## 動作イメージ

[![GeoGuessrの対戦中チャットでControl+Enterで送信する様子](store-assets/screenshot-chat-640x400.png)](https://app.geoguessr-waiwai.workers.dev/geoguessr-ctrl-enter/)

## 動作仕様

| 操作 | 動作 |
| --- | --- |
| Enter | 送信しない |
| Control+Enter | 送信する |
| Command+Enter | 送信する |
| Shift+Enter | 送信しない |
| Option+Enter | 送信しない |
| ShiftまたはOptionを含む送信操作 | 送信しない |
| 日本語の変換中のEnter | 変換確定だけを行い、送信しない |
| 開いている入力欄が空のときのEnter | 拡張機能は介入しない |
| チャットを閉じた状態でEnterを長押し | 1回だけ開き、反復入力では開閉しない |
| Movingモードで移動矢印にフォーカスを当ててEnterを長押し | チャットを開かず高速移動する |
| Movingモードで移動矢印にフォーカスを当ててSpaceを長押し | 高速移動し、キーを離してもゲスを確定しない |
| 移動矢印にフォーカスせずSpaceを押す | 従来どおりゲスを確定する |
| 文字入力などEnterとSpace以外のキー | 拡張機能は介入しない |

GeoGuessr内でも、対象の対戦中チャット入力欄とMovingモードの移動矢印以外には介入しません。

## 対象範囲

- 対象URL: `https://www.geoguessr.com/*`
- 実行タイミング: `document_start`
- 対象要素: GeoGuessrの対戦中チャットにある`input[type="text"]`
- 高速移動の対象要素: Movingモードでフォーカス中のStreet View移動矢印
- 外部サイトでは動作しない

チャット入力欄は、現在確認済みのDOMを前提として次の条件で判定しています。

```text
input[type="text"]
maxlength="100"
classに chat-input_textInput__ を含む
classに chat-input_root__ を含む祖先要素内に存在する
```

表示言語で変わる`placeholder`は判定に使用しません。推測によるキーワード判定やスコアリングも使用していません。GeoGuessrのDOM変更で動作しなくなった場合は、`content.js`の`isChatInput()`を実際のDOMに合わせて修正します。

移動矢印は、フォーカス中の`SVGPathElement`が`role="button"`、`tabindex="0"`、`pano`、`aria-label`を持つ場合だけ対象にします。生成クラス名、`fill`、表示言語で変わる`aria-label`の値には依存しません。

## 実装の要点

- `window`へキャプチャ段階の`keydown`と`keyup`リスナーを登録する
- GeoGuessrがどちらのイベントで送信していても、Enter単体が届かないようにする
- チャットを開いたEnterの反復`keydown`と対応する`keyup`を遮断し、長押しによる連続開閉を防ぐ
- Movingモードの移動矢印にフォーカスがある場合は、Enterの`keydown`を矢印のクリックへ変換する
- 移動矢印から始まったSpaceは`keydown`をそのまま通し、対応する`keyup`だけを遮断する
- 移動矢印は生成クラス名や表示言語に依存せず、フォーカス要素のSVGと意味を表す属性で判定する
- IME変換中は`preventDefault()`を呼ばず、ブラウザの変換確定処理を残す
- `event.isComposing`、`event.keyCode === 229`、`compositionstart`／`compositionend`を併用する
- Control+EnterまたはCommand+Enterでは、入力欄へ通常のEnterに近い人工イベントを通知する
- 人工イベントは`SYNTHETIC_EVENTS`へ記録し、拡張機能自身による再処理と無限ループを防ぐ
- 例外をページ側へ伝播させず、GeoGuessr本体の操作を壊しにくくする

提示されたチャットDOMには送信ボタンと`form`がないため、送信には人工的な`keydown`／`keyup`を使用しています。

## セキュリティとプライバシー

この拡張機能は次の制約を維持します。

- `permissions`と`host_permissions`を追加しない
- `content_scripts.matches`だけでGeoGuessrに限定する
- 外部通信を行わない
- `fetch`、`XMLHttpRequest`、`WebSocket`、`sendBeacon`を使用しない
- 外部JavaScript、CDN、WebAssemblyを使用しない
- `eval`、`new Function`、動的コード実行を使用しない
- Cookieやストレージを使用しない
- チャット本文やキー入力内容を読み取り、記録、保存、送信しない
- デバッグログへチャット内容を出力しない
- background、service worker、popup、optionsページを追加しない

キーイベントは送信操作を判定するためブラウザ内で一時的に処理しますが、キーストロークのロギングは行いません。

## ディレクトリ構成

```text
geoguessr-ctrl-enter/
├── .github/                      # CI、Issue・PRテンプレート
├── manifest.json                 # Manifest V3設定
├── content.js                    # チャットと高速移動のキーイベント制御
├── icon16.png                    # Chrome用アイコン
├── icon32.png
├── icon48.png
├── icon128.png
├── Makefile                      # 検証とZIP生成
├── README.md
├── AGENTS.md                     # AI Agent向けの作業指示
├── CONTRIBUTING.md               # Issue・PRの詳細ルール
├── SECURITY.md                   # 脆弱性の報告手順
├── CHANGELOG.md                  # バージョンごとの主な変更
├── LICENSE                       # MIT License
├── scripts/
│   └── validate.mjs              # ゼロ依存の自動検証
├── docs/
│   ├── CHROME_WEB_STORE_LISTING.md # Chrome Web Store掲載情報
│   └── MAINTAINING.md              # リリースと公開の運用手順
├── store-assets/                 # Chrome Web Storeへ個別登録する画像
│   ├── screenshot-chat-640x400.png
│   └── small-promo-440x280.png
└── dist/                         # 生成物。.gitignore対象
    ├── geoguessr-ctrl-enter-<version>.zip
    └── geoguessr-ctrl-enter-unpacked/ # ローカル読み込み用
```

`store-assets/`は拡張機能ZIPには含めません。案内サイトは[`browser-extensions-site`](https://github.com/geoguessrwaiwai-lab/browser-extensions-site)リポジトリで管理します。

## ローカルインストール

Chrome ウェブストアを使わず、パッケージ化されていない拡張機能としても利用できます。

### GitHubから利用する

1. [リポジトリのZIP](https://github.com/geoguessrwaiwai-lab/geoguessr-ctrl-enter/archive/refs/heads/main.zip)をダウンロードして展開する
2. Chromeで`chrome://extensions/`を開く
3. 「デベロッパー モード」を有効にする
4. 「パッケージ化されていない拡張機能を読み込む」を選ぶ
5. 展開してできた`geoguessr-ctrl-enter-main`フォルダを指定する
6. GeoGuessrのページを再読み込みする

ZIPファイルのままでは読み込めません。先に展開してください。

### 開発中のリポジトリから利用する

1. Chromeで`chrome://extensions/`を開く
2. 「デベロッパー モード」を有効にする
3. 「パッケージ化されていない拡張機能を読み込む」を選ぶ
4. このプロジェクトのルートディレクトリを指定する
5. GeoGuessrのページを再読み込みする

ソースを変更した場合、拡張機能を削除する必要はありません。`chrome://extensions/`で拡張機能の再読み込みボタンを押し、その後GeoGuessrのページを再読み込みします。

拡張機能に必要なファイルだけを含むフォルダを生成する場合は、次を実行します。

```bash
make unpacked
```

生成された`dist/geoguessr-ctrl-enter-unpacked`を手順4で指定します。

## 検証とパッケージ作成

Node.js、`make`、`zip`を使用します。npmやyarnによる依存関係のインストールは不要です。

### 構文と参照ファイルの検証

```bash
make validate
```

### Chrome ウェブストア提出用ZIP

```bash
make package
```

`manifest.json`の`version`を読み取り、次の形式で生成します。

```text
dist/geoguessr-ctrl-enter-<version>.zip
```

Chrome ウェブストアへ新しいバージョンを提出するときは、先に`manifest.json`の`version`を以前より大きい値へ更新します。

### 生成物の削除

```bash
make clean
```

## メンテナンス

Chrome ウェブストアへ入力する掲載情報は[`docs/CHROME_WEB_STORE_LISTING.md`](docs/CHROME_WEB_STORE_LISTING.md)、バージョン更新、GitHub Release、提出手順は[`docs/MAINTAINING.md`](docs/MAINTAINING.md)を参照してください。

## 動作確認

GeoGuessrの対戦中チャットで次を確認します。

1. 日本語の変換中にEnterを押しても送信されず、変換だけが確定する
2. Enter単体で送信されない
3. Control+Enterで送信される
4. Command+Enterで送信される
5. Shift+EnterとOption+Enterで送信されない
6. Spaceや通常の文字入力が影響を受けない
7. GeoGuessr内のほかの入力欄でEnterが通常どおり動作する
8. Movingモードで移動矢印をクリックしてEnterを長押しすると、チャットが開かず高速移動する
9. Movingモードで移動矢印をクリックしてSpaceを長押しすると、キーを離してもゲスが確定しない
10. 移動矢印にフォーカスせずSpaceを押すと、従来どおりゲスが確定する

## コントリビューション

不具合報告、改善案、質問のIssueや、修正のPull Requestを歓迎します。小さな文言修正や明らかな不具合修正は、Issueを作成せずにPull Requestを送っても構いません。

簡単なルールは次のとおりです。

- 同じ内容のIssueがないか、作成前に検索する
- 不具合は再現手順、環境、期待した動作、実際の動作を記載する
- スクリーンショットやログに個人情報を含めない
- 1つのPull Requestを1つの目的に絞り、`make validate`を実行する
- 大きな仕様変更、権限、外部通信、データ収集に関わる変更は実装前にIssueで相談する

詳細は[`CONTRIBUTING.md`](CONTRIBUTING.md)を参照してください。セキュリティ上の問題は公開Issueに書かず、[`SECURITY.md`](SECURITY.md)の手順で報告してください。

## ライセンス

このプロジェクトは[MIT License](LICENSE)で公開しています。

## お問い合わせ

X: [@geo_waiwai](https://x.com/geo_waiwai)
