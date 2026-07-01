/**
 * コンテンツスクリプト - ページ内のテキストを「～ござる」調に変換
 */

// 変換済みノードを追跡（無限ループ防止）
const processedNodes = new WeakSet();

/**
 * テキストノードを変換
 */
function convertTextNode(node) {
  if (processedNodes.has(node)) {
    return;
  }
  
  const originalText = node.textContent;
  const convertedText = window.gozaruConverter.convert(originalText);
  
  if (originalText !== convertedText) {
    node.textContent = convertedText;
    processedNodes.add(node);
  }
}

/**
 * 指定された要素配下のテキストノードを変換
 */
function convertElement(element) {
  // スクリプト、スタイル、入力フィールドなどはスキップ
  const skipTags = ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'CODE', 'PRE'];
  
  if (skipTags.includes(element.tagName)) {
    return;
  }

  // テキストノードの場合
  if (element.nodeType === Node.TEXT_NODE) {
    convertTextNode(element);
    return;
  }

  // 要素ノードの場合、子ノードを再帰的に処理
  if (element.nodeType === Node.ELEMENT_NODE) {
    // contenteditable属性を持つ要素はスキップ
    if (element.isContentEditable) {
      return;
    }

    // プレースホルダーの変換
    if (element.placeholder) {
      element.placeholder = window.gozaruConverter.convert(element.placeholder);
    }

    // title属性の変換
    if (element.title) {
      element.title = window.gozaruConverter.convert(element.title);
    }

    // 子ノードを処理
    const childNodes = Array.from(element.childNodes);
    for (const child of childNodes) {
      convertElement(child);
    }
  }
}

/**
 * ページ全体を変換
 */
function convertPage() {
  convertElement(document.body);
}

/**
 * DOM変更を監視
 */
function observeDOM() {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      // 追加されたノードを変換
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
          convertElement(node);
        }
      }
      
      // テキスト変更を変換
      if (mutation.type === 'characterData' && mutation.target.nodeType === Node.TEXT_NODE) {
        if (!processedNodes.has(mutation.target)) {
          convertTextNode(mutation.target);
        }
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
}

/**
 * 初期化
 */
function init() {
  // 初回変換
  if (document.body) {
    convertPage();
    observeDOM();
  } else {
    // bodyが読み込まれるまで待機
    const observer = new MutationObserver(() => {
      if (document.body) {
        observer.disconnect();
        convertPage();
        observeDOM();
      }
    });
    observer.observe(document.documentElement, { childList: true });
  }
}

// 実行
init();

console.log('ござる変換が有効になったでござる！');
