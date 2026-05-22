export interface Vocabulary {
  id: string;
  word: string;
  reading: string;
  meaning: string;
  example: string;
  exampleReading: string;
  exampleMeaning: string;
  category: 'JLPT' | 'Daily' | 'Custom';
  level?: string;
  image?: string;
}

export const initialVocabulary: Vocabulary[] = [
  {
    id: '1',
    word: '日曜日',
    reading: 'にちようび',
    meaning: '星期日',
    example: '日曜日に買い物に行きます。',
    exampleReading: 'にちようびにかいものにいきます。',
    exampleMeaning: '星期日去買東西。',
    category: 'Daily',
    level: 'N5',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80'
  },
  {
    id: '2',
    word: '勉強',
    reading: 'べんきょう',
    meaning: '學習 / 讀書',
    example: '毎日日本語を勉強します。',
    exampleReading: 'まいにちにほんごをべんきょうします。',
    exampleMeaning: '每天學習日文。',
    category: 'JLPT',
    level: 'N5',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80'
  },
  {
    id: '3',
    word: '美味しい',
    reading: 'おいしい',
    meaning: '好吃 / 美味的',
    example: 'この料理はとても美味しいですね。',
    exampleReading: 'このりょうりはとてもおいしいですね。',
    exampleMeaning: '這道料理非常美味呢。',
    category: 'Daily',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80'
  },
  {
    id: '4',
    word: '桜',
    reading: 'さくら',
    meaning: '櫻花',
    example: '日本の春には桜が咲きます。',
    exampleReading: 'にほんのはるにはさくらがさきます。',
    exampleMeaning: '日本的春天櫻花會開放。',
    category: 'JLPT',
    level: 'N4',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80'
  },
  {
    id: '5',
    word: '猫',
    reading: 'ねこ',
    meaning: '貓',
    example: '庭に猫がいます。',
    exampleReading: 'にわにねこがいます。',
    exampleMeaning: '院子裡有一隻貓。',
    category: 'Daily',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&q=80'
  }
];
