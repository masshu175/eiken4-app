import type { ListeningMockBundle } from '../../types/quiz';

export const LISTENING_MOCK_2: ListeningMockBundle = {
  mockNumber: 2,
  title: 'リスニング模試 第2回',
  subtitle: 'お出かけ・買い物・家族・週末（本番30問）',
  questions: [
    // =========================================================================
    // 第1部：会話の応答選択（10問・3択）
    // =========================================================================
    {
      id: 'lm2_p1_01',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Welcome to Sunny Cafe. May I take your order?' },
        { speaker: 'B', text: 'Yes, I would like a chocolate cake and a cup of hot milk, please.' },
        { speaker: 'A', text: 'Sure. Is that for here or to go?' },
      ],
      choices: [
        'It is three hundred yen.',
        'For here, please.',
        'I went there yesterday.',
      ],
      correctIndex: 1,
      audioSentence: 'For here, please.',
      translation:
        'A「サニーカフェへようこそ。ご注文をお伺いしましょうか。」 B「はい、チョコレートケーキとホットミルクを1杯お願いします。」 A「かしこまりました。店内でお召し上がりですか、お持ち帰りですか。」 → 正解「ここで食べます（店内でお願いします）。」',
      explanation:
        '店員さんに「店内（for here）か、お持ち帰り（to go）か」と聞かれています。「ここで食べます」と答えている For here, please. が正解です。',
      vocabNotes: [
        { word: 'take one’s order', meaning: '注文を受ける', pos: '熟語' },
        { word: 'for here', meaning: '店内で（食べる）', pos: '会話表現' },
        { word: 'to go', meaning: '持ち帰りで', pos: '会話表現' },
      ],
    },
    {
      id: 'lm2_p1_02',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Excuse me. I like these white sneakers very much.' },
        { speaker: 'B', text: 'They are very popular. Do you want to try them on?' },
        { speaker: 'A', text: 'Yes, please. Do you have a bigger size?' },
      ],
      choices: [
        'Let me check in the back.',
        'I wear white shoes every day.',
        'The park is near the station.',
      ],
      correctIndex: 0,
      audioSentence: 'Let me check in the back.',
      translation:
        'A「すみません。この白いスニーカーがとても気に入りました。」 B「とても人気ですよ。ためしに履いてみますか。」 A「はい、お願いします。もっと大きいサイズはありますか。」 → 正解「奥（倉庫）で調べてきますね。」',
      explanation:
        'お客さんが「もっと大きいサイズ（a bigger size）はありますか」と聞いているので、店員さんの返事として「奥で調べてきますね」が一番自然です。',
      vocabNotes: [
        { word: 'try ～ on', meaning: '〜をためしに着る・履く', pos: '熟語' },
        { word: 'popular', meaning: '人気がある', pos: '形容詞' },
        { word: 'check', meaning: '調べる、確認する', pos: '動詞' },
      ],
    },
    {
      id: 'lm2_p1_03',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Mom, dinner smells so good! Can I help you with anything?' },
        { speaker: 'B', text: 'Thank you, Haru. Dinner will be ready in ten minutes.' },
        { speaker: 'A', text: 'Okay. Should I put the forks and spoons on the table?' },
      ],
      choices: [
        'I ate curry at school today.',
        'The kitchen is very small.',
        'Yes, please. That would be great.',
      ],
      correctIndex: 2,
      audioSentence: 'Yes, please. That would be great.',
      translation:
        'A「お母さん、夕ごはんすごくいいにおい！何か手伝おうか。」 B「ありがとう、ハル。あと10分でできるよ。」 A「わかった。テーブルにフォークとスプーンを並べようか。」 → 正解「ええ、お願い。そうしてくれると助かるわ。」',
      explanation:
        '「フォークとスプーンをテーブルに並べようか？」という手伝いの申し出に、「はい、お願い。助かるよ」と答えている選択肢がぴったりです。',
      vocabNotes: [
        { word: 'smell', meaning: '〜のにおいがする', pos: '動詞' },
        { word: 'be ready', meaning: '準備ができている', pos: '熟語' },
        { word: 'Should I ～?', meaning: '私は〜しましょうか', pos: '会話表現' },
      ],
    },
    {
      id: 'lm2_p1_04',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Look at those dark clouds. It looks like rain.' },
        { speaker: 'B', text: 'Oh no! We planned to play badminton in the park.' },
        { speaker: 'A', text: 'Why don’t we go to the science museum instead?' },
      ],
      choices: [
        'It was sunny last Monday.',
        'Sounds fun! Let’s take the bus there.',
        'I have a new badminton racket.',
      ],
      correctIndex: 1,
      audioSentence: 'Sounds fun! Let’s take the bus there.',
      translation:
        'A「あの黒い雲を見て。雨が降りそうだよ。」 B「うわあ！公園でバドミントンをする予定だったのに。」 A「かわりに科学館へ行かない？」 → 正解「楽しそうだね！バスでそこへ行こう。」',
      explanation:
        'Why don’t we ～?（〜しませんか）というお誘いに、「楽しそうだね！バスで行こう」と賛成している返事を選びます。',
      vocabNotes: [
        { word: 'dark cloud', meaning: '黒い雲、雨雲', pos: '名詞' },
        { word: 'instead', meaning: 'そのかわりに', pos: '副詞' },
        { word: 'science museum', meaning: '科学館', pos: '名詞' },
      ],
    },
    {
      id: 'lm2_p1_05',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Excuse me. Do you have any fresh cheese bread today?' },
        { speaker: 'B', text: 'Yes, we just made some five minutes ago.' },
        { speaker: 'A', text: 'Wonderful! Where can I find it?' },
      ],
      choices: [
        'It is on the shelf next to the window.',
        'I like cheese better than butter.',
        'We open at eight in the morning.',
      ],
      correctIndex: 0,
      audioSentence: 'It is on the shelf next to the window.',
      translation:
        'A「すみません。今日は焼き立てのチーズパンはありますか。」 B「はい、ちょうど5分前に作ったばかりですよ。」 A「わあ、すてき！どこにありますか。」 → 正解「窓のとなりの棚にありますよ。」',
      explanation:
        'Where can I find it?（それはどこで見つけられますか＝どこにありますか）と場所を聞かれているので、場所を答える選択肢が正解です。',
      vocabNotes: [
        { word: 'fresh', meaning: '新鮮な、焼き立ての', pos: '形容詞' },
        { word: 'shelf', meaning: '棚（たな）', pos: '名詞' },
        { word: 'next to ～', meaning: '〜のとなりに', pos: '熟語' },
      ],
    },
    {
      id: 'lm2_p1_06',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Dad, I am so excited about going to the zoo tomorrow!' },
        { speaker: 'B', text: 'Me too. I want to see the baby panda first.' },
        { speaker: 'A', text: 'What time are we going to leave home?' },
      ],
      choices: [
        'We will go with Grandpa.',
        'The panda eats bamboo.',
        'At nine thirty, right after breakfast.',
      ],
      correctIndex: 2,
      audioSentence: 'At nine thirty, right after breakfast.',
      translation:
        'A「お父さん、あした動物園に行くのがすごく楽しみだよ！」 B「お父さんもだよ。最初に赤ちゃんのパンダを見たいな。」 A「何時に家を出る予定？」 → 正解「朝ごはんのすぐあと、9時30分だよ。」',
      explanation:
        'What time ～?（何時に〜？）と時間を聞かれているので、At nine thirty（9時30分に）と時間を答えているものが正解です。',
      vocabNotes: [
        { word: 'excited', meaning: 'わくわくしている、楽しみな', pos: '形容詞' },
        { word: 'leave', meaning: '出発する、〜を出る', pos: '動詞' },
        { word: 'right after ～', meaning: '〜のすぐあとに', pos: '熟語' },
      ],
    },
    {
      id: 'lm2_p1_07',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'This pasta is really delicious, isn’t it?' },
        { speaker: 'B', text: 'Yes, it is! I also love the tomato soup.' },
        { speaker: 'A', text: 'Would you like some more water?' },
      ],
      choices: [
        'Yes, thank you very much.',
        'I cooked pasta last Sunday.',
        'No, I do not have a sister.',
      ],
      correctIndex: 0,
      audioSentence: 'Yes, thank you very much.',
      translation:
        'A「このパスタ本当においしいね。」 B「うん、おいしい！トマトスープも大好きだな。」 A「お水をもっと飲む？（おかわりはいかが？）」 → 正解「うん、ありがとう。」',
      explanation:
        'Would you like some more water?（お水をもう少しほしいですか）というすすめに対して、ていねいに「はい、ありがとう」と答えている選択肢が正解です。',
      vocabNotes: [
        { word: 'delicious', meaning: 'とてもおいしい', pos: '形容詞' },
        { word: 'Would you like ～?', meaning: '〜はいかがですか', pos: '会話表現' },
        { word: 'some more', meaning: 'もう少し、おかわり', pos: '句' },
      ],
    },
    {
      id: 'lm2_p1_08',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Mina, our dog Pochi is waiting by the front door.' },
        { speaker: 'B', text: 'Oh, he wants to go for a walk now!' },
        { speaker: 'A', text: 'I have to finish my homework. Can you take him out?' },
      ],
      choices: [
        'Pochi is sleeping on the sofa.',
        'I finished math yesterday.',
        'Sure! I will get my jacket.',
      ],
      correctIndex: 2,
      audioSentence: 'Sure! I will get my jacket.',
      translation:
        'A「ミナ、うちの犬のポチが玄関のドアのそばで待っているよ。」 B「あっ、今すぐ散歩に行きたいんだね！」 A「ぼくは宿題を終わらせなきゃいけないんだ。外に連れていってくれる？」 → 正解「いいよ！上着を取ってくるね。」',
      explanation:
        'Can you take him out?（彼＝ポチを外に連れていってくれる？）と頼まれたので、「いいよ！上着を取ってくるね」と引き受ける答えを選びます。',
      vocabNotes: [
        { word: 'front door', meaning: '玄関のドア', pos: '名詞' },
        { word: 'go for a walk', meaning: '散歩に行く', pos: '熟語' },
        { word: 'take ～ out', meaning: '〜を外へ連れ出す', pos: '熟語' },
      ],
    },
    {
      id: 'lm2_p1_09',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'I want to buy a small gift for my friend Kate.' },
        { speaker: 'B', text: 'How about this cute rabbit key chain or that blue mug?' },
        { speaker: 'A', text: 'Hmm, which one do you think she will like better?' },
      ],
      choices: [
        'Kate lives near the river.',
        'She loves animals, so the key chain.',
        'I bought a gift for my uncle.',
      ],
      correctIndex: 1,
      audioSentence: 'She loves animals, so the key chain.',
      translation:
        'A「友達のケイトにちょっとしたプレゼントを買いたいんだ。」 B「このかわいいウサギのキーホルダーか、あの青いマグカップはどう？」 A「うーん、どっちのほうが彼女は気に入ると思う？」 → 正解「動物が大好きだから、キーホルダーかな。」',
      explanation:
        'which one（どちらのほう）と聞かれているので、キーホルダーとマグカップのどちらかを選んで理由も答えている選択肢が正解です。',
      vocabNotes: [
        { word: 'gift', meaning: 'プレゼント、贈り物', pos: '名詞' },
        { word: 'key chain', meaning: 'キーホルダー', pos: '名詞' },
        { word: 'like ～ better', meaning: '〜のほうが好きだ', pos: '熟語' },
      ],
    },
    {
      id: 'lm2_p1_10',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'response',
      category: '第1部・応答選択',
      script: [
        { speaker: 'A', text: 'Excuse me. Does this bus go to the city aquarium?' },
        { speaker: 'B', text: 'No, this one goes to the airport.' },
        { speaker: 'A', text: 'Oh, I see. Which bus should I take then?' },
      ],
      choices: [
        'Take bus number four from over there.',
        'The aquarium has many big fish.',
        'Yes, I like riding the bus.',
      ],
      correctIndex: 0,
      audioSentence: 'Take bus number four from over there.',
      translation:
        'A「すみません。このバスは市立水族館へ行きますか。」 B「いいえ、これは空港行きですよ。」 A「あっ、そうですか。ではどのバスに乗ればいいですか。」 → 正解「あそこから4番のバスに乗ってください。」',
      explanation:
        'Which bus should I take?（どのバスに乗るべきですか）と聞いているので、「あそこから4番のバスに乗って」と案内している答えを選びます。',
      vocabNotes: [
        { word: 'aquarium', meaning: '水族館', pos: '名詞' },
        { word: 'airport', meaning: '空港', pos: '名詞' },
        { word: 'over there', meaning: 'あそこに、あちらに', pos: '熟語' },
      ],
    },

    // =========================================================================
    // 第2部：会話の内容質問（10問・4択）
    // =========================================================================
    {
      id: 'lm2_p2_01',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'I want to buy some flowers for my mother’s birthday.' },
        { speaker: 'B', text: 'This red rose bouquet is twelve hundred yen, and the yellow tulip one is eight hundred yen.' },
        { speaker: 'A', text: 'My mother loves yellow, so I will take the tulips, please.' },
        { speaker: 'B', text: 'Okay. I will wrap them in pretty paper for you.' },
        { speaker: 'Question', text: 'How much will the boy pay for the flowers?' },
      ],
      questionText: 'How much will the boy pay for the flowers?',
      choices: ['500 yen.', '800 yen.', '1,000 yen.', '1,200 yen.'],
      correctIndex: 1,
      audioSentence: 'the yellow tulip one is eight hundred yen.',
      translation:
        'A「お母さんの誕生日に花を買いたいです。」 B「この赤いバラの花束は1,200円で、黄色いチューリップのほうは800円です。」 A「お母さんは黄色が大好きなので、チューリップをください。」 B「わかりました。かわいい紙で包みますね。」 質問：男の子は花にいくら払いますか？',
      explanation:
        '赤いバラは1,200円ですが、男の子が選んだのは黄色いチューリップ（800円：eight hundred yen）です。選んだほうの値段を聞き分けましょう。',
      vocabNotes: [
        { word: 'bouquet', meaning: '花束', pos: '名詞' },
        { word: 'pay', meaning: '（お金を）払う', pos: '動詞' },
        { word: 'wrap', meaning: '包む', pos: '動詞' },
      ],
    },
    {
      id: 'lm2_p2_02',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'I need a new T-shirt for our family trip next weekend.' },
        { speaker: 'B', text: 'What about that blue one? Blue looks good on you.' },
        { speaker: 'A', text: 'I like it, too, but they don’t have my size. Look at that green one!' },
        { speaker: 'B', text: 'Oh, it has a cute bear on it. Let’s buy the green one!' },
        { speaker: 'Question', text: 'What color T-shirt will they buy?' },
      ],
      questionText: 'What color T-shirt will they buy?',
      choices: ['Green.', 'Blue.', 'White.', 'Yellow.'],
      correctIndex: 0,
      audioSentence: 'Let’s buy the green one!',
      translation:
        'A「来週末の家族旅行のために新しいTシャツがいるんだ。」 B「あの青いのはどう？青はよく似合うよ。」 A「ぼくも好きなんだけど、ぼくのサイズがないんだ。あの緑のを見て！」 B「わあ、かわいいクマがついているね。緑のを買おう！」 質問：2人は何色のTシャツを買いますか？',
      explanation:
        '最初は青（blue）が候補に出ましたがサイズがなく、最後に Let’s buy the green one!（緑のを買おう！）と決めています。',
      vocabNotes: [
        { word: 'trip', meaning: '旅行', pos: '名詞' },
        { word: 'look good on ～', meaning: '〜によく似合う', pos: '熟語' },
        { word: 'size', meaning: 'サイズ、大きさ', pos: '名詞' },
      ],
    },
    {
      id: 'lm2_p2_03',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Mom, I tried on the small jacket, but the sleeves are too short.' },
        { speaker: 'B', text: 'Let’s try a bigger one. Here is a medium.' },
        { speaker: 'A', text: 'Hmm, it fits well, but I want to wear a thick sweater under it in winter.' },
        { speaker: 'B', text: 'Good thinking. Then let’s get the large size.' },
        { speaker: 'Question', text: 'What size jacket will they get?' },
      ],
      questionText: 'What size jacket will they get?',
      choices: ['Extra small.', 'Small.', 'Medium.', 'Large.'],
      correctIndex: 3,
      audioSentence: 'Then let’s get the large size.',
      translation:
        'A「お母さん、Sサイズのジャケットを着てみたけど、そでが短すぎるよ。」 B「もっと大きいのを着てみよう。はい、Mサイズだよ。」 A「うーん、ちょうどいいけど、冬に下に厚いセーターを着たいな。」 B「いい考えだね。じゃあLサイズにしよう。」 質問：2人はどのサイズのジャケットを買いますか？',
      explanation:
        'Sは短く、Mはちょうどいいけれど下にセーターを着たいので、最後に let’s get the large size（Lサイズにしよう）と決めています。',
      vocabNotes: [
        { word: 'sleeve', meaning: 'そで', pos: '名詞' },
        { word: 'fit', meaning: '（サイズなどが）合う', pos: '動詞' },
        { word: 'thick', meaning: '厚い', pos: '形容詞' },
      ],
    },
    {
      id: 'lm2_p2_04',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'What should we make for dinner tonight, Emma? How about fried rice?' },
        { speaker: 'B', text: 'We had fried rice for lunch yesterday, Dad.' },
        { speaker: 'A', text: 'Oh, right. We have chicken, carrots, and potatoes in the fridge.' },
        { speaker: 'B', text: 'Let’s make curry and rice! I will help cut the carrots.' },
        { speaker: 'Question', text: 'What will they make for dinner tonight?' },
      ],
      questionText: 'What will they make for dinner tonight?',
      choices: ['Fried rice.', 'Curry and rice.', 'Chicken soup.', 'Potato salad.'],
      correctIndex: 1,
      audioSentence: 'Let’s make curry and rice!',
      translation:
        'A「エマ、今夜の夕ごはんは何を作ろうか。チャーハンはどう？」 B「お父さん、きのうのお昼にチャーハンを食べたよ。」 A「あっ、そうだったね。冷蔵庫に鶏肉とにんじんとじゃがいもがあるよ。」 B「カレーライスを作ろう！にんじんを切るのを手伝うよ。」 質問：2人は今夜の夕ごはんに何を作りますか？',
      explanation:
        'チャーハン（fried rice）はきのう食べたのでやめにして、最後に Let’s make curry and rice!（カレーライスを作ろう！）と決まりました。',
      vocabNotes: [
        { word: 'fried rice', meaning: 'チャーハン、焼き飯', pos: '名詞' },
        { word: 'fridge', meaning: '冷蔵庫', pos: '名詞' },
        { word: 'cut', meaning: '切る', pos: '動詞' },
      ],
    },
    {
      id: 'lm2_p2_05',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Are we going to Grandma’s house by train this Sunday?' },
        { speaker: 'B', text: 'No, the trains are usually very crowded on Sunday mornings.' },
        { speaker: 'A', text: 'Then are we taking the bus?' },
        { speaker: 'B', text: 'No, your uncle will drive us there in his new car.' },
        { speaker: 'Question', text: 'How will they go to Grandma’s house on Sunday?' },
      ],
      questionText: 'How will they go to Grandma’s house on Sunday?',
      choices: ['By train.', 'By bus.', 'By car.', 'By bicycle.'],
      correctIndex: 2,
      audioSentence: 'your uncle will drive us there in his new car.',
      translation:
        'A「今週の日曜日、おばあちゃんの家へは電車で行くの？」 B「いいえ、日曜日の朝は電車がとても混んでいることが多いからね。」 A「じゃあバスに乗るの？」 B「ううん、おじさんが新しい車で送ってくれるよ。」 質問：日曜日にどうやっておばあちゃんの家へ行きますか？',
      explanation:
        '電車もバスも No と言って、最後に「おじさんが新しい車で連れていってくれる（in his new car）」と言っています。よって By car. が正解です。',
      vocabNotes: [
        { word: 'crowded', meaning: '混んでいる', pos: '形容詞' },
        { word: 'uncle', meaning: 'おじ', pos: '名詞' },
        { word: 'drive', meaning: '（車で）送る、運転する', pos: '動詞' },
      ],
    },
    {
      id: 'lm2_p2_06',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Sora, our train to the beach leaves at ten fifteen on Saturday.' },
        { speaker: 'B', text: 'Okay. Should we meet at the station at ten o’clock?' },
        { speaker: 'A', text: 'We need time to buy tickets and snacks. Let’s meet at nine forty-five.' },
        { speaker: 'B', text: 'Good idea. I will see you in front of the bookstore.' },
        { speaker: 'Question', text: 'What time will they meet at the station?' },
      ],
      questionText: 'What time will they meet at the station?',
      choices: ['At 9:45.', 'At 10:00.', 'At 10:15.', 'At 10:45.'],
      correctIndex: 0,
      audioSentence: 'Let’s meet at nine forty-five.',
      translation:
        'A「ソラ、土曜日に海へ行く電車は10時15分に出発するよ。」 B「わかった。10時に駅で会おうか？」 A「きっぷとおやつを買う時間がいるよ。9時45分に待ち合わせしよう。」 B「いいね。本屋の前で会おうね。」 質問：2人は何時に駅で待ち合わせしますか？',
      explanation:
        '電車の発車は10:15、最初の案は10:00でしたが、きっぷとおやつを買うために Let’s meet at nine forty-five.（9時45分に会おう）と決まりました。',
      vocabNotes: [
        { word: 'beach', meaning: '海辺、ビーチ', pos: '名詞' },
        { word: 'snack', meaning: 'おやつ、軽食', pos: '名詞' },
        { word: 'in front of ～', meaning: '〜の前に', pos: '熟語' },
      ],
    },
    {
      id: 'lm2_p2_07',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'I am going to the supermarket now. Do we need milk or eggs?' },
        { speaker: 'B', text: 'Let me check. We have plenty of eggs, and there is a new carton of milk.' },
        { speaker: 'A', text: 'Great. What about fruit for breakfast tomorrow?' },
        { speaker: 'B', text: 'We have some bananas, so please buy some apples.' },
        { speaker: 'Question', text: 'What will the woman buy at the supermarket?' },
      ],
      questionText: 'What will the woman buy at the supermarket?',
      choices: ['Milk.', 'Eggs.', 'Bananas.', 'Apples.'],
      correctIndex: 3,
      audioSentence: 'We have some bananas, so please buy some apples.',
      translation:
        'A「今からスーパーへ行くよ。牛乳か卵はいる？」 B「見てみるね。卵はたくさんあるし、新しい牛乳パックもあるよ。」 A「よかった。あしたの朝ごはんの果物はどう？」 B「バナナはあるから、リンゴを買ってきてね。」 質問：女の人はスーパーで何を買いますか？',
      explanation:
        '卵・牛乳・バナナは家にあるので、最後に頼まれた please buy some apples（リンゴを買ってきて）が正解です。',
      vocabNotes: [
        { word: 'plenty of ～', meaning: 'たくさんの〜', pos: '熟語' },
        { word: 'carton', meaning: '紙パック、箱', pos: '名詞' },
        { word: 'breakfast', meaning: '朝ごはん、朝食', pos: '名詞' },
      ],
    },
    {
      id: 'lm2_p2_08',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Grandpa is coming to visit us this afternoon, so let’s clean the house.' },
        { speaker: 'B', text: 'Okay, Mom. Should I clean the bathroom?' },
        { speaker: 'A', text: 'Your sister already cleaned it. Could you wash the dishes in the kitchen?' },
        { speaker: 'B', text: 'Sure! I will do that right now.' },
        { speaker: 'Question', text: 'What will the boy do to help his mother?' },
      ],
      questionText: 'What will the boy do to help his mother?',
      choices: [
        'Clean the bathroom.',
        'Wash the dishes.',
        'Clean the windows.',
        'Cook lunch for Grandpa.',
      ],
      correctIndex: 1,
      audioSentence: 'Could you wash the dishes in the kitchen?',
      translation:
        'A「今日の午後におじいちゃんが遊びに来るから、家をそうじしよう。」 B「わかった、お母さん。おふろ場をそうじしようか。」 A「お姉ちゃんがもうそうじしたよ。台所のお皿を洗ってくれる？」 B「いいよ！今すぐやるね。」 質問：男の子はお母さんを手伝うために何をしますか？',
      explanation:
        'おふろ場はすでにお姉ちゃんがそうじ済みで、男の子は台所のお皿洗い（wash the dishes）を頼まれて引き受けています。',
      vocabNotes: [
        { word: 'visit', meaning: 'たずねる、遊びに行く', pos: '動詞' },
        { word: 'already', meaning: 'すでに、もう', pos: '副詞' },
        { word: 'wash the dishes', meaning: '皿を洗う', pos: '熟語' },
      ],
    },
    {
      id: 'lm2_p2_09',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Hey, Lucas. Are you still going hiking with your family this Saturday?' },
        { speaker: 'B', text: 'No, the weather report says it will be very windy on the mountain.' },
        { speaker: 'A', text: 'That is too bad. What will you do instead?' },
        { speaker: 'B', text: 'We are going to visit the new art museum downtown.' },
        { speaker: 'Question', text: 'Where will Lucas go with his family this Saturday?' },
      ],
      questionText: 'Where will Lucas go with his family this Saturday?',
      choices: [
        'To the new art museum.',
        'To the mountain.',
        'To the movie theater.',
        'To the city library.',
      ],
      correctIndex: 0,
      audioSentence: 'We are going to visit the new art museum downtown.',
      translation:
        'A「ねえルーカス、今週の土曜日も家族とハイキングに行くの？」 B「ううん、天気予報だと山はとても風が強いんだって。」 A「それは残念だね。かわりに何をするの？」 B「街の新しい美術館に行く予定だよ。」 質問：ルーカスは今週の土曜日に家族とどこへ行きますか？',
      explanation:
        'ハイキングは風が強いので中止になり、かわりに「新しい美術館（the new art museum）」へ行くと言っています。',
      vocabNotes: [
        { word: 'weather report', meaning: '天気予報', pos: '名詞' },
        { word: 'windy', meaning: '風が強い', pos: '形容詞' },
        { word: 'art museum', meaning: '美術館', pos: '名詞' },
      ],
    },
    {
      id: 'lm2_p2_10',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'dialogue_qa',
      category: '第2部・会話の内容',
      script: [
        { speaker: 'A', text: 'Are you ready for our picnic in the park tomorrow, Yuna?' },
        { speaker: 'B', text: 'Almost! I am going to make sandwiches tonight.' },
        { speaker: 'A', text: 'Thanks! I will bring cold tea and orange juice. Should I bring a big blanket?' },
        { speaker: 'B', text: 'No, Ken already said he will bring one. Please bring your camera!' },
        { speaker: 'Question', text: 'What will Ken bring to the picnic?' },
      ],
      questionText: 'What will Ken bring to the picnic?',
      choices: ['Sandwiches.', 'Cold tea.', 'A big blanket.', 'A camera.'],
      correctIndex: 2,
      audioSentence: 'Ken already said he will bring one.',
      translation:
        'A「ユナ、あしたの公園でのピクニックの準備はできた？」 B「もうすぐだよ！今夜サンドイッチを作るつもり。」 A「ありがとう！ぼくは冷たいお茶とオレンジジュースを持っていくよ。大きなレジャーシート（毛布）も持っていこうか？」 B「ううん、ケンがもう持っていくって言ってたよ。カメラを持ってきてね！」 質問：ケンはピクニックに何を持っていきますか？',
      explanation:
        'Aが「大きなレジャーシート（a big blanket）を持っていこうか」と聞いたとき、Bが「ケンがそれ（one）を持っていくと言っていた」と答えています。誰が何を持つか整理しましょう。',
      vocabNotes: [
        { word: 'almost', meaning: 'もう少しで、ほとんど', pos: '副詞' },
        { word: 'blanket', meaning: '毛布、敷物', pos: '名詞' },
        { word: 'bring', meaning: '持ってくる', pos: '動詞' },
      ],
    },

    // =========================================================================
    // 第3部：短い話・アナウンスの質問（10問・4択）
    // =========================================================================
    {
      id: 'lm2_p3_01',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・アナウンス',
      script: [
        {
          speaker: 'Narrator',
          text: 'Welcome to Sakura Department Store. Today, we have a special origami class for children on the fifth floor. It starts at two o’clock and is free for everyone. Please come to the toy section ten minutes before the class begins.',
        },
        { speaker: 'Question', text: 'Where is the origami class held today?' },
      ],
      questionText: 'Where is the origami class held today?',
      choices: [
        'On the first floor.',
        'On the fifth floor.',
        'On the roof garden.',
        'Near the front door.',
      ],
      correctIndex: 1,
      audioSentence:
        'Today, we have a special origami class for children on the fifth floor.',
      translation:
        'さくらデパートへようこそ。本日、5階で子ども向けの特別な折り紙教室を開きます。2時に始まり、どなたでも無料です。教室が始まる10分前におもちゃ売り場へお越しください。質問：今日の折り紙教室はどこで開かれますか？',
      explanation:
        '最初のほうで on the fifth floor（5階で）とはっきり言っています。2時（two o’clock）や10分前（ten minutes）と混ざらないように気をつけましょう。',
      vocabNotes: [
        { word: 'department store', meaning: 'デパート、百貨店', pos: '名詞' },
        { word: 'free', meaning: '無料の、ただの', pos: '形容詞' },
        { word: 'section', meaning: '売り場、コーナー', pos: '名詞' },
      ],
    },
    {
      id: 'lm2_p3_02',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・短い話',
      script: [
        {
          speaker: 'Narrator',
          text: 'Last weekend, Kenta went camping near a quiet lake with his family. In the afternoon, he went fishing with his father, and they caught three small fish. At night, they sat outside and watched many bright stars. Kenta said watching the stars was his favorite part of the trip.',
        },
        { speaker: 'Question', text: 'What was Kenta’s favorite part of the camping trip?' },
      ],
      questionText: 'What was Kenta’s favorite part of the camping trip?',
      choices: [
        'Swimming in the lake.',
        'Catching three fish.',
        'Cooking dinner outside.',
        'Watching the stars at night.',
      ],
      correctIndex: 3,
      audioSentence:
        'Kenta said watching the stars was his favorite part of the trip.',
      translation:
        '先週末、ケンタは家族と静かな湖の近くへキャンプに行きました。午後に父と釣りをして、小さな魚を3びき釣りました。夜には外に座ってたくさんの明るい星を見ました。ケンタは星を見たことが旅行で一番のお気に入りだと言いました。質問：キャンプ旅行でケンタの一番のお気に入りだったことは何ですか？',
      explanation:
        '最後の文で watching the stars was his favorite part（星を見ることが一番好きなところだった）と言っています。',
      vocabNotes: [
        { word: 'lake', meaning: '湖（みずうみ）', pos: '名詞' },
        { word: 'catch', meaning: '捕まえる、釣る（過去形 caught）', pos: '動詞' },
        { word: 'bright', meaning: '明るい、輝いている', pos: '形容詞' },
      ],
    },
    {
      id: 'lm2_p3_03',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・メッセージ',
      script: [
        {
          speaker: 'Narrator',
          text: 'Hi, Lisa, this is your brother, Leo. I will be home about thirty minutes late today because I am going to stop by the bookstore near the station. I need to buy a comic book for my friend’s birthday. Please tell Mom not to worry about me.',
        },
        { speaker: 'Question', text: 'Why will Leo be home late today?' },
      ],
      questionText: 'Why will Leo be home late today?',
      choices: [
        'He is going to buy a comic book at a bookstore.',
        'He has to stay late for soccer practice.',
        'He missed his train at the station.',
        'He is going to a friend’s birthday party.',
      ],
      correctIndex: 0,
      audioSentence:
        'because I am going to stop by the bookstore near the station. I need to buy a comic book for my friend’s birthday.',
      translation:
        'リサ、兄のレオだよ。駅の近くの本屋に立ち寄るから、今日は30分くらい家に帰るのが遅くなるよ。友達の誕生日にマンガ本を買わないといけないんだ。心配しないでってお母さんに伝えてね。質問：なぜレオは今日、帰宅が遅くなりますか？',
      explanation:
        'because のあとに「駅の近くの本屋に寄ってマンガ本を買うから」と理由がはっきり言われています。',
      vocabNotes: [
        { word: 'stop by ～', meaning: '〜に立ち寄る', pos: '熟語' },
        { word: 'comic book', meaning: 'マンガ本', pos: '名詞' },
        { word: 'worry', meaning: '心配する', pos: '動詞' },
      ],
    },
    {
      id: 'lm2_p3_04',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・アナウンス',
      script: [
        {
          speaker: 'Narrator',
          text: 'Attention, visitors, and thank you for coming to Midori Zoo today. Our popular penguin walk will begin at eleven thirty in front of the penguin pool. After the walk, you can take pictures with the zoo keepers. Please do not touch the penguins during the show.',
        },
        { speaker: 'Question', text: 'What time will the penguin walk begin?' },
      ],
      questionText: 'What time will the penguin walk begin?',
      choices: ['At 10:30.', 'At 11:00.', 'At 11:30.', 'At 12:30.'],
      correctIndex: 2,
      audioSentence:
        'Our popular penguin walk will begin at eleven thirty in front of the penguin pool.',
      translation:
        'ご来園のみなさまにお知らせします。本日はみどり動物園にお越しいただきありがとうございます。人気のペンギンのお散歩は11時30分からペンギンプールの前で始まります。お散歩のあとは飼育員さんと写真が撮れます。ショーの間はペンギンにさわらないでください。質問：ペンギンのお散歩は何時に始まりますか？',
      explanation:
        'eleven thirty（11時30分）に始まると案内されています。数字の聞き取りに集中しましょう。',
      vocabNotes: [
        { word: 'visitor', meaning: '訪れた人、来園者', pos: '名詞' },
        { word: 'zoo keeper', meaning: '動物園の飼育員', pos: '名詞' },
        { word: 'touch', meaning: 'さわる', pos: '動詞' },
      ],
    },
    {
      id: 'lm2_p3_05',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・短い話',
      script: [
        {
          speaker: 'Narrator',
          text: 'Every Saturday afternoon, Mei visits her grandmother to learn how to bake. Yesterday, they made banana cookies together for the first time. Mei burned the first tray a little, but the second tray tasted great. Tomorrow, she plans to give some cookies to her classmates.',
        },
        { speaker: 'Question', text: 'What does Mei plan to do tomorrow?' },
      ],
      questionText: 'What does Mei plan to do tomorrow?',
      choices: [
        'Visit her grandmother again.',
        'Bake an apple pie with her mother.',
        'Buy bananas at the supermarket.',
        'Give some cookies to her classmates.',
      ],
      correctIndex: 3,
      audioSentence:
        'Tomorrow, she plans to give some cookies to her classmates.',
      translation:
        '毎週土曜日の午後、メイはおばあちゃんの家へ行って、お菓子を焼く方法を習っています。きのうは初めて一緒にバナナクッキーを作りました。1枚目の天板は少しこがしてしまいましたが、2枚目はとてもおいしくできました。あしたはクラスメートにクッキーをあげる予定です。質問：メイはあした何をする予定ですか？',
      explanation:
        '最後の文で Tomorrow, she plans to give some cookies to her classmates.（あした、クラスメートにクッキーをあげる予定だ）と言っています。',
      vocabNotes: [
        { word: 'bake', meaning: '（パンやお菓子を）焼く', pos: '動詞' },
        { word: 'for the first time', meaning: '初めて', pos: '熟語' },
        { word: 'plan to ～', meaning: '〜する予定だ', pos: '熟語' },
      ],
    },
    {
      id: 'lm2_p3_06',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・メッセージ',
      script: [
        {
          speaker: 'Narrator',
          text: 'Hi, Daiki, it is Shun. Let’s change our meeting place for our cycling trip this Sunday because the park gate is closed for repairs this week. Let’s meet near the red bridge at nine o’clock instead. Please bring a bottle of water and a towel.',
        },
        { speaker: 'Question', text: 'Where will Daiki and Shun meet this Sunday?' },
      ],
      questionText: 'Where will Daiki and Shun meet this Sunday?',
      choices: [
        'At the park gate.',
        'Near the red bridge.',
        'At the bicycle shop.',
        'In front of Shun’s house.',
      ],
      correctIndex: 1,
      audioSentence: 'Let’s meet near the red bridge at nine o’clock instead.',
      translation:
        'ダイキ、シュンだよ。今週の日曜日のサイクリングのことだけど、待ち合わせ場所を変えよう。今週は公園の門が修理で閉まっているんだ。かわりに9時に赤い橋の近くで会おう。水筒とタオルを持ってきてね。質問：ダイキとシュンは今週の日曜日にどこで待ち合わせしますか？',
      explanation:
        '公園の門（the park gate）は修理で閉まっているので、かわりに赤い橋の近く（near the red bridge）で会おうと伝えています。',
      vocabNotes: [
        { word: 'meeting place', meaning: '待ち合わせ場所', pos: '名詞' },
        { word: 'repair', meaning: '修理', pos: '名詞' },
        { word: 'bridge', meaning: '橋（はし）', pos: '名詞' },
      ],
    },
    {
      id: 'lm2_p3_07',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・アナウンス',
      script: [
        {
          speaker: 'Narrator',
          text: 'Good morning, everyone. The free shuttle bus to Riverside Flower Park leaves from Bus Stop Three every twenty minutes. The ride takes about fifteen minutes. Please note that the last bus back to the station leaves the park at five thirty.',
        },
        { speaker: 'Question', text: 'How long does the bus ride to the flower park take?' },
      ],
      questionText: 'How long does the bus ride to the flower park take?',
      choices: [
        'About 15 minutes.',
        'About 20 minutes.',
        'About 30 minutes.',
        'About 50 minutes.',
      ],
      correctIndex: 0,
      audioSentence: 'The ride takes about fifteen minutes.',
      translation:
        'みなさんおはようございます。リバーサイドフラワーパーク行きの無料シャトルバスは、3番バス停から20分ごとに出発します。乗車時間はおよそ15分です。駅へ戻る最終バスは5時30分に公園を出ますのでご注意ください。質問：フラワーパークまでバスでどのくらい時間がかかりますか？',
      explanation:
        '20分（twenty minutes）はバスの間隔で、乗車にかかる時間は The ride takes about fifteen minutes.（およそ15分かかります）です。',
      vocabNotes: [
        { word: 'every twenty minutes', meaning: '20分ごとに', pos: '句' },
        { word: 'ride', meaning: '乗車、乗ること', pos: '名詞' },
        { word: 'take', meaning: '（時間が）かかる', pos: '動詞' },
      ],
    },
    {
      id: 'lm2_p3_08',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・短い話',
      script: [
        {
          speaker: 'Narrator',
          text: 'Yesterday, Aoi went shopping at the mall to buy a birthday present for her little sister, Hana. At first, Aoi wanted to buy a picture book, but Hana already had it. Then Aoi saw a bright yellow umbrella with cute frogs on it, and she bought it right away.',
        },
        { speaker: 'Question', text: 'What did Aoi buy for her little sister?' },
      ],
      questionText: 'What did Aoi buy for her little sister?',
      choices: [
        'A picture book.',
        'A toy frog.',
        'A yellow bag.',
        'A yellow umbrella.',
      ],
      correctIndex: 3,
      audioSentence:
        'Then Aoi saw a bright yellow umbrella with cute frogs on it, and she bought it right away.',
      translation:
        'きのう、アオイは妹のハナへの誕生日プレゼントを買うためにショッピングモールへ行きました。最初は絵本を買いたかったのですが、ハナはすでにそれを持っていました。そのあとアオイはかわいいカエルがついた明るい黄色の傘を見つけて、すぐにそれを買いました。質問：アオイは妹に何を買いましたか？',
      explanation:
        '絵本（a picture book）は妹がもう持っていたのでやめて、最後に明るい黄色の傘（a bright yellow umbrella）を買いました。',
      vocabNotes: [
        { word: 'at first', meaning: '最初は', pos: '熟語' },
        { word: 'umbrella', meaning: '傘（かさ）', pos: '名詞' },
        { word: 'right away', meaning: 'すぐに、ただちに', pos: '熟語' },
      ],
    },
    {
      id: 'lm2_p3_09',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・メッセージ',
      script: [
        {
          speaker: 'Narrator',
          text: 'Hi, honey, this is Dad. I finished work early today, so I am on my way home now. There is a new pizza shop near the station, and I am going to buy a large cheese pizza for dinner. You do not need to cook tonight, and I will see you at six!',
        },
        { speaker: 'Question', text: 'What is Dad going to buy on his way home?' },
      ],
      questionText: 'What is Dad going to buy on his way home?',
      choices: [
        'Some fresh bread.',
        'A chocolate cake.',
        'A large cheese pizza.',
        'Some tomato soup.',
      ],
      correctIndex: 2,
      audioSentence:
        'I am going to buy a large cheese pizza for dinner.',
      translation:
        'やあ、お父さんだよ。今日は仕事が早く終わったから、今帰るところなんだ。駅の近くに新しいピザ屋さんがあって、夕ごはんに大きいチーズピザを買っていくよ。今夜は料理しなくていいからね。6時に会おう！質問：お父さんは帰り道に何を買うつもりですか？',
      explanation:
        'I am going to buy a large cheese pizza（大きいチーズピザを買うつもりだよ）と言っているので、それがそのまま答えになります。',
      vocabNotes: [
        { word: 'on one’s way home', meaning: '家に帰る途中で', pos: '熟語' },
        { word: 'need to ～', meaning: '〜する必要がある', pos: '熟語' },
        { word: 'early', meaning: '早く', pos: '副詞' },
      ],
    },
    {
      id: 'lm2_p3_10',
      part: 'listening',
      listeningMockNumber: 2,
      subType: 'monologue_qa',
      category: '第3部・アナウンス',
      script: [
        {
          speaker: 'Narrator',
          text: 'Welcome to Ocean World Aquarium. Today is a rainy day, so all items in our gift shop are ten percent off. Don’t miss our exciting dolphin show at two thirty on the second floor. The aquarium will close at five o’clock today.',
        },
        { speaker: 'Question', text: 'Why are items in the gift shop cheaper today?' },
      ],
      questionText: 'Why are items in the gift shop cheaper today?',
      choices: [
        'Because it is a national holiday.',
        'Because it is a rainy day.',
        'Because the shop is closing soon.',
        'Because a baby dolphin was born.',
      ],
      correctIndex: 1,
      audioSentence:
        'Today is a rainy day, so all items in our gift shop are ten percent off.',
      translation:
        'オーシャンワールド水族館へようこそ。今日は雨の日なので、お土産ショップのすべての商品が10パーセント引きです。2階で2時30分から行われるワクワクするイルカショーをお見逃しなく。本日の閉館は5時です。質問：なぜ今日、お土産ショップの商品が安くなっていますか？',
      explanation:
        'Today is a rainy day, so ～（今日は雨の日なので、〜）と理由を言っています。cheaper（より安い）＝ ten percent off（10%引き）につながります。',
      vocabNotes: [
        { word: 'item', meaning: '商品、品物', pos: '名詞' },
        { word: 'percent off', meaning: '〜パーセント引き', pos: '句' },
        { word: 'miss', meaning: '見逃す、乗り遅れる', pos: '動詞' },
      ],
    },
  ],
};
