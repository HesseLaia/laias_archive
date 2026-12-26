const $ = s=>document.querySelector(s);
const side = '<svg class="tab-side END" viewBox="0 0 62 44" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 0 C11 0 20 5 26 13 L39 32 C44 40 53 44 62 44 H0 Z"/></svg>';
function tab(f,visible=true){return `<span class="tab-slot ${visible?'active':''}" style="--color:${f.color};--ink:${f.ink}">${side.replace('END','start')}<span class="tab-text">${f.name}</span>${side.replace('END','end')}</span>`}
const stack=$('#stack');
stack.innerHTML=groups.map((g,i)=>{const members=g.ids.map(id=>files.find(f=>f.id===id));return `<section class="stack-group" style="--index:${i};--color:${members[0].color};--ink:${members[0].ink}" data-group="${i}" aria-label="${g.name}">${members.map((f,j)=>`<a class="folder-page" href="#file/${f.id}" aria-label="打开 ${f.name}" data-page="${j}" style="--color:${f.color};--ink:${f.ink};--page:${j}"><div class="folder-tags">${members.map((q,k)=>tab({...q,color:f.color,ink:f.ink},j===k)).join('')}</div><div class="unfold-zone" aria-hidden="true"></div></a>`).join('')}<div class="cover"><button class="group-toggle" aria-expanded="false" aria-label="展开${g.name}">${g.name}<span class="chevron" aria-hidden="true"></span></button><div class="group-description"><p>${g.desc}</p>${i===3?`<div class="home-contact"><a href="#file/about">关于我 ↗</a><a href="mailto:${contactEmail}">邮件联系 ↗</a><a href="https://github.com/HesseLaia" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>`:""}</div>${i===3?'<footer class="archive-foot"><div><span>LAIA / PERSONAL ARCHIVE</span><span class="reference">Layout study after <a href="https://www.mosbyfiles.com/" target="_blank" rel="noopener noreferrer">Mosby’s Files · Tubik</a></span></div><div class="ruler" aria-hidden="true"></div><span>2026</span></footer>':''}</div></section>`}).join('');
let pinned=3;
function pose(group=-1,page=-1,unfold=false){document.querySelectorAll('.stack-group').forEach((el,i)=>{el.classList.toggle('below',group>=0&&i>group);el.classList.toggle('pushed',unfold&&i>group);el.classList.toggle('expanded',unfold&&i===group);el.querySelector('.cover').classList.toggle('turned',group===i&&page>=0);el.querySelector('.group-toggle').setAttribute('aria-expanded',String(unfold&&i===group));el.querySelectorAll('.folder-page').forEach((a,j)=>a.classList.toggle('turned',i===group&&j<page))})}
pose(pinned,-1,true);
stack.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const row=e.target.closest('.stack-group');if(!row)return;const page=e.target.closest('.folder-page');const index=Number(row.dataset.group);pose(index,page?Number(page.dataset.page):-1,index===pinned||Boolean(e.target.closest('.unfold-zone,.group-toggle')))});
stack.addEventListener('pointerleave',()=>pose(pinned,-1,pinned>=0));
document.querySelectorAll('.group-toggle').forEach((b,i)=>b.addEventListener('click',()=>{pinned=pinned===i?-1:i;pose(pinned,-1,pinned>=0)}));
stack.addEventListener('focusin',e=>{const row=e.target.closest('.stack-group');const page=e.target.closest('.folder-page');if(row)pose(Number(row.dataset.group),page?Number(page.dataset.page):-1,Number(row.dataset.group)===pinned)});
stack.addEventListener('focusout',e=>{if(!stack.contains(e.relatedTarget))pose(pinned,-1,pinned>=0)});
function escapeText(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function paragraphs(items=[]){return items.map(p=>`<p>${escapeText(p)}</p>`).join('')}
function metadata(f){
  if(f.id==='writing')return '';
  const personal=f.id==='about';
  return `<dl><div><dt>${personal?'姓名':'我的工作'}</dt><dd>${escapeText(f.role)}</dd></div><div><dt>${personal?'目前':'项目形式'}</dt><dd>${escapeText(f.kind)}</dd></div></dl>`;
}
let savedScroll=0,lastFile=null;
function render(){
  let id;try{id=decodeURIComponent(location.hash.replace(/^#file\//,''))}catch{id=''}
  const f=files.find(f=>f.id===id);
  if(!f){
    $('#home').hidden=false;$('#case').hidden=true;document.title='Laia’s Files — 项目与个人档案';
    if(lastFile){window.scrollTo(0,savedScroll);const opener=stack.querySelector(`[href="#file/${lastFile}"]`);opener?.focus({preventScroll:true});lastFile=null}return;
  }
  if(!lastFile)savedScroll=scrollY;
  lastFile=f.id;
  const g=groups.find(g=>g.ids.includes(id));
  const siblings=g.ids.map(id=>files.find(f=>f.id===id));
  $('#home').hidden=true;
  const out=$('#case');out.hidden=false;
  document.title=f.name+' — Laia’s Files';
  out.innerHTML=`<div class="case-page" style="--color:${f.color};--ink:${f.ink}">
    <div class="case-top"><a class="back" href="#">← 返回档案</a><span>${f.category} / FILE ${String(files.indexOf(f)+1).padStart(2,'0')}</span></div>
    <h1 class="case-title">${f.name}</h1>
    <article class="opened-file" aria-label="${f.name} 档案">
      <nav class="case-tabs" aria-label="同类档案">${siblings.map(q=>`<a href="#file/${q.id}" ${q.id===id?'aria-current="true"':''} style="--color:${q.color};--ink:${q.ink};color:${q.ink}">${tab(q)}</a>`).join('')}</nav>
      <div class="sheet"><div class="holes" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="sheet-columns"><aside class="file-meta">
          <div class="file-no">LAIA’S FILES / ${String(files.indexOf(f)+1).padStart(2,'0')}</div><h2>${f.name}</h2>
          ${metadata(f)}
          <div class="file-links">${f.url?`<a href="${f.url}" target="_blank" rel="noopener noreferrer">${f.urlLabel||'GitHub 仓库'} ↗</a>`:''}${f.demo?`<a href="${f.demo}" target="_blank" rel="noopener noreferrer">${f.demoLabel} ↗</a>`:''}${f.email?`<a href="mailto:${f.email}">${f.email} ↗</a>`:''}</div>
        </aside><div class="file-text"><p>${escapeText(f.lead)}</p>${paragraphs(f.paragraphs)}${(f.sections||[]).map(section=>`<section class="project-section"><h3>${escapeText(section.title)}</h3>${paragraphs(section.paragraphs)}</section>`).join('')}</div></div>
        <div class="sheet-bottom"><span>PERSONAL ARCHIVE</span><span>${String(files.indexOf(f)+1).padStart(2,'0')} / ${String(files.length).padStart(2,'0')}</span></div>
      </div>
      ${id==='rebind'?'<section class="source-material"><h2>材料：原页与重排</h2><figure><img src="materials/textrebind/assets/summary.jpg" alt="《做哲学》第一章总结页扫描节选" width="1500" height="936" loading="lazy"><figcaption>项目现有对照材料：《做哲学》第一章总结页节选。书籍文字与扫描图版权归相应权利人。</figcaption></figure><a href="materials/textrebind/index.html" target="_blank" rel="noopener noreferrer">打开阅读对照演示 ↗</a></section>':''}
    </article><footer class="case-bottom"><a href="#">← 返回档案</a><span>LAIA’S FILES / 2026</span></footer>
  </div>`;
  window.scrollTo(0,0);out.querySelector('h1').tabIndex=-1;out.querySelector('h1').focus({preventScroll:true});
}
render();
addEventListener('keydown',e=>{if(e.key==='Escape'){if(lastFile)location.hash='';else{pinned=-1;pose()}}});
