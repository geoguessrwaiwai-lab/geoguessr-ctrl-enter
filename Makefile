SHELL := /bin/sh

VERSION := $(shell node -p "require('./manifest.json').version")
DIST_DIR := dist
PACKAGE := $(DIST_DIR)/geoguessr-ctrl-enter-$(VERSION).zip
UNPACKED_DIR := $(DIST_DIR)/geoguessr-ctrl-enter-unpacked
SOURCES := manifest.json content.js icon16.png icon32.png icon48.png icon128.png

.PHONY: package unpacked validate clean

# 構文と参照ファイルを検証してから、Chrome Web Store提出用ZIPを作成する。
package: validate $(PACKAGE)
	@echo "Created: $(PACKAGE)"

# ストア公開前にChromeから直接読み込めるフォルダを作成する。
unpacked: validate
	@rm -rf "$(UNPACKED_DIR)"
	@mkdir -p "$(UNPACKED_DIR)"
	@cp $(SOURCES) "$(UNPACKED_DIR)/"
	@echo "Created: $(UNPACKED_DIR)"

# JavaScript、manifest.json、必須ファイル、プライバシー上の不変条件を検証する。
validate:
	@node scripts/validate.mjs

# manifest.jsonからバージョンを取得し、ZIP直下へ必要なファイルだけを格納する。
$(PACKAGE): $(SOURCES)
	@mkdir -p "$(DIST_DIR)"
	@rm -f "$(PACKAGE)"
	@zip -j -q "$(PACKAGE)" $(SOURCES)

# 生成したZIPを削除する。
clean:
	@rm -rf "$(UNPACKED_DIR)"
	@rm -f "$(PACKAGE)"
