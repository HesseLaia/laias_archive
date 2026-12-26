/* Trusted local excerpts, exported from the existing EPUB. */
(() => {
  const get = id => document.getElementById(id);
  const scan = get('scan'), reader = get('reader');
  function show(id) {
    const item = window.TEXTREBIND_CASES.find(c => c.id === id);
    if (!item) return;
    get('case-title').textContent = item.title;
    get('case-explanation').textContent = item.explanation;
    get('location').textContent = `PDF ${item.page} / 印刷页 ${item.printed}`;
    scan.src = item.image;
    scan.alt = `《做哲学》PDF第${item.page}页对应模块的扫描局部`;
    get('image-link').href = item.image;
    reader.innerHTML = item.html;
    document.querySelectorAll('[data-case]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.case === id)));
    document.querySelectorAll('.scan-stage,.reader-stage').forEach(e => {e.scrollTop = 0; e.scrollLeft = 0;});
    get('zoom').value = 100; get('zoom-value').value = '100%'; scan.style.width = '100%';
  }
  document.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click', () => show(b.dataset.case)));
  get('zoom').addEventListener('input', e => { scan.style.width = `${e.target.value}%`; get('zoom-value').value = `${e.target.value}%`; });
  get('width').addEventListener('change', e => {reader.style.maxWidth = `${e.target.value}px`;});
  get('font').addEventListener('input', e => {reader.style.fontSize = `${e.target.value}px`; get('font-value').value = `${e.target.value}px`;});
  show('activity');
})();
