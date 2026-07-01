/**
 * テキストを「～ござる」調に変換する
 */
class GozaruConverter {
  constructor() {
    // 変換パターン（順序が重要）
    this.patterns = [
      // です/ます調（句点あり）
      { pattern: /です。/g, replacement: 'でござる。' },
      { pattern: /です！/g, replacement: 'でござる！' },
      { pattern: /です？/g, replacement: 'でござるか？' },
      { pattern: /ですか。/g, replacement: 'でござるか。' },
      { pattern: /ですか？/g, replacement: 'でござるか？' },
      { pattern: /ですね。/g, replacement: 'でござるな。' },
      { pattern: /ですね！/g, replacement: 'でござるな！' },
      { pattern: /ですよ。/g, replacement: 'でござるよ。' },
      { pattern: /ですよ！/g, replacement: 'でござるよ！' },
      
      { pattern: /ます。/g, replacement: 'まする。' },
      { pattern: /ます！/g, replacement: 'まする！' },
      { pattern: /ます？/g, replacement: 'まするか？' },
      { pattern: /ますか。/g, replacement: 'まするか。' },
      { pattern: /ますか？/g, replacement: 'まするか？' },
      { pattern: /ますね。/g, replacement: 'まするな。' },
      { pattern: /ますよ。/g, replacement: 'まするよ。' },
      
      { pattern: /ました。/g, replacement: 'ましてござった。' },
      { pattern: /ました！/g, replacement: 'ましてござった！' },
      { pattern: /ましたか。/g, replacement: 'ましてござったか。' },
      { pattern: /ましたか？/g, replacement: 'ましてござったか？' },
      { pattern: /ましたね。/g, replacement: 'ましてござったな。' },
      
      // だ/である調（句点あり）
      { pattern: /だ。/g, replacement: 'でござる。' },
      { pattern: /だ！/g, replacement: 'でござる！' },
      { pattern: /だね。/g, replacement: 'でござるな。' },
      { pattern: /だよ。/g, replacement: 'でござるよ。' },
      { pattern: /である。/g, replacement: 'でござる。' },
      { pattern: /であった。/g, replacement: 'でござった。' },
      
      // その他の語尾（句点あり）
      { pattern: /ください。/g, replacement: 'くだされ。' },
      { pattern: /ください！/g, replacement: 'くだされ！' },
      
      // です/ます調（句点なし・文末）
      { pattern: /です(?=\n|$|<)/g, replacement: 'でござる' },
      { pattern: /ですか(?=\n|$|<)/g, replacement: 'でござるか' },
      { pattern: /ですね(?=\n|$|<)/g, replacement: 'でござるな' },
      { pattern: /ですよ(?=\n|$|<)/g, replacement: 'でござるよ' },
      { pattern: /ます(?=\n|$|<)/g, replacement: 'まする' },
      { pattern: /ますか(?=\n|$|<)/g, replacement: 'まするか' },
      { pattern: /ますね(?=\n|$|<)/g, replacement: 'まするな' },
      { pattern: /ますよ(?=\n|$|<)/g, replacement: 'まするよ' },
      { pattern: /ました(?=\n|$|<)/g, replacement: 'ましてござった' },
      { pattern: /ましたか(?=\n|$|<)/g, replacement: 'ましてござったか' },
      { pattern: /ましたね(?=\n|$|<)/g, replacement: 'ましてござったな' },
      { pattern: /ません(?=\n|$|<)/g, replacement: 'ませぬ' },
      { pattern: /ませんか(?=\n|$|<)/g, replacement: 'ませぬか' },
      
      // だ/である調（句点なし・文末）
      { pattern: /だ(?=\n|$|<)/g, replacement: 'でござる' },
      { pattern: /だね(?=\n|$|<)/g, replacement: 'でござるな' },
      { pattern: /だよ(?=\n|$|<)/g, replacement: 'でござるよ' },
      { pattern: /である(?=\n|$|<)/g, replacement: 'でござる' },
      { pattern: /であった(?=\n|$|<)/g, replacement: 'でござった' },
      
      // その他の語尾（句点なし・文末）
      { pattern: /ください(?=\n|$|<)/g, replacement: 'くだされ' },
      
      // 挨拶・感謝（どこでも）
      { pattern: /ありがとうございます/g, replacement: 'かたじけないでござる' },
      { pattern: /ありがとう/g, replacement: 'かたじけない' },
      { pattern: /すみません/g, replacement: 'すまぬでござる' },
      { pattern: /ごめんなさい/g, replacement: 'すまぬでござる' },
      { pattern: /こんにちは/g, replacement: 'ご機嫌よう' },
      { pattern: /こんばんは/g, replacement: 'ご機嫌よう' },
      { pattern: /おはよう/g, replacement: 'ご機嫌よう' },
      { pattern: /さようなら/g, replacement: 'ごきげんよう' },
      
      // 一人称
      { pattern: /私は/g, replacement: '拙者は' },
      { pattern: /私が/g, replacement: '拙者が' },
      { pattern: /私の/g, replacement: '拙者の' },
      { pattern: /私を/g, replacement: '拙者を' },
      { pattern: /私に/g, replacement: '拙者に' },
      { pattern: /僕は/g, replacement: '拙者は' },
      { pattern: /僕が/g, replacement: '拙者が' },
      { pattern: /僕の/g, replacement: '拙者の' },
      { pattern: /僕を/g, replacement: '拙者を' },
      { pattern: /僕に/g, replacement: '拙者に' },
      
      // その他
      { pattern: /とても/g, replacement: 'いとも' },
      { pattern: /すごく/g, replacement: '誠に' },
      { pattern: /本当に/g, replacement: '誠に' },
      { pattern: /ちょっと/g, replacement: '少々' },
    ];
  }

  /**
   * テキストを変換する
   * @param {string} text - 変換元テキスト
   * @returns {string} 変換後テキスト
   */
  convert(text) {
    if (!text || typeof text !== 'string') {
      return text;
    }

    let result = text;
    for (const { pattern, replacement } of this.patterns) {
      result = result.replace(pattern, replacement);
    }
    
    return result;
  }
}

// グローバルに公開
window.gozaruConverter = new GozaruConverter();
