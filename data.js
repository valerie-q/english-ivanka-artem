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
    date: '2026-12-18',                       // дата уроку (РРРР-ММ-ДД)
    unit: 'Wider World 2 · Starter 0.1',
    title: "Lee's family",
    lesson: 'lessons/01-starter-family.html', // або повне посилання https://...
    // for: ['artem'],                         // розкоментуй, якщо урок лише для одного учня
    homework: [
      {
        title: 'Have got, my / his / her',
        file: 'homework/01-starter-family.html',
        due: '2026-12-22',                    // до якої дати зробити
        // for: ['ivanka'],                   // розкоментуй, якщо ДЗ лише для одного
      },
    ],
  },
];
