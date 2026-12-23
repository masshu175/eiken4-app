import type { ListeningMockBundle } from '../../types/quiz';

export const LISTENING_MOCK_1: ListeningMockBundle = {
  mockNumber: 1,
  title: 'リスニング模試 第1回',
  subtitle: '学校・友だち・毎日のできごと（本番30問）',
  questions: [
    // =========================================================
    // 第1部：会話の応答選択（3択 × 10問）
    // =========================================================
    {
      id: 'lm1_p1_01',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Oh no! I forgot my eraser at home.' },
        { speaker: 'B', text: 'Don’t worry. I have two in my pencil case.' },
        { speaker: 'A', text: 'Really? Can I borrow one for this math test?' },
      ],
      choices: [
        'I like math very much.',
        'Sure. Here you go.',
        'It is on the second floor.',
      ],
      correctIndex: 1,
      audioSentence: 'Sure. Here you go.',
      translation:
        'A「あ、大変！消しゴムを家に忘れちゃった。」 B「だいじょうぶ。筆箱に2つ入っているよ。」 A「本当？この算数のテストの間、1つ借りてもいい？」 → 正解「いいよ。はい、どうぞ。」',
      explanation:
        '「Can I borrow one?（1つ借りてもいい？）」とたのまれたので、「Sure. Here you go.（いいよ、はいどうぞ）」と返すのがぴったりです。',
      vocabNotes: [
        { word: 'forget', meaning: '忘れる（過去形：forgot）', pos: '動詞' },
        { word: 'borrow', meaning: '借りる', pos: '動詞' },
        { word: 'Here you go.', meaning: 'はい、どうぞ。', pos: '会話表現' },
      ],
    },
    {
      id: 'lm1_p1_02',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Cool bike, Kota! Is it new?' },
        { speaker: 'B', text: 'Yes! My dad bought it for my birthday last week.' },
        { speaker: 'A', text: 'Nice! What color was your old bike?' },
      ],
      choices: [
        'It was yellow.',
        'I ride it every morning.',
        'My birthday is in May.',
      ],
      correctIndex: 0,
      audioSentence: 'It was yellow.',
      translation:
        'A「かっこいい自転車だね、コウタ！新しいの？」 B「うん！先週の誕生日に、お父さんが買ってくれたんだ。」 A「いいね！前の自転車は何色だったの？」 → 正解「黄色だったよ。」',
      explanation:
        '「What color was your old bike?（前の自転車は何色だった？）」と色を聞いているので、「It was yellow.（黄色だったよ）」が正解です。',
      vocabNotes: [
        { word: 'bought', meaning: '買った（buyの過去形）', pos: '動詞' },
        { word: 'What color ～?', meaning: '何色〜？', pos: '疑問詞' },
      ],
    },
    {
      id: 'lm1_p1_03',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'I am so hungry! What is for school lunch today?' },
        { speaker: 'B', text: 'We have curry and rice, and fruit salad.' },
        { speaker: 'A', text: 'Yay! Curry is my favorite food.' },
      ],
      choices: [
        'It is twelve o’clock.',
        'I ate breakfast at seven.',
        'Mine, too! Let’s wash our hands first.',
      ],
      correctIndex: 2,
      audioSentence: 'Mine, too! Let’s wash our hands first.',
      translation:
        'A「すごくおなかがすいたよ！今日の給食は何？」 B「カレーライスとフルーツサラダだよ。」 A「やったー！カレーは一番好きな食べ物なんだ。」 → 正解「わたしも！まずは手を洗おう。」',
      explanation:
        '「カレーが一番好き！」という友だちの言葉に、「Mine, too!（わたしもだよ！）」と気持ちを合わせて「まず手を洗おう」と続けるのが自然です。',
      vocabNotes: [
        { word: 'school lunch', meaning: '給食', pos: '名詞' },
        { word: 'favorite', meaning: '一番好きな', pos: '形容詞' },
        { word: 'Mine, too.', meaning: 'わたしの（好きなもの）もそうだよ。', pos: '会話表現' },
      ],
    },
    {
      id: 'lm1_p1_04',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Are we going to play catch at the park tomorrow?' },
        { speaker: 'B', text: 'I hope so, but it may rain in the afternoon.' },
        { speaker: 'A', text: 'Then how about going in the morning?' },
      ],
      choices: [
        'I went there last Sunday.',
        'That’s a great idea. Let’s meet at nine.',
        'No, I don’t have an umbrella.',
      ],
      correctIndex: 1,
      audioSentence: 'That’s a great idea. Let’s meet at nine.',
      translation:
        'A「明日、公園でキャッチボールをする？」 B「そうしたいけど、午後は雨がふるかもしれないよ。」 A「じゃあ、午前中に行くのはどう？」 → 正解「いい考えだね。9時に会おう。」',
      explanation:
        '「how about going in the morning?（午前中に行くのはどう？）」という提案に、「That’s a great idea.（いい考えだね）」とさんせいしています。',
      vocabNotes: [
        { word: 'in the afternoon', meaning: '午後に', pos: '句' },
        { word: 'How about ～?', meaning: '〜はどうですか？', pos: '会話表現' },
      ],
    },
    {
      id: 'lm1_p1_05',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Excuse me, Ms. Sato. Did anyone find a red pencil case?' },
        { speaker: 'B', text: 'Let me check my desk. Oh, is this yours?' },
        { speaker: 'A', text: 'Yes, it is! Thank you so much.' },
      ],
      choices: [
        'You’re welcome. Be careful next time.',
        'Yes, it is red and small.',
        'I will buy a new one.',
      ],
      correctIndex: 0,
      audioSentence: 'You’re welcome. Be careful next time.',
      translation:
        'A「すみません、佐藤先生。だれか赤い筆箱を見つけませんでしたか？」 B「机を見てみるね。あ、これはあなたの？」 A「はい、そうです！本当にありがとうございます。」 → 正解「どういたしまして。次は気をつけてね。」',
      explanation:
        '「Thank you so much.（ありがとう）」と言われたときの返事は、「You’re welcome.（どういたしまして）」がぴったりです。',
      vocabNotes: [
        { word: 'anyone', meaning: 'だれか', pos: '代名詞' },
        { word: 'be careful', meaning: '気をつける', pos: '熟語' },
      ],
    },
    {
      id: 'lm1_p1_06',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'We have an English quiz on Friday, right?' },
        { speaker: 'B', text: 'Yes, we have to learn twenty new words.' },
        { speaker: 'A', text: 'Do you want to study at the library after school?' },
      ],
      choices: [
        'I have twenty books.',
        'Friday is my favorite day.',
        'Sure, I’d love to!',
      ],
      correctIndex: 2,
      audioSentence: 'Sure, I’d love to!',
      translation:
        'A「金曜日に英語の小テストがあるよね？」 B「うん、新しい単語を20個おぼえないといけないよ。」 A「放課後、図書館でいっしょに勉強しない？」 → 正解「もちろん、ぜひ！」',
      explanation:
        '「Do you want to ～?（いっしょに〜しない？）」とさそわれたので、「Sure, I’d love to!（もちろん、ぜひ！）」と元気に答えるのが自然です。',
      vocabNotes: [
        { word: 'quiz', meaning: '小テスト、クイズ', pos: '名詞' },
        { word: 'after school', meaning: '放課後に', pos: '句' },
        { word: 'I’d love to.', meaning: 'ぜひそうしたいです。', pos: '会話表現' },
      ],
    },
    {
      id: 'lm1_p1_07',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Look at this photo, Emma. This is my dog, Mochi.' },
        { speaker: 'B', text: 'Oh, he is so cute! How old is he?' },
        { speaker: 'A', text: 'He is only six months old, and he loves to run.' },
      ],
      choices: [
        'I ran to the station.',
        'I want to meet him someday!',
        'No, I don’t like photos.',
      ],
      correctIndex: 1,
      audioSentence: 'I want to meet him someday!',
      translation:
        'A「この写真を見て、エマ。わたしの犬のモチだよ。」 B「わあ、とってもかわいいね！何さいなの？」 A「まだ生後6か月で、走るのが大好きなんだ。」 → 正解「いつか会ってみたいな！」',
      explanation:
        'かわいい犬の写真を見て話を聞いたあとの返事として、「I want to meet him someday!（いつか会ってみたいな！）」が一番自然です。',
      vocabNotes: [
        { word: 'month', meaning: '月、か月', pos: '名詞' },
        { word: 'someday', meaning: 'いつか', pos: '副詞' },
      ],
    },
    {
      id: 'lm1_p1_08',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'You came to school very early today, Daiki.' },
        { speaker: 'B', text: 'Yeah, my mom drove me because it was raining.' },
        { speaker: 'A', text: 'How do you usually come to school?' },
      ],
      choices: [
        'I usually walk with my brother.',
        'My school is very big.',
        'I came home at five.',
      ],
      correctIndex: 0,
      audioSentence: 'I usually walk with my brother.',
      translation:
        'A「ダイキ、今日はすごく早く学校に来たね。」 B「うん、雨がふっていたから、お母さんが車で送ってくれたんだ。」 A「いつもはどうやって学校に来ているの？」 → 正解「いつもはお兄ちゃん（弟）と歩いて来るよ。」',
      explanation:
        '「How do you usually come to school?（いつもどうやって学校に来るの？）」という質問に、walk（歩いて来る）と方法を答えている選択肢が正解です。',
      vocabNotes: [
        { word: 'drove', meaning: '車で送った、運転した（driveの過去形）', pos: '動詞' },
        { word: 'usually', meaning: 'たいてい、いつも', pos: '副詞' },
      ],
    },
    {
      id: 'lm1_p1_09',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Yuna, did you finish the science homework already?' },
        { speaker: 'B', text: 'Yes, I did it before dinner yesterday.' },
        { speaker: 'A', text: 'Question five is really hard. Could you help me with it?' },
      ],
      choices: [
        'Dinner was delicious.',
        'There are five classrooms.',
        'Of course. Let’s look at it together.',
      ],
      correctIndex: 2,
      audioSentence: 'Of course. Let’s look at it together.',
      translation:
        'A「ユナ、もう理科の宿題は終わった？」 B「うん、昨日の夕ごはんの前にやったよ。」 A「5番の問題がすごくむずかしいんだ。手伝ってくれる？」 → 正解「もちろん。いっしょに見てみよう。」',
      explanation:
        '「Could you help me with it?（手伝ってくれる？）」とたのまれたので、「Of course.（もちろん）」と答えているものが正解です。',
      vocabNotes: [
        { word: 'finish', meaning: '終える', pos: '動詞' },
        { word: 'hard', meaning: 'むずかしい', pos: '形容詞' },
        { word: 'Of course.', meaning: 'もちろん。', pos: '会話表現' },
      ],
    },
    {
      id: 'lm1_p1_10',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'That was a wonderful song, Hana! You play the piano so well.' },
        { speaker: 'B', text: 'Thank you. I practice for an hour every evening.' },
        { speaker: 'A', text: 'Wow! When did you start playing the piano?' },
      ],
      choices: [
        'In the music room.',
        'When I was six years old.',
        'I like singing songs, too.',
      ],
      correctIndex: 1,
      audioSentence: 'When I was six years old.',
      translation:
        'A「すてきな曲だったよ、ハナ！ピアノがすごく上手だね。」 B「ありがとう。毎晩1時間練習しているの。」 A「すごい！いつピアノを始めたの？」 → 正解「6さいのときだよ。」',
      explanation:
        '「When did you start ～?（いつ始めたの？）」と時期を聞いているので、「When I was six years old.（6さいのとき）」と答えるのが正解です。',
      vocabNotes: [
        { word: 'wonderful', meaning: 'すばらしい、すてきな', pos: '形容詞' },
        { word: 'practice', meaning: '練習する', pos: '動詞' },
      ],
    },

    // =========================================================
    // 第2部：会話の内容質問（4択 × 10問）
    // =========================================================
    {
      id: 'lm1_p2_01',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Hey, Ren. What time does soccer practice start tomorrow?' },
        { speaker: 'B', text: 'Usually at nine, but our coach said eight thirty tomorrow.' },
        { speaker: 'A', text: 'Oh, really? Then I should leave home at eight.' },
        { speaker: 'B', text: 'Me, too. Let’s not be late!' },
        { speaker: 'Question', text: 'What time will soccer practice start tomorrow?' },
      ],
      questionText: 'What time will soccer practice start tomorrow?',
      choices: ['At 8:00.', 'At 8:15.', 'At 8:30.', 'At 9:00.'],
      correctIndex: 2,
      audioSentence: 'Usually at nine, but our coach said eight thirty tomorrow.',
      translation:
        'A「ねえレン。明日のサッカーの練習は何時に始まるの？」 B「いつもは9時だけど、コーチが明日は8時30分だって言っていたよ。」 A「え、本当？じゃあ8時に家を出ないとね。」 B「ぼくも。おくれないようにしよう！」 質問：明日のサッカーの練習は何時に始まりますか？',
      explanation:
        'いつもは9時（nine）、家を出るのは8時（eight）ですが、明日の練習開始は「eight thirty（8時30分）」と言っています。時間の聞き分けがポイントです。',
      vocabNotes: [
        { word: 'coach', meaning: 'コーチ、指導者', pos: '名詞' },
        { word: 'leave home', meaning: '家を出発する', pos: '熟語' },
        { word: 'be late', meaning: 'おくれる、ちこくする', pos: '熟語' },
      ],
    },
    {
      id: 'lm1_p2_02',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Mom, I can’t find my water bottle. Did you see it in the kitchen?' },
        { speaker: 'B', text: 'No, I didn’t. Maybe you left it in the living room.' },
        { speaker: 'A', text: 'Wait... I drank water by the front door before I came in. Oh, here it is!' },
        { speaker: 'B', text: 'Good! Put it in your bag right now.' },
        { speaker: 'Question', text: 'Where did the boy find his water bottle?' },
      ],
      questionText: 'Where did the boy find his water bottle?',
      choices: [
        'By the front door.',
        'In the kitchen.',
        'In the living room.',
        'In his bag.',
      ],
      correctIndex: 0,
      audioSentence: 'I drank water by the front door before I came in. Oh, here it is!',
      translation:
        'A「お母さん、水とうが見つからないよ。キッチンで見なかった？」 B「ううん、見なかったわ。リビングに置き忘れたんじゃない？」 A「待って…家に入る前にげんかんのドアのそばで水を飲んだんだ。あ、ここにあった！」 B「よかった！今すぐかばんに入れなさいね。」 質問：男の子はどこで水とうを見つけましたか？',
      explanation:
        'キッチンやリビングにはなく、「by the front door（げんかんのドアのそば）」で「here it is!（ここにあった！）」と言っているので、そこが正解です。',
      vocabNotes: [
        { word: 'water bottle', meaning: '水とう', pos: '名詞' },
        { word: 'front door', meaning: 'げんかんのドア', pos: '名詞' },
      ],
    },
    {
      id: 'lm1_p2_03',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Are you ready for art class tomorrow, Mei?' },
        { speaker: 'B', text: 'Almost. I packed my brushes and paints. Do we need scissors?' },
        { speaker: 'A', text: 'No, Mr. Tanaka said we don’t need scissors this time, but please bring an old towel.' },
        { speaker: 'B', text: 'Oh, thanks for telling me! I will put one in my bag tonight.' },
        { speaker: 'Question', text: 'What does Mei need to bring to art class?' },
      ],
      questionText: 'What does Mei need to bring to art class?',
      choices: [
        'A pair of scissors.',
        'A new sketchbook.',
        'Colored paper.',
        'An old towel.',
      ],
      correctIndex: 3,
      audioSentence: 'Mr. Tanaka said we don’t need scissors this time, but please bring an old towel.',
      translation:
        'A「メイ、明日の美術の授業の準備はできた？」 B「もうすぐ。筆と絵の具は入れたよ。はさみはいるかな？」 A「ううん、田中先生が今回ははさみはいらないけど、古いタオルを持ってきてねって言っていたよ。」 B「あ、教えてくれてありがとう！今夜かばんに入れておくね。」 質問：メイは美術の授業に何を持っていく必要がありますか？',
      explanation:
        'はさみはいらない（don’t need scissors）けれど、「an old towel（古いタオル）」を持ってきてと言っています。',
      vocabNotes: [
        { word: 'scissors', meaning: 'はさみ', pos: '名詞' },
        { word: 'need', meaning: '〜を必要とする', pos: '動詞' },
        { word: 'towel', meaning: 'タオル', pos: '名詞' },
      ],
    },
    {
      id: 'lm1_p2_04',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Can we play video games after school on Tuesday, Leo?' },
        { speaker: 'B', text: 'Sorry, I have swimming class every Tuesday. How about Wednesday?' },
        { speaker: 'A', text: 'I have to go to the dentist on Wednesday. Is Thursday okay?' },
        { speaker: 'B', text: 'Thursday is great! Come to my house at four.' },
        { speaker: 'Question', text: 'On which day will the two friends play video games?' },
      ],
      questionText: 'On which day will the two friends play video games?',
      choices: ['On Tuesday.', 'On Thursday.', 'On Wednesday.', 'On Friday.'],
      correctIndex: 1,
      audioSentence: 'Thursday is great! Come to my house at four.',
      translation:
        'A「レオ、火曜日の放課後にテレビゲームをして遊べる？」 B「ごめん、毎週火曜日は水泳教室があるんだ。水曜日はどう？」 A「水曜日は歯医者さんに行かないといけないんだ。木曜日はだいじょうぶ？」 B「木曜日はいいね！4時にぼくの家に来てよ。」 質問：2人の友だちは何曜日にテレビゲームをしますか？',
      explanation:
        '火曜日（Tuesday）は水泳、水曜日（Wednesday）は歯医者でだめなので、2人が遊ぶことにしたのは「Thursday（木曜日）」です。',
      vocabNotes: [
        { word: 'dentist', meaning: '歯医者', pos: '名詞' },
        { word: 'have to ～', meaning: '〜しなければならない', pos: '助動詞' },
      ],
    },
    {
      id: 'lm1_p2_05',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Welcome! How can I help you today?' },
        { speaker: 'B', text: 'How much are these apple muffins?' },
        { speaker: 'A', text: 'One muffin is one hundred fifty yen. If you buy three, it is four hundred yen.' },
        { speaker: 'B', text: 'Great! I will take three muffins for my family.' },
        { speaker: 'Question', text: 'How much will the girl pay?' },
      ],
      questionText: 'How much will the girl pay?',
      choices: ['150 yen.', '300 yen.', '400 yen.', '450 yen.'],
      correctIndex: 2,
      audioSentence: 'If you buy three, it is four hundred yen.',
      translation:
        'A「いらっしゃいませ！今日はどのようなご用件ですか？」 B「このリンゴのマフィンはいくらですか？」 A「1個150円です。3個買うと400円になります。」 B「いいですね！家族のために3個ください。」 質問：女の子はいくら払いますか？',
      explanation:
        '1個150円ですが、「3個買うと400円（four hundred yen）」になるお得なセットを3個買うと言っているので、400円が正解です。',
      vocabNotes: [
        { word: 'if', meaning: 'もし〜なら', pos: '接続詞' },
        { word: 'pay', meaning: '（お金を）払う', pos: '動詞' },
      ],
    },
    {
      id: 'lm1_p2_06',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'What are you going to do this Sunday, Aoi?' },
        { speaker: 'B', text: 'I wanted to go hiking with my dad, but he has to work.' },
        { speaker: 'A', text: 'That’s too bad. So what will you do instead?' },
        { speaker: 'B', text: 'I am going to bake cookies with my grandma at her house.' },
        { speaker: 'Question', text: 'What is Aoi going to do this Sunday?' },
      ],
      questionText: 'What is Aoi going to do this Sunday?',
      choices: [
        'Bake cookies with her grandma.',
        'Go hiking with her dad.',
        'Help her dad at work.',
        'Buy cookies at a shop.',
      ],
      correctIndex: 0,
      audioSentence: 'I am going to bake cookies with my grandma at her house.',
      translation:
        'A「アオイ、今度の日曜日は何をする予定？」 B「お父さんとハイキングに行きたかったんだけど、お仕事になっちゃったの。」 A「それは残念だね。じゃあ、かわりに何をするの？」 B「おばあちゃんの家で、おばあちゃんといっしょにクッキーを焼くつもりだよ。」 質問：アオイは今度の日曜日に何をする予定ですか？',
      explanation:
        'ハイキングは行けなくなったので、かわりに「bake cookies with my grandma（おばあちゃんとクッキーを焼く）」と言っています。',
      vocabNotes: [
        { word: 'instead', meaning: 'そのかわりに', pos: '副詞' },
        { word: 'bake', meaning: '（クッキーやパンを）焼く', pos: '動詞' },
      ],
    },
    {
      id: 'lm1_p2_07',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'You look very sleepy today, Haruto. Did you play games late last night?' },
        { speaker: 'B', text: 'No, I went to bed at ten.' },
        { speaker: 'A', text: 'Then why are you so tired?' },
        { speaker: 'B', text: 'My baby sister cried a lot last night, so I couldn’t sleep well.' },
        { speaker: 'Question', text: 'Why is Haruto sleepy today?' },
      ],
      questionText: 'Why is Haruto sleepy today?',
      choices: [
        'Because he played games late.',
        'Because he studied for a test.',
        'Because he went to bed at midnight.',
        'Because his baby sister cried last night.',
      ],
      correctIndex: 3,
      audioSentence: 'My baby sister cried a lot last night, so I couldn’t sleep well.',
      translation:
        'A「ハルト、今日はすごくねむそうだね。きのうの夜、おそくまでゲームをしたの？」 B「ううん、10時にねたよ。」 A「じゃあ、どうしてそんなにつかれているの？」 B「きのうの夜、赤ちゃんの妹がたくさん泣いたから、よくねむれなかったんだ。」 質問：ハルトはなぜ今日ねむいのですか？',
      explanation:
        'ゲームをしたのではなく、「My baby sister cried a lot last night（きのうの夜、赤ちゃんの妹がたくさん泣いた）」ことが理由です。',
      vocabNotes: [
        { word: 'sleepy', meaning: 'ねむい', pos: '形容詞' },
        { word: 'cry', meaning: '泣く（過去形：cried）', pos: '動詞' },
        { word: 'couldn’t', meaning: '〜できなかった', pos: '助動詞' },
      ],
    },
    {
      id: 'lm1_p2_08',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Your sandwich looks delicious, Sara! Did your mom make it?' },
        { speaker: 'B', text: 'No, she left for work early today. My older brother made it for me.' },
        { speaker: 'A', text: 'Wow, he is a great cook! Does he cook dinner, too?' },
        { speaker: 'B', text: 'Sometimes! Usually my dad cooks dinner.' },
        { speaker: 'Question', text: 'Who made Sara’s sandwich?' },
      ],
      questionText: 'Who made Sara’s sandwich?',
      choices: [
        'Her mother.',
        'Her older brother.',
        'Her father.',
        'Sara herself.',
      ],
      correctIndex: 1,
      audioSentence: 'My older brother made it for me.',
      translation:
        'A「サラ、サンドイッチおいしそうだね！お母さんが作ったの？」 B「ううん、今日は早くお仕事に出かけたんだ。お兄ちゃんが作ってくれたんだよ。」 A「すごい、料理が上手なんだね！夕ごはんも作るの？」 B「ときどきね！いつもはお父さんが夕ごはんを作るよ。」 質問：だれがサラのサンドイッチを作りましたか？',
      explanation:
        'お母さんやお父さんの名前も出てきますが、サンドイッチを作ったのは「My older brother（お兄ちゃん）」とはっきり言っています。',
      vocabNotes: [
        { word: 'delicious', meaning: 'おいしい', pos: '形容詞' },
        { word: 'older brother', meaning: '兄、お兄ちゃん', pos: '名詞' },
        { word: 'sometimes', meaning: 'ときどき', pos: '副詞' },
      ],
    },
    {
      id: 'lm1_p2_09',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Did you borrow many books from the library, Taro?' },
        { speaker: 'B', text: 'Yes! I borrowed five books. Two are history books, and three are science books.' },
        { speaker: 'A', text: 'That’s a lot! Can you finish them in one week?' },
        { speaker: 'B', text: 'Actually, we can keep them for two weeks.' },
        { speaker: 'Question', text: 'How many science books did Taro borrow?' },
      ],
      questionText: 'How many science books did Taro borrow?',
      choices: ['Two.', 'Five.', 'Three.', 'One.'],
      correctIndex: 2,
      audioSentence: 'Two are history books, and three are science books.',
      translation:
        'A「タロウ、図書館で本をたくさん借りたの？」 B「うん！5冊借りたよ。2冊は歴史の本で、3冊は科学の本なんだ。」 A「多いね！1週間で読み終えられる？」 B「じつは、2週間借りておけるんだよ。」 質問：タロウは科学の本を何冊借りましたか？',
      explanation:
        '全部で5冊のうち、歴史が2冊、科学の本（science books）は「three（3冊）」と言っています。聞かれている本の種類に気をつけましょう。',
      vocabNotes: [
        { word: 'history', meaning: '歴史', pos: '名詞' },
        { word: 'science', meaning: '科学、理科', pos: '名詞' },
        { word: 'keep', meaning: '持っておく、借りておく', pos: '動詞' },
      ],
    },
    {
      id: 'lm1_p2_10',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Which club do you want to join next month, Kanna?' },
        { speaker: 'B', text: 'I like tennis, but I also want to try the cooking club.' },
        { speaker: 'A', text: 'The cooking club meets on Mondays and makes yummy snacks!' },
        { speaker: 'B', text: 'Really? Then I will join the cooking club!' },
        { speaker: 'Question', text: 'Which club will Kanna join?' },
      ],
      questionText: 'Which club will Kanna join?',
      choices: [
        'The tennis club.',
        'The cooking club.',
        'The music club.',
        'The art club.',
      ],
      correctIndex: 1,
      audioSentence: 'Really? Then I will join the cooking club!',
      translation:
        'A「カンナ、来月はどのクラブに入りたい？」 B「テニスも好きだけど、料理クラブもやってみたいな。」 A「料理クラブは月曜日に活動していて、おいしいおやつを作るんだよ！」 B「本当？じゃあ料理クラブに入るよ！」 質問：カンナはどのクラブに入りますか？',
      explanation:
        '最初はテニスと迷っていましたが、最後に「I will join the cooking club!（料理クラブに入るよ！）」と決めています。',
      vocabNotes: [
        { word: 'join', meaning: '（クラブなどに）入る、参加する', pos: '動詞' },
        { word: 'snack', meaning: 'おやつ、軽食', pos: '名詞' },
      ],
    },

    // =========================================================
    // 第3部：短い話・アナウンスの質問（4択 × 10問）
    // =========================================================
    {
      id: 'lm1_p3_01',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・アナウンス',
      script: [
        {
          speaker: 'Narrator',
          text: 'Good morning, everyone. Because it is raining outside, today’s running practice will not be on the school ground. Please wear your indoor shoes and come to the gym at ten thirty. Don’t forget to bring your water bottle.',
        },
        { speaker: 'Question', text: 'Where will the students have running practice today?' },
      ],
      questionText: 'Where will the students have running practice today?',
      choices: [
        'In the gym.',
        'On the school ground.',
        'In their classrooms.',
        'At the city park.',
      ],
      correctIndex: 0,
      audioSentence: 'Please wear your indoor shoes and come to the gym at ten thirty.',
      translation:
        'みなさん、おはようございます。外は雨がふっているので、今日の走る練習は校庭では行いません。うわばきをはいて、10時30分に体育館に来てください。水とうを忘れずに持ってきてください。 質問：今日、生徒たちはどこで走る練習をしますか？',
      explanation:
        '校庭（school ground）では行わず（will not be）、「come to the gym（体育館に来てください）」と案内しているので、体育館が正解です。',
      vocabNotes: [
        { word: 'school ground', meaning: '校庭、グラウンド', pos: '名詞' },
        { word: 'indoor shoes', meaning: 'うわばき、体育館シューズ', pos: '名詞' },
        { word: 'gym', meaning: '体育館', pos: '名詞' },
      ],
    },
    {
      id: 'lm1_p3_02',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・短い話',
      script: [
        {
          speaker: 'Narrator',
          text: 'My name is Ken, and I have a white cat named Shiro. Every morning, Shiro wakes me up at six thirty by jumping on my bed. After I give him his breakfast, I eat toast and drink milk. Then I walk to school with my neighbor.',
        },
        { speaker: 'Question', text: 'What does Ken do right after Shiro wakes him up?' },
      ],
      questionText: 'What does Ken do right after Shiro wakes him up?',
      choices: [
        'He walks to school.',
        'He eats toast and drinks milk.',
        'He gives Shiro breakfast.',
        'He plays in the garden.',
      ],
      correctIndex: 2,
      audioSentence: 'After I give him his breakfast, I eat toast and drink milk.',
      translation:
        'ぼくの名前はケンで、シロという白いネコを飼っています。毎朝、シロはベッドに飛び乗って6時30分にぼくを起こします。シロに朝ごはんをあげたあと、ぼくはトーストを食べて牛乳を飲みます。それから近所の人といっしょに歩いて学校へ行きます。 質問：シロに起こされたすぐあと、ケンは何をしますか？',
      explanation:
        '「After I give him his breakfast（シロに朝ごはんをあげたあと）」に自分がトーストを食べると言っているので、起きたすぐあとにすることは「シロに朝ごはんをあげる」です。',
      vocabNotes: [
        { word: 'wake ～ up', meaning: '〜を起こす', pos: '熟語' },
        { word: 'neighbor', meaning: '近所の人', pos: '名詞' },
      ],
    },
    {
      id: 'lm1_p3_03',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・メッセージ',
      script: [
        {
          speaker: 'Narrator',
          text: 'Hi, Sota, this is Dad. My train stopped because of strong wind, so I will be home thirty minutes late. Please don’t wait for me and eat dinner with Mom first. I will buy some pudding at the station shop on my way home.',
        },
        { speaker: 'Question', text: 'What will Dad buy on his way home?' },
      ],
      questionText: 'What will Dad buy on his way home?',
      choices: ['Some bread.', 'Some orange juice.', 'Some apples.', 'Some pudding.'],
      correctIndex: 3,
      audioSentence: 'I will buy some pudding at the station shop on my way home.',
      translation:
        'やあ、ソウタ。お父さんだよ。強い風で電車が止まったから、家に帰るのが30分おくれるよ。お父さんを待たずに、先にお母さんと夕ごはんを食べてね。帰り道に駅のお店でプリンを買っていくよ。 質問：お父さんは帰り道に何を買いますか？',
      explanation:
        '最後の文で「I will buy some pudding（プリンを買うよ）」と言っているので、プリンが正解です。',
      vocabNotes: [
        { word: 'because of ～', meaning: '〜のせいで、〜のために', pos: '句' },
        { word: 'on one’s way home', meaning: '家に帰る途中で', pos: '句' },
      ],
    },
    {
      id: 'lm1_p3_04',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・アナウンス',
      script: [
        {
          speaker: 'Narrator',
          text: 'Hello, students. The school library has thirty new books about space and animals this week. You can read them in the reading corner near the window. If you want to borrow a book, please bring your library card before four thirty.',
        },
        { speaker: 'Question', text: 'What do students need to bring to borrow a book?' },
      ],
      questionText: 'What do students need to bring to borrow a book?',
      choices: [
        'A notebook.',
        'A library card.',
        'A student photo.',
        'A blue bag.',
      ],
      correctIndex: 1,
      audioSentence: 'If you want to borrow a book, please bring your library card before four thirty.',
      translation:
        '生徒のみなさん、こんにちは。学校の図書館に今週、宇宙や動物についての新しい本が30冊入りました。窓の近くの読書コーナーで読むことができます。本を借りたいときは、4時30分までに図書カードを持ってきてください。 質問：本を借りるために、生徒は何を持ってくる必要がありますか？',
      explanation:
        '「If you want to borrow a book, please bring your library card（本を借りたいなら図書カードを持ってきてください）」とはっきり言っています。',
      vocabNotes: [
        { word: 'space', meaning: '宇宙', pos: '名詞' },
        { word: 'library card', meaning: '図書カード', pos: '名詞' },
      ],
    },
    {
      id: 'lm1_p3_05',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・短い話',
      script: [
        {
          speaker: 'Narrator',
          text: 'Last Saturday, Rina visited her grandparents’ farm in the mountains. In the morning, she helped pick sweet tomatoes and big carrots in the garden. After lunch, her grandfather taught her how to make vegetable soup. Rina wants to visit the farm again next summer.',
        },
        { speaker: 'Question', text: 'What did Rina’s grandfather teach her?' },
      ],
      questionText: 'What did Rina’s grandfather teach her?',
      choices: [
        'How to make vegetable soup.',
        'How to grow tomatoes.',
        'How to ride a horse.',
        'How to climb a mountain.',
      ],
      correctIndex: 0,
      audioSentence: 'After lunch, her grandfather taught her how to make vegetable soup.',
      translation:
        '先週の土曜日、リナは山にあるおじいちゃんとおばあちゃんの農場へ行きました。午前中は畑で甘いトマトや大きなニンジンを取る手伝いをしました。お昼ごはんのあと、おじいちゃんが野菜スープの作り方を教えてくれました。リナは来年の夏もまた農場へ行きたいと思っています。 質問：リナのおじいちゃんはリナに何を教えましたか？',
      explanation:
        '「her grandfather taught her how to make vegetable soup（おじいちゃんは野菜スープの作り方を教えた）」という文がそのまま答えになります。',
      vocabNotes: [
        { word: 'farm', meaning: '農場、牧場', pos: '名詞' },
        { word: 'taught', meaning: '教えた（teachの過去形）', pos: '動詞' },
        { word: 'how to ～', meaning: '〜のしかた、〜する方法', pos: '表現' },
      ],
    },
    {
      id: 'lm1_p3_06',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・メッセージ',
      script: [
        {
          speaker: 'Narrator',
          text: 'Hi, Mio, this is Lisa. I am having a small birthday party at my house this Saturday afternoon. It starts at two o’clock, and my mom is going to make a strawberry cake. Please call me back tonight if you can come.',
        },
        { speaker: 'Question', text: 'When does Lisa’s birthday party start?' },
      ],
      questionText: 'When does Lisa’s birthday party start?',
      choices: [
        'At 1:00 on Saturday.',
        'At 2:00 on Friday.',
        'At 2:00 on Saturday.',
        'At 3:00 on Sunday.',
      ],
      correctIndex: 2,
      audioSentence: 'I am having a small birthday party at my house this Saturday afternoon. It starts at two o’clock.',
      translation:
        'やあ、ミオ！リサだよ。今週の土曜日の午後、わたしの家で小さな誕生日パーティーを開くの。2時に始まって、お母さんがイチゴのケーキを作ってくれるよ。来られそうなら、今夜電話をかけ直してね。 質問：リサの誕生日パーティーはいつ始まりますか？',
      explanation:
        '「this Saturday afternoon（今週の土曜日の午後）」と「starts at two o’clock（2時に始まる）」の2つを合わせて聞き取りましょう。',
      vocabNotes: [
        { word: 'strawberry', meaning: 'イチゴ', pos: '名詞' },
        { word: 'call ～ back', meaning: '〜に折り返し電話する', pos: '熟語' },
      ],
    },
    {
      id: 'lm1_p3_07',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・アナウンス',
      script: [
        {
          speaker: 'Narrator',
          text: 'Welcome to Midori Zoo. Our popular penguin show will begin at one thirty near the east gate. After the show, children under twelve can feed the penguins for free. Please come ten minutes early to get a good seat.',
        },
        { speaker: 'Question', text: 'Who can feed the penguins for free after the show?' },
      ],
      questionText: 'Who can feed the penguins for free after the show?',
      choices: [
        'Everyone at the zoo.',
        'Only zookeepers.',
        'Students over twelve.',
        'Children under twelve.',
      ],
      correctIndex: 3,
      audioSentence: 'After the show, children under twelve can feed the penguins for free.',
      translation:
        'みどり動物園へようこそ。大人気のペンギンショーが1時30分に東門の近くで始まります。ショーのあと、12さい未満の子どもたちは無料でペンギンにえさをあげられます。よい席を取るために、10分前に来てください。 質問：ショーのあと、だれが無料でペンギンにえさをあげられますか？',
      explanation:
        '「children under twelve（12さい未満の子どもたち）」が無料で（for free）えさをあげられる（feed）と言っています。under（未満）と over（超える）を間違えないようにしましょう。',
      vocabNotes: [
        { word: 'popular', meaning: '人気のある', pos: '形容詞' },
        { word: 'feed', meaning: 'えさをあげる', pos: '動詞' },
        { word: 'for free', meaning: '無料で、ただで', pos: '句' },
      ],
    },
    {
      id: 'lm1_p3_08',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・短い話',
      script: [
        {
          speaker: 'Narrator',
          text: 'Sho likes math and English, but his favorite subject is music. He plays the trumpet in the school band every Tuesday and Thursday after school. Next month, his band will play at the town festival. Sho is practicing hard because he wants to make everyone smile.',
        },
        { speaker: 'Question', text: 'Where will Sho’s band play next month?' },
      ],
      questionText: 'Where will Sho’s band play next month?',
      choices: [
        'At a big station.',
        'At the town festival.',
        'At his friend’s school.',
        'At a shopping mall.',
      ],
      correctIndex: 1,
      audioSentence: 'Next month, his band will play at the town festival.',
      translation:
        'ショウは算数と英語が好きですが、一番好きな教科は音楽です。毎週火曜日と木曜日の放課後に、学校のバンドでトランペットを吹いています。来月、彼のバンドは町のお祭りで演奏します。ショウはみんなを笑顔にしたいので、一生懸命練習しています。 質問：来月、ショウのバンドはどこで演奏しますか？',
      explanation:
        '「Next month, his band will play at the town festival.（来月、彼のバンドは町のお祭りで演奏します）」という文が答えのヒントです。',
      vocabNotes: [
        { word: 'subject', meaning: '教科、科目', pos: '名詞' },
        { word: 'festival', meaning: 'お祭り', pos: '名詞' },
        { word: 'smile', meaning: 'ほほえむ、笑顔になる', pos: '動詞' },
      ],
    },
    {
      id: 'lm1_p3_09',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・メッセージ',
      script: [
        {
          speaker: 'Narrator',
          text: 'Hi, Yui, this is Mom. I am going to the supermarket now and will be back at five. There are some cold grapes in the refrigerator, so you can eat them after your homework. Please feed our dog before I get home.',
        },
        { speaker: 'Question', text: 'What does Mom ask Yui to do before five?' },
      ],
      questionText: 'What does Mom ask Yui to do before five?',
      choices: [
        'Feed their dog.',
        'Go to the supermarket.',
        'Wash the grapes.',
        'Cook dinner.',
      ],
      correctIndex: 0,
      audioSentence: 'Please feed our dog before I get home.',
      translation:
        'ユイ、お母さんよ。今からスーパーに行って、5時に帰ってくるね。冷蔵庫に冷たいブドウがあるから、宿題が終わったら食べていいよ。お母さんが帰ってくる前に、犬にごはんをあげておいてね。 質問：お母さんは5時までにユイに何をしてほしいとたのんでいますか？',
      explanation:
        'お母さんは5時に帰る（be back at five）と言い、最後に「Please feed our dog before I get home.（帰る前に犬にごはんをあげてね）」とたのんでいます。',
      vocabNotes: [
        { word: 'refrigerator', meaning: '冷蔵庫', pos: '名詞' },
        { word: 'get home', meaning: '家に帰る', pos: '熟語' },
      ],
    },
    {
      id: 'lm1_p3_10',
      part: 'listening',
      listeningMockNumber: 1,
      subType: 'monologue_qa',
      category: '第3部・短い話',
      script: [
        {
          speaker: 'Narrator',
          text: 'Alex moved from Canada to Japan six months ago. At first, he could not read kanji, so shopping was a little difficult for him. Now he studies Japanese for thirty minutes every night with his classmates. Yesterday, he bought his favorite ramen all by himself.',
        },
        { speaker: 'Question', text: 'How long does Alex study Japanese every night?' },
      ],
      questionText: 'How long does Alex study Japanese every night?',
      choices: [
        'For 15 minutes.',
        'For 20 minutes.',
        'For 30 minutes.',
        'For 60 minutes.',
      ],
      correctIndex: 2,
      audioSentence: 'Now he studies Japanese for thirty minutes every night with his classmates.',
      translation:
        'アレックスは6か月前にカナダから日本へ引っ越してきました。最初は漢字が読めなかったので、買い物が少しむずかしかったです。今は毎晩30分間、クラスメイトと日本語を勉強しています。きのうは、大好きなラーメンを全部ひとりだけで買えました。 質問：アレックスは毎晩どのくらい日本語を勉強していますか？',
      explanation:
        '「for thirty minutes every night（毎晩30分間）」と言っています。thirty（30）という数字をしっかり聞き取れれば正解です。',
      vocabNotes: [
        { word: 'move', meaning: '引っ越す、動く', pos: '動詞' },
        { word: 'difficult', meaning: 'むずかしい', pos: '形容詞' },
        { word: 'by oneself', meaning: 'ひとりで、自力で', pos: '熟語' },
      ],
    },
  ],
};
