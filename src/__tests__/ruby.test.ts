import { describe, expect, it } from 'vitest';
import {
  ALL_QUESTIONS,
  LISTENING_MOCKS,
  LISTENING_SUBTYPE_INFOS,
  PARTS,
  QUESTION_SETS,
  READING_PASSAGES,
} from '../data';
import {
  BADGE_DEFINITIONS,
  getAnswerCheer,
  getHomeMascotSpeech,
  getLevelInfo,
} from '../utils/motivation';
import { computeStudySummary } from '../utils/stats';
import { createInitialStudyState } from '../utils/storage';
import {
  findUncoveredGrade4Kanji,
  GRADE_1_TO_3_KANJI,
  parseRubySegments,
  toRubySearchableText,
} from '../utils/ruby';

describe('Grade 3 ruby (furigana) engine', () => {
  it('has exactly 440 Grade 1-3 kanji', () => {
    expect(GRADE_1_TO_3_KANJI.size).toBe(440);
  });

  it('distinguishes context-sensitive readings accurately', () => {
    const rainStart = parseRubySegments('雨が降り始めた');
    expect(rainStart).toContainEqual({ type: 'ruby', base: '降', reading: 'ふ' });

    const getOff = parseRubySegments('電車を降りてください');
    expect(getOff).toContainEqual({ type: 'ruby', base: '降', reading: 'お' });

    const visit1 = parseRubySegments('日本を訪れる');
    expect(visit1).toContainEqual({ type: 'ruby', base: '訪', reading: 'おとず' });

    const visit2 = parseRubySegments('祖父母を訪ねる');
    expect(visit2).toContainEqual({ type: 'ruby', base: '訪', reading: 'たず' });

    const close1 = parseRubySegments('閉じる');
    expect(close1).toContainEqual({ type: 'ruby', base: '閉', reading: 'と' });

    const close2 = parseRubySegments('閉まります');
    expect(close2).toContainEqual({ type: 'ruby', base: '閉', reading: 'し' });

    const sit = parseRubySegments('そこに座っていた');
    expect(sit).toContainEqual({ type: 'ruby', base: '座', reading: 'すわ' });

    const orion = parseRubySegments('オリオン座だよ');
    expect(orion).toContainEqual({ type: 'ruby', base: '座', reading: 'ざ' });

    const bag = parseRubySegments('買い物袋を持参');
    expect(bag).toContainEqual({
      type: 'ruby',
      base: '買い物袋',
      reading: 'かいものぶくろ',
    });
  });

  it('supports hiragana search via toRubySearchableText', () => {
    expect(toRubySearchableText('図書館で本を借りる')).toContain('としょかん');
    expect(toRubySearchableText('図書館で本を借りる')).toContain('か');
  });

  it('covers 100% of Grade 4+ kanji across all 306 questions, 18 passages, parts, sets, and UI texts', () => {
    const missingEntries: string[] = [];

    const checkText = (label: string, text: string) => {
      const missing = findUncoveredGrade4Kanji(text);
      if (missing.length > 0) {
        missingEntries.push(`${label}: [${missing.join(', ')}] in "${text.slice(0, 40)}"`);
      }
    };

    for (const part of PARTS) {
      checkText(`part:${part.id}:label`, part.label);
      checkText(`part:${part.id}:short`, part.shortLabel);
      checkText(`part:${part.id}:sub`, part.subtitle);
      checkText(`part:${part.id}:desc`, part.description);
    }

    for (const bundle of QUESTION_SETS) {
      checkText(`set:${bundle.info.setNumber}:title`, bundle.info.title);
      checkText(`set:${bundle.info.setNumber}:sub`, bundle.info.subtitle);
    }

    for (const mock of LISTENING_MOCKS) {
      checkText(`lmock:${mock.mockNumber}:title`, mock.title);
      checkText(`lmock:${mock.mockNumber}:sub`, mock.subtitle);
    }

    for (const info of LISTENING_SUBTYPE_INFOS) {
      checkText(`lsub:${info.subType}:label`, info.label);
      checkText(`lsub:${info.subType}:short`, info.shortLabel);
      checkText(`lsub:${info.subType}:desc`, info.description);
    }

    for (const passage of READING_PASSAGES) {
      passage.translationParagraphs.forEach((p, idx) => {
        checkText(`passage:${passage.id}:tr:${idx}`, p);
      });
    }

    for (const q of ALL_QUESTIONS) {
      checkText(`${q.id}:category`, q.category);
      checkText(`${q.id}:translation`, q.translation);
      checkText(`${q.id}:explanation`, q.explanation);
      if (q.part === 'order') {
        checkText(`${q.id}:jpPrompt`, q.japanesePrompt);
      }
      for (const note of q.vocabNotes) {
        checkText(`${q.id}:vocab:${note.word}:meaning`, note.meaning);
        if (note.pos) {
          checkText(`${q.id}:vocab:${note.word}:pos`, note.pos);
        }
      }
    }

    const uiSamples = [
      '英検4級チャレンジ',
      '今日の目標（1日10問）',
      'きょうのスター目標（1日10問）',
      '総合正答率',
      '回別チャレンジ',
      '本番形式でまとめて解く',
      'にがて復習',
      '未解答・にがて優先',
      '重要単語メモ（タップで発音）',
      'リスニング英文スクリプト',
      '本文の根拠',
      '全文の和訳を見る',
      '全訳を隠す',
      '最長連続記録',
      '直近7日間の学習数',
      '回別の進捗・正答率',
      'パート別の正答率・進捗',
      '最近のチャレンジ履歴',
      'これまでの解答数・連続日数・履歴がすべて消去されます。よろしいですか？',
      'リセット確定',
      '音声の最後に続く最も適切な返答を選びましょう。',
      'お使いのブラウザは音声読み上げに非対応のため、スクリプトを表示しています',
      'パーフェクト！すごい集中力だよ！ふくまるも大よろこび！',
      'すばらしい！合格ラインにしっかり届いているよ！',
      '今の称号：「えいごたまご」（アイテム：たまごぼうし）',
      '新しいごほうびバッジをゲット！',
      getAnswerCheer(true, 1, 10),
      getAnswerCheer(true, 3, 14),
      getAnswerCheer(true, 5, 18),
      getAnswerCheer(false, 0, 3),
      getHomeMascotSpeech(
        computeStudySummary(createInitialStudyState(), ALL_QUESTIONS),
        getLevelInfo(0),
      ),
      ...BADGE_DEFINITIONS.flatMap((b) => [b.name, b.description]),
    ];
    uiSamples.forEach((txt, i) => checkText(`ui:${i}`, txt));

    expect(missingEntries).toEqual([]);
  });
});
