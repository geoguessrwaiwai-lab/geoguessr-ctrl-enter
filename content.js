(() => {
  "use strict";

  const SYNTHETIC_EVENTS = new WeakSet();
  const BLOCK_KEYUP_TARGETS = new WeakSet();
  const COMPOSING_TARGETS = new WeakSet();
  let enterStartedOutsideChat = false;
  let fastMovingWithEnter = false;
  let fastMovingWithSpace = false;

  /**
   * イベントの発生元が、提示されたGeoGuessrの対戦中チャット入力欄か判定する。
   * 通常の検索欄などを巻き込まないよう、inputの種類・属性・CSS Modulesの
   * クラス名と、チャットのルート要素内に存在することをすべて確認する。
   * placeholderは表示言語で変わるため、判定に使用しない。
   * 条件がすべて一致した場合だけtrueを返す。
   */
  function isChatInput(element) {
    return Boolean(
      element instanceof HTMLInputElement &&
      element.type === "text" &&
      element.matches(
        'input[type="text"][maxlength="100"]' +
          '[class*="chat-input_textInput__"]'
      ) &&
      element.closest('[class*="chat-input_root__"]')
    );
  }

  /**
   * 現在フォーカスされている要素が、Google Street Viewの移動矢印か判定する。
   * ビルドで変わり得るクラス名や表示言語で変わるaria-labelの値、フォーカス時に
   * 変化するfillには依存せず、提示されたDOMの要素種別と意味を表す属性を使う。
   * 条件がすべて一致した場合だけ対象要素を返す。
   */
  function getFocusedMoveArrow() {
    const element = document.activeElement;

    if (
      element instanceof SVGPathElement &&
      element.matches(
        'path[role="button"][tabindex="0"][pano][aria-label]'
      )
    ) {
      return element;
    }

    return null;
  }

  /**
   * Control+EnterまたはCommand+Enterを、GeoGuessrが本来認識するEnter送信へ
   * 置き換える。
   * 提示されたDOMには送信ボタンやformが存在しないため、対象の入力欄へ
   * Enterイベントを通知する。万一通知に失敗しても、例外をページ側へ
   * 伝播させず、GeoGuessr全体の操作を壊さない。
   */
  function sendMessage(input) {
    try {
      dispatchNativeEnter(input);
    } catch (_error) {
      // 拡張機能側の失敗でGeoGuessrの操作全体を壊さない。
    }
  }

  /**
   * GeoGuessr本来のEnter処理を呼び出すため、keydownとkeyupを順に生成する。
   * 生成したイベントはSYNTHETIC_EVENTSへ記録してから発火し、この拡張機能が
   * 自分で生成したEnterを再処理して無限ループになることを防ぐ。
   */
  function dispatchNativeEnter(input) {
    for (const type of ["keydown", "keyup"]) {
      const event = new KeyboardEvent(type, {
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        which: 13,
        bubbles: true,
        cancelable: true
      });

      SYNTHETIC_EVENTS.add(event);
      input.dispatchEvent(event);
    }
  }

  /**
   * Enterの初回keydownと長押しの反復keydownを、フォーカス中の移動矢印の
   * クリックへ置き換える。元のEnterはチャットを開かないよう別途遮断するため、
   * Google Street View側へ移動操作だけを通知する。
   */
  function activateMoveArrow(arrow) {
    try {
      const event = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        view: window
      });

      arrow.dispatchEvent(event);
    } catch (_error) {
      // 移動矢印の更新と重なっても、GeoGuessr全体の操作を壊さない。
    }
  }

  /**
   * キーボードイベントがEnterキーを表すか判定する。
   * 通常はevent.keyを使い、互換性のため非推奨のkeyCodeも補助的に確認する。
   */
  function isEnter(event) {
    return event.key === "Enter" || event.keyCode === 13;
  }

  /**
   * キーボードイベントがSpaceキーを表すか判定する。
   * 通常はevent.keyとevent.codeを使い、互換性のためkeyCodeも補助的に確認する。
   */
  function isSpace(event) {
    return (
      event.key === " " ||
      event.key === "Spacebar" ||
      event.code === "Space" ||
      event.keyCode === 32
    );
  }

  /**
   * 日本語IMEなどによる文字変換中か判定する。
   * event.isComposingを基本とし、IMEで使われるkeyCode 229と、
   * compositionstartからcompositionendまで記録した状態も補助的に確認する。
   */
  function isComposing(event, target) {
    return (
      event.isComposing ||
      event.keyCode === 229 ||
      COMPOSING_TARGETS.has(target)
    );
  }

  /**
   * GeoGuessr側のキーイベント処理へ、対象イベントが届かないようにする。
   * preserveDefaultがtrueの場合はブラウザの既定動作を残し、IMEの変換確定を
   * 妨げない。falseの場合は既定動作も止め、Enterによる送信を確実に防ぐ。
   */
  function stopPageHandlers(event, preserveDefault) {
    if (!preserveDefault) {
      event.preventDefault();
    }
    event.stopImmediatePropagation();
  }

  /**
   * keydown段階で、チャット欄のEnter操作を制御する。
   * 開いている入力欄が空の場合は、通常のEnterをページ側へ渡す。ただし、
   * チャットを開いたEnterの長押しで発生した反復イベントは連続開閉を防ぐため
   * ページ側へ渡さない。
   * IME変換中のEnterは変換確定だけを許可し、それ以外のEnterはページ側へ
   * 渡さない。ControlまたはCommandが押され、ShiftとOptionが押されていない
   * 場合に限り、1回だけ送信処理を呼ぶ。
   * 同じ物理キーのkeyupも遮断できるよう、対象入力欄をあわせて記録する。
   */
  function handleKeyDown(event) {
    if (isSpace(event)) {
      const focusedMoveArrow = getFocusedMoveArrow();
      const isPlainSpace =
        !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;

      // 移動矢印にフォーカスがある状態で押し始めたSpaceだけを記録する。
      // keydownと反復イベントは遮断せず、従来の高速移動をそのまま利用する。
      if (!event.repeat) {
        fastMovingWithSpace = Boolean(isPlainSpace && focusedMoveArrow);
      }

      return;
    }

    if (SYNTHETIC_EVENTS.has(event) || !isEnter(event)) {
      return;
    }

    const target = event.target;
    const focusedMoveArrow = getFocusedMoveArrow();
    const isPlainEnter =
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;

    // 移動矢印にフォーカスがある状態で始まったEnterは、物理キーを離すまで
    // チャットへ渡さない。反復keydownは移動矢印の連続クリックへ変換する。
    if (!event.repeat) {
      fastMovingWithEnter = Boolean(isPlainEnter && focusedMoveArrow);
    }

    if (fastMovingWithEnter) {
      stopPageHandlers(event, false);

      if (focusedMoveArrow) {
        activateMoveArrow(focusedMoveArrow);
      }

      return;
    }

    // チャットを閉じた状態で押されたEnterか記録する。GeoGuessrが最初の
    // keydownでチャットを開くことは妨げず、その後フォーカスが移った入力欄で
    // 発生する長押しの反復イベントとkeyupだけを遮断するために使う。
    if (!event.repeat) {
      enterStartedOutsideChat = !isChatInput(target);
    }

    if (!isChatInput(target)) {
      return;
    }

    if (target.value === "") {
      if (event.repeat && enterStartedOutsideChat) {
        BLOCK_KEYUP_TARGETS.add(target);
        stopPageHandlers(event, false);
      }
      return;
    }

    BLOCK_KEYUP_TARGETS.add(target);

    if (isComposing(event, target)) {
      stopPageHandlers(event, true);
      return;
    }

    const isSendShortcut =
      (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey;

    stopPageHandlers(event, false);

    if (isSendShortcut && !event.repeat) {
      sendMessage(target);
    }
  }

  /**
   * keydownで遮断したEnterに対応するkeyupも、GeoGuessr側へ届かないようにする。
   * これによりGeoGuessrがkeydownとkeyupのどちらで送信していても誤送信を防ぐ。
   * チャットを開いたkeydownはそのまま通し、対応するkeyupだけを遮断することで、
   * 同じキー操作によって直後にチャットが閉じることも防ぐ。
   * 処理後は対象入力欄の記録を削除し、次のキー操作へ状態を持ち越さない。
   */
  function handleKeyUp(event) {
    if (isSpace(event)) {
      const shouldBlockGuess = fastMovingWithSpace;
      fastMovingWithSpace = false;

      // 移動矢印から始まったSpaceのkeyupだけを遮断し、高速移動後の
      // ゲス確定を防ぐ。矢印にフォーカスせず押したSpaceには介入しない。
      if (shouldBlockGuess) {
        stopPageHandlers(event, false);
      }

      return;
    }

    if (SYNTHETIC_EVENTS.has(event) || !isEnter(event)) {
      return;
    }

    if (fastMovingWithEnter) {
      fastMovingWithEnter = false;
      enterStartedOutsideChat = false;
      stopPageHandlers(event, false);
      return;
    }

    const target = event.target;
    const shouldBlockAfterOpening =
      enterStartedOutsideChat && isChatInput(target);

    // keyupの対象にかかわらず、物理キー1回分の状態をここで必ず破棄する。
    enterStartedOutsideChat = false;

    if (
      !isChatInput(target) ||
      (!BLOCK_KEYUP_TARGETS.has(target) && !shouldBlockAfterOpening)
    ) {
      return;
    }

    BLOCK_KEYUP_TARGETS.delete(target);
    stopPageHandlers(event, isComposing(event, target));
  }

  /**
   * 対象チャット欄でIMEの文字変換が始まったことを記録する。
   * ブラウザやIMEによってisComposingの値やイベント順序が異なる場合でも、
   * 変換中のEnterを送信操作として扱わないための補助状態として利用する。
   */
  function handleCompositionStart(event) {
    if (isChatInput(event.target)) {
      COMPOSING_TARGETS.add(event.target);
    }
  }

  /**
   * IMEの文字変換が終了した入力欄を、変換中の記録から取り除く。
   * 対象外の要素で発生した場合もWeakSetの削除だけなので、ページへ影響しない。
   */
  function handleCompositionEnd(event) {
    COMPOSING_TARGETS.delete(event.target);
  }

  // document_startで登録し、ページ側より先にキャプチャ段階で処理する。
  window.addEventListener("compositionstart", handleCompositionStart, true);
  window.addEventListener("compositionend", handleCompositionEnd, true);
  window.addEventListener("keydown", handleKeyDown, true);
  window.addEventListener("keyup", handleKeyUp, true);
})();
