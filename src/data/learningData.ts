import type { AdabItem, MatchPair, QuizQuestion, StoryScene, ZikirItem } from '../types';

export const ZIKIR_LIST: ZikirItem[] = [
  {
    id: 'tasbih',
    arabic: 'سُبْحَانَ اللّٰهِ',
    latin: 'Subhanallah',
    meaning: 'Maha Suci Allah',
    category: 'Tasbih',
    ttsText: 'Subhanallah. Artinya Maha Suci Allah.',
  },
  {
    id: 'tahmid',
    arabic: 'اَلْحَمْدُ لِلّٰهِ',
    latin: 'Alhamdulillah',
    meaning: 'Segala puji bagi Allah',
    category: 'Tahmid',
    ttsText: 'Alhamdulillah. Artinya Segala puji bagi Allah.',
  },
  {
    id: 'takbir',
    arabic: 'اللّٰهُ أَكْبَرُ',
    latin: 'Allahu Akbar',
    meaning: 'Allah Maha Besar',
    category: 'Takbir',
    ttsText: 'Allahu Akbar. Artinya Allah Maha Besar.',
  },
  {
    id: 'istigfar',
    arabic: 'أَسْتَغْفِرُ اللّٰهَ',
    latin: 'Astaghfirullah',
    meaning: 'Aku mohon ampun kepada Allah',
    category: 'Istigfar',
    ttsText: 'Astaghfirullah. Artinya Aku mohon ampun kepada Allah.',
  },
];

export const ADAB_LIST: AdabItem[] = [
  {
    id: 'tertib',
    title: 'Duduk Tertib',
    detail: 'Duduk tenang dan rapi di atas sajadah setelah salam.',
  },
  {
    id: 'lembut',
    title: 'Suara Lembut',
    detail: 'Membaca zikir dan doa dengan pelan, tidak berteriak.',
  },
  {
    id: 'menadah',
    title: 'Tangan Menadah',
    detail: 'Mengangkat kedua telapak tangan ke atas saat berdoa.',
  },
  {
    id: 'khusyuk',
    title: 'Hati Khusyuk',
    detail: 'Memusatkan hati dan pikiran hanya kepada Allah Swt.',
  },
];

export const DOA_PENDEK = {
  arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
  latin: "Rabbanaa aatinaa fid-dunyaa hasanah, wa fil-aakhirati hasanah, wa qinaa 'adzaaban-naar.",
  meaning: 'Ya Allah, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka.',
};

export const STORY_SCENES: StoryScene[] = [
  {
    id: 0,
    title: 'Halo, aku Kya!',
    shortTitle: 'Kenalan',
    narration:
      'Halo teman-teman, aku Kya! Aku baru saja selesai salat. Zikir artinya mengingat Allah. Doa artinya meminta dan berterima kasih kepada Allah.',
    durationSec: 12,
    pose: 'idle',
  },
  {
    id: 1,
    title: 'Adab Zikir dan Doa',
    shortTitle: 'Adab',
    narration:
      'Saat berzikir dan berdoa, duduklah dengan tertib. Suara kita lembut, tidak berteriak. Tangan menadah ke atas, dan hati kita khusyuk.',
    durationSec: 14,
    pose: 'pray',
  },
  {
    id: 2,
    title: 'Ayo Berzikir Bersama!',
    shortTitle: 'Bacaan Zikir',
    narration:
      'Ayo ikuti Kya membaca zikir. Subhanallah. Alhamdulillah. Allahu Akbar. Astaghfirullah. Kamu juga bisa menekan kartu bacaan untuk berlatih.',
    durationSec: 20,
    pose: 'zikir',
  },
  {
    id: 3,
    title: 'Doa Pendek Setelah Salat',
    shortTitle: 'Doa Pendek',
    narration:
      'Mari membaca doa setelah salat. Rabbana atina fid dunya hasanah, wa fil akhirati hasanah, wa qina adzaban nar. Artinya: Ya Allah, berilah kami kebaikan di dunia dan di akhirat.',
    durationSec: 16,
    pose: 'pray',
  },
  {
    id: 4,
    title: 'Biasakan Setiap Selesai Salat',
    shortTitle: 'Pembiasaan',
    narration:
      'Mari biasakan berzikir dan berdoa setiap selesai salat. Ucapkan terima kasih dan harapan baik kita kepada Allah. Sekarang, ayo bermain sambil belajar!',
    durationSec: 10,
    pose: 'celebrate',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    prompt: 'Zikir artinya …',
    options: ['Mengingat Allah', 'Bermain bersama', 'Tidur siang'],
    correctIndex: 0,
    explanation: 'Zikir berarti selalu mengingat Allah Swt. dengan ucapan yang baik.',
  },
  {
    id: 2,
    prompt: 'Doa artinya …',
    options: ['Berlari di masjid', 'Meminta dan bersyukur kepada Allah', 'Menggambar pemandangan'],
    correctIndex: 1,
    explanation: 'Berdoa adalah memohon kebaikan dan berterima kasih kepada Allah Swt.',
  },
  {
    id: 3,
    prompt: 'Bacaan tasbih adalah …',
    options: ['Alhamdulillah', 'Allahu Akbar', 'Subhanallah'],
    correctIndex: 2,
    explanation: 'Tasbih berbunyi Subhanallah yang artinya Maha Suci Allah.',
  },
  {
    id: 4,
    prompt: 'Alhamdulillah artinya …',
    options: ['Segala puji bagi Allah', 'Allah Maha Besar', 'Aku mohon ampun'],
    correctIndex: 0,
    explanation: 'Alhamdulillah adalah bacaan tahmid untuk bersyukur kepada Allah.',
  },
  {
    id: 5,
    prompt: 'Bacaan takbir adalah …',
    options: ['Astaghfirullah', 'Allahu Akbar', 'Subhanallah'],
    correctIndex: 1,
    explanation: 'Takbir berbunyi Allahu Akbar yang artinya Allah Maha Besar.',
  },
  {
    id: 6,
    prompt: 'Astaghfirullah kita baca untuk …',
    options: ['Meminta ampun kepada Allah', 'Memanggil teman', 'Menyanyi keras'],
    correctIndex: 0,
    explanation: 'Astaghfirullah adalah bacaan istigfar untuk memohon ampunan Allah Swt.',
  },
  {
    id: 7,
    prompt: 'Saat berdoa, posisi tangan kita …',
    options: ['Dilambaikan ke samping', 'Menutup telinga', 'Menadah ke atas'],
    correctIndex: 2,
    explanation: 'Adab berdoa yang baik adalah menadahkan kedua telapak tangan ke atas.',
  },
  {
    id: 8,
    prompt: 'Saat berzikir, suara kita sebaiknya …',
    options: ['Lembut dan tenang', 'Berteriak keras', 'Sambil bercanda'],
    correctIndex: 0,
    explanation: 'Berzikir dilakukan dengan suara yang lembut, tenang, dan hati yang khusyuk.',
  },
];

export const MATCH_PAIRS: MatchPair[] = [
  { id: 'zikir', left: 'Zikir', right: 'Mengingat Allah', hint: 'Arti kata zikir' },
  { id: 'doa', left: 'Doa', right: 'Meminta dan bersyukur', hint: 'Arti kata doa' },
  { id: 'tasbih', left: 'Tasbih', right: 'Subhanallah', hint: 'Maha Suci Allah' },
  { id: 'tahmid', left: 'Tahmid', right: 'Alhamdulillah', hint: 'Segala puji bagi Allah' },
  { id: 'takbir', left: 'Takbir', right: 'Allahu Akbar', hint: 'Allah Maha Besar' },
  { id: 'istigfar', left: 'Istigfar', right: 'Astaghfirullah', hint: 'Mohon ampun' },
];
