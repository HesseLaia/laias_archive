// Light DOM enhancement: all project content and tab behavior come from app.js.
document.querySelectorAll('.file-tab').forEach(tab=>{
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 300 66');
  svg.setAttribute('preserveAspectRatio','none');
  svg.setAttribute('aria-hidden','true');
  svg.classList.add('tab-shape');
  const shape=document.createElementNS('http://www.w3.org/2000/svg','path');
  shape.setAttribute('d','M0 66 C13 66 19 63 26 52 L47 18 C55 5 65 0 80 0 H220 C235 0 245 5 253 18 L274 52 C281 63 287 66 300 66 Z');
  svg.append(shape);tab.prepend(svg);
  const type=tab.querySelector('.type');if(type)type.remove();
});
document.querySelectorAll('.paper').forEach(panel=>{
  const p=projects.find(item=>'paper-'+item.id===panel.id);
  panel.style.setProperty('--file-ink',p.ink);
  const inside=document.createElement('div');inside.className='paper-inner';
  while(panel.firstChild)inside.append(panel.firstChild);
  const strip=document.createElement('div');strip.className='folder-strip';
  const word=document.createElement('span');word.className='folder-word';word.textContent='PROJECT FILE';
  const category=document.createElement('span');category.className='folder-category';category.textContent=p.type;
  strip.append(word,category);panel.append(strip,inside);
});
function syncRefinedLink(){document.querySelector('[data-refined-link]').href='layout-a-refined.html?project='+selected}
syncRefinedLink();document.querySelectorAll('.file-tab').forEach(tab=>{
  tab.addEventListener('click',syncRefinedLink);
  tab.addEventListener('keydown',syncRefinedLink);
});
