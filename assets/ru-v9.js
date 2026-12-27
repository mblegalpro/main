(()=>{
'use strict';
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const menu=one('nav'),btn=one('.burger');
function close(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){close();btn.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.burger')&&(!e.target.closest('nav')||e.target.closest('nav a')))close()});
const q=one('#q'),aud=one('#aud'),cat=one('#cat');
if(q){
 const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim();
 const items=all('#results details').map(el=>({el,text:norm(el.dataset.words+' '+el.querySelector('summary').textContent+' '+el.querySelector('p').textContent+' '+el.querySelectorAll('a.link')[el.querySelectorAll('a.link').length-2].textContent)}));
 const note=one('#results .note');note.setAttribute('aria-live','polite');
 function filter(){
  const words=norm(q.value).split(' ');let a=0,b=0;
  for(const {el,text} of items){
   const d=el.dataset;
   el.hidden=!!((cat.value&&d.practice!==cat.value)||(aud.value&&!d.audience.split('|').includes(aud.value))||!words.every(w=>text.includes(w)));
   if(!el.hidden){if(d.key.startsWith('v9-'))a++;else b++}
  }
  one('#results h2').hidden=!b;
  note.textContent=a+b?'Услуг по практикам — '+a+' · Отдельных задач — '+b:'Совпадений нет. Измените запрос или сбросьте фильтры.'
 }
 q.oninput=cat.onchange=aud.onchange=filter;
 one('.filter button').onclick=()=>{q.value=cat.value=aud.value='';filter();q.focus()};
 const params=new URLSearchParams(location.search);q.value=params.get('q')||'';filter()
}
function restore(){
 const hash=location.hash.slice(1);
 const item=document.getElementById(hash);
 if(item?.matches('details[data-key]')){
  for(let n=item;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;
  item.scrollIntoView({block:'start'})
 }
 if(item?.matches('.sector')){item.querySelector('details').open=true;item.scrollIntoView({block:'start'})}
 const selected=one('#selected-service');
 if(selected){
  const k=new URLSearchParams(hash||location.search).get('service'),names=JSON.parse(one('#service-names').textContent);
  const title=Object.hasOwn(names,k)?names[k]:'';
  selected.hidden=!title;selected.textContent=title;
  one('.lc-mail').href='mailto:mblegalofficial@gmail.com'+(title?'?subject='+encodeURIComponent(title):'');
  if(title&&/^[bpw]/.test(k))all('header a[lang="en"]').forEach(a=>a.hash='service='+encodeURIComponent(k))
 }
}
restore();window.addEventListener('hashchange',restore);
const clock=one('#lc-t');
if(clock){
 const fmt=new Intl.DateTimeFormat('ru',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit'});
 function tick(){clock.textContent=fmt.format(new Date())}
 tick();setInterval(tick,15000)
}
})();
