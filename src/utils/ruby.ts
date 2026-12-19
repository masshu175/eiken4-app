import { RUBY_DICTIONARY, type RubyRule } from '../data/rubyDictionary';

/**
 * 文部科学省 学習指導要領（現行）の小学1〜3年生配当漢字（440字）
 * 小1: 80字 / 小2: 160字 / 小3: 200字
 */
export const GRADE_1_KANJI =
  '一右雨円王音下火花貝学気九休玉金空月犬見五口校左三山子四糸字耳七車手十出女小上森人水正生青夕石赤千川先早草足村大男竹中虫町天田土二日入年白八百文木本名目立力林六';

export const GRADE_2_KANJI =
  '引羽雲園遠何科夏家歌画回会海絵外角楽活間丸岩顔汽記帰弓牛魚京強教近兄形計元言原戸古午後語工公広交光考行高黄合谷国黒今才細作算止市矢姉思紙寺自時室社弱首秋週春書少場色食心新親図数西声星晴切雪船線前組走多太体台地池知茶昼長鳥朝直通弟店点電刀冬当東答頭同道読内南肉馬売買麦半番父風分聞米歩母方北毎妹万明鳴毛門夜野友用曜来里理話';

export const GRADE_3_KANJI =
  '悪安暗医委意育員院飲運泳駅央横屋温化荷界開階寒感漢館岸起期客究急級宮球去橋業曲局銀区苦具君係軽血決研県庫湖向幸港号根祭皿仕死使始指歯詩次事持式実写者主守取酒受州拾終習集住重宿所暑助昭消商章勝乗植申身神真深進世整昔全相送想息速族他打対待代第題炭短談着注柱丁帳調追定庭笛鉄転都度投豆島湯登等動童農波配倍箱畑発反坂板皮悲美鼻筆氷表秒病品負部服福物平返勉放味命面問役薬由油有遊予羊洋葉陽様落流旅両緑礼列練路和';

export const GRADE_1_TO_3_KANJI = new Set<string>([
  ...GRADE_1_KANJI,
  ...GRADE_2_KANJI,
  ...GRADE_3_KANJI,
]);

export type RubySegment =
  | { type: 'text'; text: string }
  | { type: 'ruby'; base: string; reading: string };

const RULE_BUCKETS = new Map<string, RubyRule[]>();

for (const rule of RUBY_DICTIONARY) {
  const firstChar = rule[0][0];
  if (!firstChar) continue;
  let bucket = RULE_BUCKETS.get(firstChar);
  if (!bucket) {
    bucket = [];
    RULE_BUCKETS.set(firstChar, bucket);
  }
  bucket.push(rule);
}

for (const bucket of RULE_BUCKETS.values()) {
  bucket.sort((a, b) => b[0].length - a[0].length);
}

export function isKanjiChar(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return (code >= 0x4e00 && code <= 0x9fff) || ch === '々';
}

export function isGrade4OrHigherKanji(ch: string): boolean {
  return isKanjiChar(ch) && ch !== '々' && !GRADE_1_TO_3_KANJI.has(ch);
}

export function parseRubySegments(text: string): RubySegment[] {
  const segments: RubySegment[] = [];
  let plainBuffer = '';
  let i = 0;

  const flushPlain = () => {
    if (plainBuffer.length > 0) {
      segments.push({ type: 'text', text: plainBuffer });
      plainBuffer = '';
    }
  };

  while (i < text.length) {
    const ch = text[i];
    const bucket = RULE_BUCKETS.get(ch);
    let matchedRule: RubyRule | undefined;

    if (bucket) {
      for (const rule of bucket) {
        if (text.startsWith(rule[0], i)) {
          matchedRule = rule;
          break;
        }
      }
    }

    if (matchedRule) {
      flushPlain();
      const [pattern, reading, baseLen] = matchedRule;
      const consumeLen = baseLen ?? pattern.length;
      const base = text.slice(i, i + consumeLen);
      segments.push({ type: 'ruby', base, reading });
      i += consumeLen;
    } else {
      plainBuffer += ch;
      i += 1;
    }
  }

  flushPlain();
  return segments;
}

/**
 * テキストにルビ変換を適用したとき、ルビが付かないまま残る小4以上の漢字一覧を返す（テスト・検証用）
 */
export function findUncoveredGrade4Kanji(text: string): string[] {
  const segments = parseRubySegments(text);
  const missing = new Set<string>();
  for (const seg of segments) {
    if (seg.type !== 'text') continue;
    for (const ch of seg.text) {
      if (isGrade4OrHigherKanji(ch)) {
        missing.add(ch);
      }
    }
  }
  return [...missing];
}

/**
 * 検索用にルビのひらがな読みも含めた文字列を生成する
 */
export function toRubySearchableText(text: string): string {
  const segments = parseRubySegments(text);
  const readings = segments
    .map((seg) => (seg.type === 'ruby' ? seg.reading : seg.text))
    .join('');
  return `${text} ${readings}`.toLowerCase();
}
