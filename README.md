# English — Іванка & Артем

Сайт з уроками та ДЗ. Головна → вибір учня → список уроків і домашніх з датами.

## Структура

```
index.html              головна: вибір учня
student.html            сторінка учня (уроки + ДЗ)
data.js                 ← СЮДИ додаються уроки
assets/style.css        стилі
assets/lesson.js        кнопки «Перевірити / Підказка / Відповідь», вправи
assets/student.js       логіка сторінки учня
lessons/                файли уроків
lessons/_template.html  шаблон з усіма видами вправ
homework/               файли ДЗ
images/                 картинки (скриншоти текстів з підручника тощо)
audio/                  аудіо з підручника: 1-11.mp3, 1-12.mp3 …
```

## Публікація на GitHub Pages

1. Створи новий репозиторій, завантаж туди всі файли (структуру папок зберегти).
2. Settings → Pages → Source: **Deploy from a branch**, Branch: **main**, папка **/ (root)** → Save.
3. Через 1–2 хвилини сайт буде на `https://ТВІЙ-НІК.github.io/НАЗВА-РЕПО/`.

Сайт відкритий для всіх, хто має посилання, тож не додавай прізвищ, фото дітей чи особистих даних.

## Як додати новий урок

1. Скопіюй `lessons/_template.html` → наприклад `lessons/02-unit1-culture.html`. Залиш потрібні блоки, решту видали.
2. ДЗ так само: файл у `homework/` (додай `<body data-no-answer>`, якщо кнопка «Відповідь» не потрібна).
3. У `data.js` додай урок у `LESSONS`:

```js
{
  date: '2026-12-23',
  unit: 'Wider World 2 · Unit 1',
  title: 'Time for culture',
  lesson: 'lessons/02-unit1-culture.html',
  homework: [
    { title: 'Present Simple', file: 'homework/02-unit1-culture.html', due: '2026-12-27' },
  ],
},
```

- Урок або ДЗ лише для одного учня: `for: ['artem']` чи `for: ['ivanka']`.
- Урок може бути зовнішнім посиланням (наприклад, дошка Miro): `lesson: 'https://miro.com/...'`.
- Порядок у `data.js` не важливий, сайт сам сортує за датою.

## Вправи (шпаргалка)

| Що | Як написати |
|---|---|
| Пропуск | `<input class="gap" data-answer="went">` |
| Кілька правильних | `data-answer="didn't play\|did not play"` |
| Випадаючий список | `<select class="gap" data-answer="was"><option></option><option>was</option><option>were</option></select>` |
| Вибір варіанта | `<span class="choices"><button class="choice" data-correct>yes</button><button class="choice">no</button></span>` |
| Порядок слів | `<div class="order" data-answer="Did you go out" data-end="?"></div>` |
| Підказка | `<div class="hint">…</div>` в кінці `.task` (відкривається лише кнопкою) |
| Правило | `<div class="rule"><h3>…</h3>…</div>` |
| Пояснення українською | `<div class="explain"><p>…</p></div>` всередині `.rule` (кнопка додається сама) |
| Аудіо | `<div class="audio"><span class="track">🔊 1.11</span><audio controls preload="none" src="../audio/1-11.mp3"></audio></div>` |
| Розмова | `<ul class="speak"><li>…</li></ul>` |
| Письмо | `<textarea class="write"></textarea>` (текст зберігається, є кнопка «Скопіювати») |
| Картинка | `<figure class="pic"><img src="../images/x.jpg"></figure>` |
| Wordwall | `<div class="embed wordwall"><iframe src="https://wordwall.net/embed/ID" allowfullscreen></iframe></div>` |
| YouTube | `<div class="embed"><iframe src="https://www.youtube.com/embed/ID" allowfullscreen></iframe></div>` |

Якщо картинки чи аудіо ще немає в папці, на сторінці буде видно рамку з назвою файлу, який треба додати.

Кнопки «Перевірити», «Підказка», «Відповідь» додаються автоматично в кожен блок `<section class="task">`, де є вправи.

Позначки «Готово» біля ДЗ зберігаються лише на пристрої учня, і вчителька їх не бачить.
