(function () {
  const sid = new URLSearchParams(location.search).get('s');
  const st = STUDENTS[sid];
  if (!st) { location.replace('index.html'); return; }

  document.title = st.name + ' · English';
  document.documentElement.style.setProperty('--c', st.color);
  document.getElementById('title').textContent = st.emoji + ' ' + st.name;

  // ---------- helpers ----------
  const toDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const fmt = (s) => toDate(s).toLocaleDateString('uk-UA', { weekday: 'short', day: 'numeric', month: 'long' });
  const forMe = (item) => !item.for || item.for.includes(sid);
  const link = (path) => /^https?:\/\//.test(path) ? path : path + (path.includes('?') ? '&' : '?') + 's=' + sid;
  const isExternal = (path) => /^https?:\/\//.test(path);

  const key = (file) => 'done:' + sid + ':' + file;
  const isDone = (file) => { try { return localStorage.getItem(key(file)) === '1'; } catch (e) { return false; } };
  const setDone = (file, v) => { try { v ? localStorage.setItem(key(file), '1') : localStorage.removeItem(key(file)); } catch (e) {} };

  function hwStatus(hw) {
    if (isDone(hw.file)) return { cls: 'done', text: 'Зроблено ✓' };
    if (!hw.due) return { cls: '', text: '' };
    const due = toDate(hw.due);
    if (due < today) return { cls: 'late', text: 'Термін минув' };
    if (+due === +today) return { cls: 'today', text: 'Сьогодні!' };
    return { cls: '', text: 'до ' + fmt(hw.due) };
  }

  function hwRow(hw) {
    const row = document.createElement('div');
    const s = hwStatus(hw);
    row.className = 'hw-row ' + s.cls;
    row.innerHTML = `
      <a class="hw-link" href="${link(hw.file)}" ${isExternal(hw.file) ? 'target="_blank" rel="noopener"' : ''}>
        <span class="hw-icon">📝</span>
        <span class="hw-title">${hw.title}</span>
      </a>
      <span class="hw-due">${s.text}</span>
      <label class="hw-check" title="Позначити як зроблене">
        <input type="checkbox" ${isDone(hw.file) ? 'checked' : ''}>
        <span>Готово</span>
      </label>`;
    row.querySelector('input').addEventListener('change', (e) => { setDone(hw.file, e.target.checked); render(); });
    return row;
  }

  function render() {
    const lessons = LESSONS.filter(forMe).sort((a, b) => b.date.localeCompare(a.date));

    // ---------- homework to do ----------
    const todo = [];
    lessons.forEach((l) => (l.homework || []).filter(forMe).forEach((hw) => { if (!isDone(hw.file)) todo.push(hw); }));
    todo.sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));

    const todoBox = document.getElementById('todo');
    todoBox.innerHTML = '';
    if (todo.length) todo.forEach((hw) => todoBox.append(hwRow(hw)));
    else todoBox.innerHTML = '<p class="empty">Усе зроблено! 🎉</p>';

    // ---------- lessons ----------
    const list = document.getElementById('lessons');
    list.innerHTML = '';
    if (!lessons.length) { list.innerHTML = '<p class="empty">Уроків ще немає.</p>'; return; }

    lessons.forEach((l, i) => {
      const card = document.createElement('article');
      card.className = 'lesson-card' + (i === 0 ? ' latest' : '');
      card.innerHTML = `
        <div class="lc-date">${fmt(l.date)}</div>
        <div class="lc-body">
          ${l.unit ? `<div class="lc-unit">${l.unit}</div>` : ''}
          <h3 class="lc-title">${l.title}</h3>
          <a class="btn btn-main" href="${link(l.lesson)}" ${isExternal(l.lesson) ? 'target="_blank" rel="noopener"' : ''}>Відкрити урок →</a>
          <div class="lc-hw"></div>
        </div>`;
      const hwBox = card.querySelector('.lc-hw');
      (l.homework || []).filter(forMe).forEach((hw) => hwBox.append(hwRow(hw)));
      list.append(card);
    });
  }

  render();
})();
