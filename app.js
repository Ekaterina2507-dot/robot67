const stages=[
  {icon:'⌖',title:'Zamów odbiór',text:'Wskaż lokalizację i wybierz dogodny termin wizyty robota.',status:'Termin przykładowy: dziś, 14:30'},
  {icon:'♻',title:'Robot jest na miejscu',text:'Przekaż opakowania do mobilnego punktu odbioru. Robot przygotuje je do dalszego przetwarzania.',status:'Status demonstracyjny: odbiór w toku'},
  {icon:'✓',title:'Zwrot zakończony',text:'Cyfrowe potwierdzenie oraz informacja o należnej kaucji dostępne są w aplikacji.',status:'Potwierdzenie demonstracyjne: 12 opakowań'}
];
function showStep(i){
  document.querySelectorAll('.step').forEach((el,j)=>{el.classList.toggle('active',i===j);el.setAttribute('aria-pressed',String(i===j));});
  const s=stages[i];
  document.getElementById('phone-content').innerHTML='<div class="phone-icon" aria-hidden="true">'+s.icon+'</div><h3>'+s.title+'</h3><p>'+s.text+'</p><div class="phone-status">'+s.status+'</div>';
}
document.querySelectorAll('.step').forEach(el=>el.addEventListener('click',()=>showStep(Number(el.dataset.step))));
showStep(0);
const data={
  bottles:{title:'Liczba zebranych opakowań',unit:'Rocznie, w mln sztuk',values:[.3,1.2,3,5.8,9.5],labels:['300 tys.','1,2 mln','3 mln','5,8 mln','9,5 mln'],max:12},
  revenue:{title:'Przychody ReTurn Robotics',unit:'Rocznie, w mln zł',values:[.4,1.1,2.4,4.2,6.8],labels:['0,4 mln','1,1 mln','2,4 mln','4,2 mln','6,8 mln'],max:8}
};
function showChart(type){
  const d=data[type];
  document.getElementById('chart-title').textContent=d.title;
  document.getElementById('chart-unit').textContent=d.unit;
  const chart=document.getElementById('chart');
  chart.setAttribute('aria-label',d.title+': '+d.labels.map((v,i)=>(2026+i)+': '+v).join(', ')+'. Scenariusz przykładowy.');
  chart.innerHTML=d.values.map((v,i)=>'<div class="bar-col"><div class="bar-value">'+d.labels[i]+'</div><div class="bar" style="--h:'+(v/d.max*90)+'%"></div><div class="bar-year">'+(2026+i)+'</div></div>').join('');
  document.querySelectorAll('[data-chart]').forEach(el=>{el.classList.toggle('selected',el.dataset.chart===type);el.setAttribute('aria-pressed',String(el.dataset.chart===type));});
}
document.querySelectorAll('[data-chart]').forEach(el=>el.addEventListener('click',()=>showChart(el.dataset.chart)));
showChart('bottles');
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰';menu.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';menu.setAttribute('aria-label','Otwórz menu');}));
