/* =====================================================
   LESSON ENGINE — спільний для всіх уроків і ДЗ
   Кнопки «Перевірити», «Підказка», «Відповідь»
   додаються автоматично в кожен .task
   ===================================================== */
(function () {
  const sid = new URLSearchParams(location.search).get('s');

  // назад до сторінки учня
  document.querySelectorAll('a[data-back]').forEach((a) => {
    a.href = '../student.html' + (sid ? '?s=' + sid : '');
  });
  const COLORS = { ivanka: '#e0567f', artem: '#2f7fd8' };
  if (COLORS[sid]) document.documentElement.style.setProperty('--c', COLORS[sid]);

  // ---------- helpers ----------
  const norm = (s) => String(s).toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?,]+$/, '')
    .trim();
  const answersOf = (el) => el.dataset.answer.split('|');
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // ---------- GAPS: <input class="gap" data-answer="his|His"> / <select class="gap" data-answer="..."> ----------
  document.querySelectorAll('input.gap').forEach((inp) => {
    const longest = Math.max(...answersOf(inp).map((a) => a.length));
    inp.style.width = Math.max(4, longest + 2) + 'ch';
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('autocapitalize', 'off');
    inp.spellcheck = false;
    inp.addEventListener('input', () => inp.classList.remove('ok', 'bad', 'shown'));
  });
  document.querySelectorAll('select.gap').forEach((sel) => {
    sel.addEventListener('change', () => sel.classList.remove('ok', 'bad', 'shown'));
  });
  const checkGap = (el) => {
    const ok = answersOf(el).map(norm).includes(norm(el.value));
    el.classList.remove('shown');
    el.classList.toggle('ok', ok);
    el.classList.toggle('bad', !ok && el.value.trim() !== '');
    return ok;
  };
  const showGap = (el) => { el.value = answersOf(el)[0]; el.classList.remove('ok', 'bad'); el.classList.add('shown'); };

  // ---------- CHOICES: <span class="choices"><button class="choice" data-correct>…</button>…</span> ----------
  document.querySelectorAll('.choices').forEach((g) => {
    g.querySelectorAll('.choice').forEach((c) => {
      c.type = 'button';
      c.addEventListener('click', () => {
        g.querySelectorAll('.choice').forEach((x) => x.classList.remove('picked', 'ok', 'bad', 'shown'));
        c.classList.add('picked');
      });
    });
  });
  const checkChoices = (g) => {
    const picked = g.querySelector('.choice.picked');
    g.querySelectorAll('.choice').forEach((x) => x.classList.remove('ok', 'bad', 'shown'));
    if (!picked) { g.classList.add('empty'); setTimeout(() => g.classList.remove('empty'), 600); return false; }
    const ok = picked.hasAttribute('data-correct');
    picked.classList.add(ok ? 'ok' : 'bad');
    return ok;
  };
  const showChoices = (g) => {
    g.querySelectorAll('.choice').forEach((x) => x.classList.remove('picked', 'ok', 'bad'));
    const c = g.querySelector('.choice[data-correct]');
    if (c) c.classList.add('picked', 'shown');
  };

  // ---------- WORD ORDER: <div class="order" data-answer="Have you got a pet" data-end="?"></div> ----------
  document.querySelectorAll('.order').forEach((o) => {
    const words = o.dataset.answer.split(' ');
    let mixed = shuffle(words);
    for (let t = 0; t < 5 && mixed.join(' ') === words.join(' ') && words.length > 1; t++) mixed = shuffle(words);
    o.innerHTML = `<div class="order-line"></div><span class="order-end">${o.dataset.end || '.'}</span><div class="order-bank"></div>`;
    const line = o.querySelector('.order-line');
    const bank = o.querySelector('.order-bank');
    mixed.forEach((w) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'word';
      b.textContent = w;
      b.addEventListener('click', () => {
        (b.parentNode === bank ? line : bank).append(b);
        o.classList.remove('ok', 'bad', 'shown');
      });
      bank.append(b);
    });
  });
  const checkOrder = (o) => {
    const got = [...o.querySelectorAll('.order-line .word')].map((b) => b.textContent).join(' ');
    const ok = norm(got) === norm(o.dataset.answer);
    o.classList.remove('shown');
    o.classList.toggle('ok', ok);
    o.classList.toggle('bad', !ok);
    return ok;
  };
  const showOrder = (o) => {
    const line = o.querySelector('.order-line');
    const bank = o.querySelector('.order-bank');
    const pool = [...o.querySelectorAll('.word')];
    pool.forEach((b) => bank.append(b));
    o.dataset.answer.split(' ').forEach((w) => {
      const b = [...bank.querySelectorAll('.word')].find((x) => x.textContent === w);
      if (b) line.append(b);
    });
    o.classList.remove('ok', 'bad');
    o.classList.add('shown');
  };

  // ---------- картинки й аудіо, яких ще немає → помітна заглушка з назвою файлу ----------
  document.querySelectorAll('.pic img, .pics img').forEach((img) => {
    const mark = () => {
      const ph = document.createElement('div');
      ph.className = 'placeholder';
      ph.textContent = 'Додай картинку: ' + img.getAttribute('src').replace('../', '');
      img.replaceWith(ph);
    };
    if (img.complete && img.naturalWidth === 0) mark(); else img.addEventListener('error', mark);
  });
  document.querySelectorAll('.audio audio').forEach((au) => {
    au.addEventListener('error', () => {
      const ph = document.createElement('span');
      ph.className = 'audio-missing';
      ph.textContent = 'Немає файлу: ' + au.getAttribute('src').replace('../', '');
      au.replaceWith(ph);
    }, true);
    // preload="none" не завантажує файл, тому перевіряємо, чи він існує
    fetch(au.getAttribute('src'), { method: 'HEAD' })
      .then((r) => { if (!r.ok) au.dispatchEvent(new Event('error')); })
      .catch(() => {});
  });

  // ---------- ПОЯСНЕННЯ УКРАЇНСЬКОЮ: <div class="explain">…</div> (зазвичай усередині .rule) ----------
  document.querySelectorAll('.explain').forEach((ex) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-explain';
    b.textContent = '🇺🇦 Пояснення українською';
    b.addEventListener('click', () => {
      ex.classList.toggle('open');
      b.textContent = ex.classList.contains('open') ? '✕ Сховати пояснення' : '🇺🇦 Пояснення українською';
    });
    ex.before(b);
  });

  // ---------- WRITING: <textarea class="write"></textarea> ----------
  document.querySelectorAll('textarea.write').forEach((ta, i) => {
    const k = 'write:' + location.pathname + ':' + (sid || '') + ':' + i;
    try { ta.value = localStorage.getItem(k) || ''; } catch (e) {}
    ta.addEventListener('input', () => { try { localStorage.setItem(k, ta.value); } catch (e) {} });
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-soft';
    btn.textContent = '📋 Скопіювати текст';
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(ta.value); btn.textContent = '✓ Скопійовано!'; }
      catch (e) { ta.select(); btn.textContent = 'Натисни Ctrl+C'; }
      setTimeout(() => (btn.textContent = '📋 Скопіювати текст'), 1800);
    });
    ta.after(btn);
  });

  // ---------- TASK BUTTONS ----------
  document.querySelectorAll('.task').forEach((task) => {
    const gaps = [...task.querySelectorAll('.gap')];
    const groups = [...task.querySelectorAll('.choices')];
    const orders = [...task.querySelectorAll('.order')];
    const hint = task.querySelector('.hint');
    const total = gaps.length + groups.length + orders.length;
    if (!total && !hint) return;

    const bar = document.createElement('div');
    bar.className = 'task-bar';
    const result = document.createElement('span');
    result.className = 'result';

    if (total) {
      const check = document.createElement('button');
      check.type = 'button';
      check.className = 'btn btn-main';
      check.textContent = '✓ Перевірити';
      check.addEventListener('click', () => {
        let ok = 0;
        gaps.forEach((g) => { if (checkGap(g)) ok++; });
        groups.forEach((g) => { if (checkChoices(g)) ok++; });
        orders.forEach((o) => { if (checkOrder(o)) ok++; });
        result.textContent = ok === total ? `${ok} / ${total} — Excellent! 🎉` : `${ok} / ${total}`;
        result.className = 'result ' + (ok === total ? 'all' : 'some');
      });
      bar.append(check);
    }

    if (hint) {
      const hb = document.createElement('button');
      hb.type = 'button';
      hb.className = 'btn btn-hint';
      hb.textContent = '💡 Підказка';
      hb.addEventListener('click', () => hint.classList.toggle('open'));
      bar.append(hb);
    }

    // кнопку «Відповідь» можна прибрати: <section class="task" data-no-answer> або <body data-no-answer>
    const noAnswer = task.hasAttribute('data-no-answer') || document.body.hasAttribute('data-no-answer');
    if (total && !noAnswer) {
      const sb = document.createElement('button');
      sb.type = 'button';
      sb.className = 'btn btn-soft';
      sb.textContent = '👀 Відповідь';
      sb.addEventListener('click', () => {
        gaps.forEach(showGap);
        groups.forEach(showChoices);
        orders.forEach(showOrder);
        result.textContent = '';
      });
      bar.append(sb);
    }

    bar.append(result);
    if (hint) task.insertBefore(bar, hint); else task.append(bar);
  });
})();
