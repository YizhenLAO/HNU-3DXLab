(() => {
'use strict';
const $ = s => document.querySelector(s);
const main = $('#main'), modal = $('#viewer'), papers = window.PAPERS;
const pages = {
  home:['Home','首页'],research:['Research','研究'],publications:['Publications','论文'],
  people:['People','成员'],news:['News','动态'],join:['Join us','加入我们']
};
const cats={paper:['Publication','论文'],award:['Award','获奖'],talk:['Talk','报告']};
const icons={
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
  back:'<path d="M19 12H5m6-6-6 6 6 6"/>',
  up:'<path d="M12 19V5m-6 6 6-6 6 6"/>',
  out:'<path d="M5 19 19 5M6 5h13v13"/>',
  play:'<path d="M7 4.7v14.6L19 12z" fill="currentColor" stroke="none"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M3 12h18"/>',
  menu:'<path d="M2 8h20M2 16h20"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l5 5"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>'
};
const icon = id => '<svg viewBox="0 0 24 24" aria-hidden="true" class="icon">'+icons[id]+'</svg>';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let zh = new URLSearchParams(location.search).get('lang')==='zh';
const t = pair => pair[zh?1:0];
const tx = (a,b) => zh?b:a;
const ext = (href,content,cls='textlink') => '<a class="'+cls+'" href="'+esc(href)+'" target="_blank" rel="noopener">'+content+icon('out')+'</a>';
const inner = (id,content,cls='textlink',arrow='arrow') => '<a class="'+cls+'" href="#'+id+'">'+content+icon(arrow)+'</a>';
const two = n => String(n).padStart(2,'0');
let current='home', slide=0, year='', query='', genre='all', shown=[], zoom=0;
const brand = () => '<a class="brand" href="#home"><img src="assets/mark.svg" width="41" height="41" alt="">'+tx('HNU 3DX-Lab','湖南大学3DX-Lab课题组')+'</a>';
const address = () => '<a class="email" href="mailto:'+LAB.email+'">'+LAB.email+icon('out')+'</a>';
const title = p => esc(zh && p.zh || p.title);
const head = (name,lead='') => '<div class="pagehead"><h1>'+name+'</h1>'+(lead?'<p>'+lead+'</p>':'')+'</div>';
const kicker = txt => '<div class="eyebrow"><i aria-hidden="true"></i>'+txt+'</div>';
const pad = html => '<div class="wrap inner">'+html+'</div>';
const name = () => tx('Yizhen Lao','劳奕臻');
const heroSource = (a,i) => '<img class="piece piece-'+a.id+(slide===i?' active':'')+'" width="1536" height="1024" alt="'+t(a.image)+'" aria-hidden="'+(slide!==i)+'" src="assets/'+a.id+'.webp" srcset="assets/'+a.id+'-s.webp 860w,assets/'+a.id+'.webp 1536w" sizes="(max-width: 740px) 98vw, 55vw" fetchpriority="'+(slide===i?'high':'low')+'">';

function shell(){
  document.documentElement.lang=zh?'zh-CN':'en';
  document.title=(current==='home'?'':t(pages[current])+' · ')+tx('HNU 3DX-Lab','湖南大学3DX-Lab课题组');
  $('.skip').textContent=tx('Skip to content','跳到正文');
  const nav=Object.entries(pages).filter(([k])=>k!=='join').map(([k,v])=>'<a href="#'+k+'"'+(current===k?' aria-current="page"':'')+'>'+t(v)+'</a>').join('');
  $('#header').innerHTML='<div class="wrap header-row">'+brand()+
    '<nav id="navigation" aria-label="'+tx('Main','主导航')+'">'+nav+inner('join',t(pages.join),'mobilejoin','out')+'</nav>'+
    '<div class="head-actions"><button class="lang" data-action="lang">'+icon('globe')+tx('中文','EN')+'</button>'+
    inner('join',t(pages.join),'join','out')+'<button class="toggle" aria-expanded="false" aria-controls="navigation" aria-label="'+tx('Menu','菜单')+'" data-action="menu">'+icon('menu')+'</button></div></div>';
  $('#footer').innerHTML='<div class="wrap foot">'+brand()+'<div>'+ext(LAB.school,tx('School of Design, Hunan University','湖南大学设计艺术学院'))+'<p>'+tx('Changsha, China','中国 · 长沙')+'</p></div>'+address()+
    '<button class="circle" data-action="top" aria-label="'+tx('Back to top','回到顶部')+'">'+icon('up')+'</button></div>';
}
function newsList(items){
  return '<div class="news-list">'+items.map(([date,cat,label,link])=>ext(link,
    '<span class="date">'+date+'</span><span class="cat">'+t(cats[cat])+'</span><span class="news-name">'+t(label)+'</span>','story')).join('')+'</div>';
}
function arrows(action){
  return [-1,1].map(n=>'<button class="circle" data-action="'+action+'" data-step="'+n+'" aria-label="'+(n===1?tx('Next','下一张'):tx('Previous','上一张'))+'">'+icon(n===1?'arrow':'back')+'</button>').join('');
}
function caption(){
  const a=LAB.areas[slide];
  return '<span class="fig-num">FIG. '+two(slide+1)+'</span><span class="rule"></span><a href="#research/'+a.id+'">'+t(a.name)+'</a>';
}
function cards(){
  return '<div class="cards">'+LAB.areas.map((a,i)=>'<a class="card" href="#research/'+a.id+'"><div class="photo"><img src="assets/work-'+a.work+'.jpg" loading="lazy" alt=""></div><div class="card-title"><span class="num">'+two(i+1)+'</span><h3>'+t(a.name)+'</h3>'+icon('out')+'</div><p>'+t(a.intro)+'</p></a>').join('')+'</div>';
}
function home(){
  return '<section class="hero wrap">'+
  '<div class="hero-copy">'+kicker(tx('Hunan University <b>/</b> School of Design','湖南大学 <b>/</b> 设计艺术学院'))+
  '<h1>3DX-Lab</h1><p>'+tx('We explore the intersection of 3D computer vision, immersive interaction, and digital heritage.','我们在三维计算机视觉、沉浸式交互与数字文化遗产的交叉领域开展研究。')+'</p>'+
  '<div class="actions">'+inner('research',tx('Explore research','探索研究'),'pill')+
  '<button class="film" data-action="film"><span>'+icon('play')+'</span>'+tx('Watch showreel','观看短片')+'</button></div></div>'+
  '<figure class="stage" aria-label="'+tx('Research in three images','研究主题图')+'"><div class="artwork">'+LAB.areas.map(heroSource).join('')+
  '<i class="cross c1"></i><i class="cross c2"></i><i class="cross c3"></i><i class="cross c4"></i></div>'+
  '<figcaption><div id="label" aria-live="polite">'+caption()+'</div><div class="switches">'+arrows('slide')+'</div></figcaption></figure></section>'+
  '<section class="band"><div class="wrap split"><div class="block-title"><h2>'+tx('Latest news','最新动态')+'</h2>'+inner('news',tx('All news','全部动态'))+'</div>'+newsList(LAB.news.slice(0,3))+'</div></section>'+
  '<section class="wrap block"><div class="sectiontitle"><h2>'+tx('Research areas','研究方向')+'</h2>'+inner('research',tx('All research','全部研究'))+'</div>'+cards()+'</section>'+
  '<section class="wrap block picks"><div class="sectiontitle"><h2>'+tx('Selected publications','代表性论文')+'</h2>'+inner('publications',tx('All publications','全部论文'))+'</div>'+paperList(shown)+'</section>'+joinBand();
}
function joinBand(){
  return '<section class="joinband"><div class="wrap"><h2>'+tx('Work with us','与我们一起研究')+'</h2>'+inner('join',tx('Join the lab','加入课题组'),'pill','out')+'</div></section>';
}
function news(){
  const opts={all:['All','全部'],...cats};
  return pad(head(tx('Lab news','课题组动态'))+'<div class="filters">'+Object.entries(opts).map(([id,label])=>'<button data-action="genre" data-id="'+id+'" aria-pressed="'+(id===genre)+'">'+t(label)+'</button>').join('')+'</div>'+newsList(LAB.news.filter(n=>genre==='all'||genre===n[1])));
}
function research(id){
  const a=LAB.areas.find(a=>a.id===id);
  if(!a)return pad(head(tx('Research','研究方向'),tx('From a camera’s first glimpse of a scene to a weaver’s choice of pattern, we study how digital tools can support the way people see and make.','从相机看见的场景，到织娘手中的纹样，我们研究数字技术怎样帮助人们感知和创作。'))+cards())+joinBand();
  return pad(inner('research',tx('All research','全部研究'),'backlink','back')+
    '<div class="area-lead"><div><h1>'+t(a.name)+'</h1><p>'+t(a.text)+'</p></div><img src="assets/'+a.id+'.webp" alt="'+t(a.image)+'"></div>'+
    '<div class="projects">'+a.projects.map(proj=>{
      const p=proj.paper && papers.find(p=>p.thumbnail===proj.paper);
      const text=p?tx(p.graphicalAbstract.en,p.graphicalAbstract.zh):t(proj.text);
      return '<article class="project"><div><div class="meta">'+(p?venue(p):t(proj.meta))+'</div><h2>'+t(proj.title)+'</h2></div><div><p>'+esc(text)+'</p>'+(p?resources(p):ext(proj.url,t(proj.action)))+'</div></article>';
    }).join('')+'</div><nav class="areas">'+LAB.areas.filter(v=>v!==a).map(v=>inner('research/'+v.id,t(v.name))).join('')+'</nav>');
}
function venue(p){
  const v=p.venue.replace(/,?\s*\d{4}\s*$/,'').trim().replace(/[.。]$/,'');
  return esc(v).replace(/\(([^)]+)\)$/,'(<strong>$1</strong>)')+' · '+p.year;
}
function resources(p){
  const labels={Project:['Project','项目'],Video:['Video','视频'],Code:['Code','代码'],Data:['Data','数据'],Supplement:['Supplement','补充材料'],review:['under review','审核中'],ieee:['IEEE Xplore','IEEE Xplore'],preprint:['preprint','预印本'],coming:['coming soon','即将开放']};
  return '<div class="resources">'+p.links.map(l=>ext(l.url,(labels[l.label]?t(labels[l.label]):esc(l.label))+(l.note?' ('+t(labels[l.note])+')':''))).join('')+'</div>';
}
function paperList(items){
  if(!items.length)return '<div class="empty"><h3>'+tx('No matching publications','未找到符合条件的论文')+'</h3><button class="textlink" data-action="clear">'+tx('Clear filters','清除筛选条件')+icon('close')+'</button></div>';
  return '<div class="papers">'+items.map((p,i)=>
    '<article class="paper"><button class="thumb" data-action="preview" data-id="'+i+'" aria-label="'+tx('View illustration for ','查看图形摘要 ')+title(p)+'"><img width="128" height="128" loading="lazy" src="assets/thumbnails/'+p.thumbnail+'" alt=""></button>'+
    '<div><div class="meta">'+venue(p)+'</div><h3>'+ext(p.article||p.links[0].url,title(p),'pname')+'</h3><p>'+esc(p.authors)+'</p>'+resources(p)+'</div></article>').join('')+'</div>';
}
function filter(){
  const words=query.toLowerCase().trim().split(/\s+/);
  shown=papers.filter(p=>(!year||String(p.year)===year) && words.every(x=>[p.title,p.zh,p.venue,p.authors,p.year].join(' ').toLowerCase().includes(x)));
  $('#results').innerHTML=paperList(shown);
  $('#count').textContent=tx(shown.length+(shown.length===1?' result':' results'),shown.length+' 篇');
}
function archive(){
  const years=[...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a);
  const hint=tx('Search by title, author or venue','搜索标题、作者、会议或期刊');
  return pad(head(t(pages.publications))+'<div class="searchbar"><label class="search">'+icon('search')+
  '<input id="query" type="search" aria-label="'+hint+'" placeholder="'+hint+'" value="'+esc(query)+'"></label>'+
  '<select id="years" aria-label="'+tx('Filter by year','按年份筛选')+'"><option value="">'+tx('All years','全部年份')+'</option>'+years.map(y=>'<option '+(String(y)===year?'selected':'')+'>'+y+'</option>').join('')+'</select></div>'+
  '<div class="results-note"><span id="count" aria-live="polite"></span><span>'+tx('# Equal contribution　* Corresponding author','# 共同第一作者　* 通讯作者')+'</span></div><div id="results"></div>');
}
function people(){
  return pad(head(t(pages.people))+'<div class="profile"><img src="assets/director.webp" alt="'+name()+'"><div>'+kicker(tx('Principal investigator','课题组负责人'))+
  '<h2>'+name()+'</h2><p>'+tx('Professor, School of Design, Hunan University','湖南大学设计艺术学院教授')+'</p>'+
  '<p>'+tx('Yizhen Lao studies computer vision and media computing, with a focus on immersive perception, interaction design and the digitization of cultural heritage.','劳奕臻的研究涵盖计算机视觉、媒体计算、沉浸感知与交互设计，以及文化遗产数字化。')+'</p><div class="resources">'+ext(LAB.director,tx('Personal website','个人主页'))+ext(LAB.profile,tx('Faculty profile','学院主页'))+address()+'</div></div></div>'+
  '<section class="split team"><h2>'+tx('Project teams','项目团队')+'</h2><div>'+LAB.teams.map(g=>'<div>'+ext(g.url,t(g.label))+'<p>'+t(g.names)+'</p></div>').join('')+'</div></section>'+
  '<section class="split team"><h2>'+tx('Graduate alumni','往届研究生')+'</h2><div>'+LAB.alumni.map(([date,en,cn])=>'<div><span class="meta">'+date+'</span><p>'+tx(en,cn)+'</p></div>').join('')+'</div></section>')+joinBand();
}
function join(){
  return pad(head(t(pages.join),tx('We welcome students, postdoctoral researchers and collaborators at the School of Design in Changsha.','欢迎有志于计算机视觉与交互设计的同学、博士后和合作伙伴，加入我们在长沙开展的研究。'))+
    '<div class="contact">'+address()+'<button data-action="copy" class="textlink">'+icon('copy')+'<span aria-live="polite">'+tx('Copy email','复制邮箱')+'</span></button></div>'+
    '<div class="projects">'+[
      [tx('Students','学生申请'),tx('Undergraduate, master’s and doctoral students interested in computer vision or interaction design can send a CV and transcript to Prof. Lao. We welcome backgrounds in computing, design, mathematics and automation.','对计算机视觉或交互设计感兴趣的本科生、硕士生和博士生，可将简历和成绩单发给劳奕臻教授。欢迎计算机、设计、数学、自动化等专业背景的同学。')],
      [tx('Postdoctoral research','博士后研究'),tx('We welcome postdoctoral inquiries throughout the year. Write to Prof. Lao about your research interests and how they connect to the group’s work.','课题组长期招聘博士后。欢迎来信介绍您的研究兴趣，以及希望与课题组共同探索的问题。')],
      [tx('Collaboration','研究合作'),tx('For joint projects, talks or visits, email us with a short introduction to your work and the question you would like to explore.','如希望开展联合研究、学术报告或交流访问，请来信简单介绍您的工作和希望探讨的问题。')]
    ].map(([h,p])=>'<section class="project"><h2>'+h+'</h2><p>'+p+'</p></section>').join('')+'</div>'+ext(LAB.profile,tx('Faculty profile and recruitment information','学院主页与招生信息')));
}
function switchSlide(step){
  if(current!=='home')return;
  slide=(slide+step+LAB.areas.length)%LAB.areas.length;
  document.querySelectorAll('.piece').forEach((el,i)=>{
    el.classList.toggle('active',i===slide);
    el.setAttribute('aria-hidden',i!==slide);
  });
  $('#label').innerHTML=caption();
}
function showViewer(film){
  modal.className=film?'cinema':'gallery';
  modal.innerHTML='<div class="toolbar"><div id="dialog-title">'+(film?tx('3DX-Lab showreel','3DX-Lab 研究短片'):tx('Graphical abstract','图形摘要'))+'</div>'+
    (film?'':'<span class="counter"></span>'+(shown.length>1?arrows('art'):''))+
    '<button autofocus class="circle" data-action="close" aria-label="'+tx('Close','关闭')+'">'+icon('close')+'</button></div>'+
    (film?'<video controls playsinline autoplay muted src="assets/reel.mp4" aria-label="'+tx('Silent montage of point cloud segmentation, 3D reconstruction and brocade design','无声短片，展示点云分割、三维重建和侗锦设计')+'"></video>':'<div class="detail" aria-live="polite"></div>');
  if(!film)showArt(0);
  modal.showModal();
}
function showArt(step){
  zoom=(zoom+step+shown.length)%shown.length;
  const p=shown[zoom];
  $('#viewer .counter').textContent=(zoom+1)+' / '+shown.length;
  $('#viewer .detail').innerHTML='<img src="assets/abstracts/'+p.thumbnail+'" alt="'+title(p)+'" width="600" height="600"><div><h3>'+title(p)+'</h3><p>'+esc(tx(p.graphicalAbstract.en,p.graphicalAbstract.zh))+'</p>'+resources(p)+'</div>';
  modal.scrollTop=0;
}
function menu(open){
  const el=$('.toggle');
  el.setAttribute('aria-expanded',String(open));
  el.innerHTML=icon(open?'close':'menu');
  $('#header').classList.toggle('open',open);
}
function render(reset=true){
  const [route,sub]=location.hash.slice(1).split('/');
  current=Object.hasOwn(pages,route)?route:'home';
  if(modal.open)modal.close();
  if(current==='home')shown=[papers[0],papers[4],papers[11]];
  $('#header').classList.remove('open');
  shell();
  main.innerHTML=({home,research,news,publications:archive,people,join})[current](sub);
  if(current==='publications')filter();
  if(reset){window.scrollTo(0,0);main.focus({preventScroll:true});}
}
document.addEventListener('click',async e=>{
  const btn=e.target.closest('[data-action]');
  if(e.target.closest('.skip')){e.preventDefault();main.focus();return}
  if(!btn){
    if(e.target===modal)modal.close();
    if($('#header').classList.contains('open'))menu(false);
    const link=e.target.closest('a');
    if(link&&link.hash===location.hash&&link.origin===location.origin&&link.pathname===location.pathname)window.scrollTo(0,0);
    return;
  }
  const {action,id,step}=btn.dataset;
  switch(action){
    case 'menu':menu(!$('#header').classList.contains('open'));break;
    case 'lang':{
      zh=!zh;
      const url=new URL(location.href);
      if(zh)url.searchParams.set('lang','zh');else url.searchParams.delete('lang');
      try{history.replaceState(null,'',url.href)}catch{}render(false);break;}
    case 'slide':switchSlide(Number(step));break;
    case 'top':window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});break;
    case 'film':showViewer(true);break;
    case 'close':modal.close();break;
    case 'art':showArt(Number(step));break;
    case 'preview':zoom=Number(id);showViewer(false);break;
    case 'genre':genre=id;render(false);break;
    case 'clear':query=year='';$('#query').value='';$('#years').value='';filter();$('#query').focus();break;
    case 'copy':
      try {await navigator.clipboard.writeText(LAB.email);btn.querySelector('span').textContent=tx('Copied','已复制');}
      catch{const r=document.createRange();r.selectNodeContents($('.contact .email'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);btn.querySelector('span').textContent=tx('Select and copy','请选择并复制');}
      break;
  }
});
main.addEventListener('input',e=>{if(e.target.id==='query'){query=e.target.value;filter()}});
main.addEventListener('change',e=>{if(e.target.id==='years'){year=e.target.value;filter()}});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('#header').classList.contains('open')){menu(false);$('.toggle').focus()}
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  const n=e.key==='ArrowLeft'?-1:1;
  if(modal.open&&modal.classList.contains('gallery'))showArt(n);
  else if(!modal.open&&e.target.closest('.stage'))switchSlide(n);
});
let startX,startY;
main.addEventListener('touchstart',e=>{
  startX=e.target.closest('.artwork')?e.touches[0].clientX:null;
  startY=e.touches[0].clientY;
},{passive:true});
main.addEventListener('touchend',e=>{
  const end=e.changedTouches[0];
  if(startX!=null&&Math.abs(end.clientX-startX)>48&&Math.abs(end.clientY-startY)<45)switchSlide(end.clientX<startX?1:-1);
  startX=null;
},{passive:true});
modal.addEventListener('close',()=>{if(!modal.open){modal.querySelector('video')?.pause();modal.replaceChildren()}});
window.addEventListener('hashchange',()=>render());
render(false);
})();
