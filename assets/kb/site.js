(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const theme = $('#theme');
  const root = document.documentElement;
  theme.hidden = false;
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', dark);
    try { localStorage.setItem('kb-theme', root.dataset.theme); } catch (_) {}
  });

  const copy = $('#copy');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.origin + location.pathname);
        copy.textContent = '已复制';
        setTimeout(() => { copy.textContent = '复制链接'; }, 2000);
      } catch (_) {
        copy.textContent = '请复制地址栏链接';
      }
    });
  }

  const library = $('#library');
  if (!library) return;
  const search = $('#search');
  const topics = Array.from(document.querySelectorAll('#topics button'));
  const pages = $('#pages');
  const subject = $('#subject');
  const groupKey = subject ? 'author' : 'topic';
  const perPage = Number(library.dataset.perPage) || 10;
  const normalize = text => text.normalize('NFKC').toLowerCase();
  const entries = Array.from(document.querySelectorAll('#entries li'), li => ({
    li, topic: li.dataset.topic, subject: li.dataset.subject,
    text: normalize(li.textContent + ' ' + li.dataset.keywords)
  }));
  let topic = '';
  function address(n) {
    const params = new URLSearchParams();
    if (topic) params.set(groupKey, topic);
    if (subject?.value) params.set('topic', subject.value);
    if (search.value.trim()) params.set('q', search.value.trim());
    if (n > 1) params.set('page', n);
    return location.pathname + (params.size ? '?' + params : '');
  }
  function render(requestedPage, change) {
    const query = normalize(search.value.trim());
    const words = query.split(/\s+/);
    const found = entries.filter(e => (!topic || topic === e.topic) &&
      (!subject?.value || e.subject === subject.value) && words.every(w => e.text.includes(w)));
    const count = Math.ceil(found.length / perPage);
    const page = Math.max(1, Math.min(count, requestedPage));
    const offset = (page - 1) * perPage;
    const visible = new Set(found.slice(offset, offset + perPage));
    entries.forEach(item => { item.li.hidden = !visible.has(item); });
    topics.forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.topic === topic));
    $('.results').hidden = !query && !subject?.value && found.length > 0;
    $('.results span').textContent = found.length ? '找到 ' + found.length + ' 篇笔记' : '没有匹配的笔记，试试其他关键词。';
    pages.replaceChildren();
    pages.hidden = count < 2;
    function add(n, label, title) {
      const a = document.createElement('a');
      a.textContent = label;
      a.href = address(n);
      a.setAttribute('aria-label',title);
      if (n === page) a.setAttribute('aria-current','page');
      pages.append(a);
    }
    if (page > 1) add(page - 1, '←', '上一页');
    for (let n = 1; n <= count; n++) {
      if (count > 7 && n > 1 && n < count && Math.abs(n - page) > 1) {
        if (n === 2 || n === count - 1) pages.append('…');
        continue;
      }
      add(n, String(n), '第 ' + n + ' 页');
    }
    if (page < count) add(page + 1, '→', '下一页');
    if (change && address(page) !== location.pathname + location.search) {
      history[change + 'State'](null, '', address(page));
    }
  }
  function restore() {
    const params = new URLSearchParams(location.search);
    topic = topics.some(t => t.dataset.topic === params.get(groupKey)) ? params.get(groupKey) : '';
    if (subject) {
      const value = params.get('topic');
      subject.value = Array.from(subject.options).some(o => o.value === value) ? value : '';
    }
    search.value = params.get('q') || '';
    render(parseInt(params.get('page'), 10) || 1);
  }
  topics.forEach(btn => btn.addEventListener('click', () => {
    topic = btn.dataset.topic;
    render(1,'push');
  }));
  pages.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const n = Number(new URL(link.href).searchParams.get('page')) || 1;
    render(n,'push');
    library.scrollIntoView();
    $('#entries li:not([hidden]) a')?.focus({preventScroll:true});
  });
  subject?.addEventListener('change', () => render(1,'push'));
  search.addEventListener('input', () => render(1,'replace'));
  $('#clear').addEventListener('click', () => {
    search.value = '';
    if (subject) subject.value = '';
    topic = '';
    render(1,'push');
    search.focus();
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== search && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      search.focus();
    }
  });
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', restore);
  restore();
  $('.tools').hidden = false;
})();
