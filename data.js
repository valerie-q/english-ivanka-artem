// =====================================================
//  УЧНІ ТА УРОКИ
//  Щоб додати урок: скопіюй блок { ... } у LESSONS
//  і зміни дату, назву та шляхи до файлів.
// =====================================================

const STUDENTS = {
  ivanka: { name: 'Іванка', emoji: '🌸', color: '#e0567f' },
  artem:  { name: 'Артем',  emoji: '🚀', color: '#2f7fd8' },
};

const LESSONS = [
  {
    date: '2026-12-16',                       // дата уроку (РРРР-ММ-ДД)
    unit: 'Wider World 2 · Starter 0.3, 0.4 + Revision',
    title: "Amy's home & Krystal",
    lesson: 'lessons/01-starter-revision.html', // або повне посилання https://...
    // for: ['artem'],                         // розкоментуй, якщо урок лише для одного учня
    homework: [
      {
        title: 'There is/are, a/the, can/can\'t',
        file: 'homework/01-starter-revision.html',
        due: '2026-12-22',                    // до якої дати зробити
        // for: ['ivanka'],                   // розкоментуй, якщо ДЗ лише для одного
      },
    ],
  },
  {
    date: '2026-12-22',                       // tut
    unit: 'Wider World 2 · Starter 0.3, 0.4 + Revision',
    title: "Amy's home & Krystal",
    lesson: 'lessons/lesson2.html', 
  },
];
