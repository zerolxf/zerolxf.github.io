(() => {
'use strict';
const root=document.getElementById('rk');
if(!root)return;
const $=(s,p=root)=>p.querySelector(s), all=(s,p=root)=>Array.from(p.querySelectorAll(s));
// A single outline serves both the paper margin and the compact reader.
function installContents(){
 const dock=$('.idx-dock'), nav=$('#rk-index'), sheet=$('#rk-sections');
 if(!dock||!nav||!sheet||typeof sheet.showModal!=='function')return;
 const trigger=$('.idx-trigger'), locationText=$('.idx-loc'), slot=$('.idx-slot');
 const list=$('.idx-body',nav), indices=all('a[href^="#"]',list).map(link=>({
  link, group:link.closest('.idx-group'), target:document.getElementById(link.hash.slice(1))
 })).filter(item=>item.target);
 const narrow=matchMedia('(max-width:1023px)');
 const summary=locationText.textContent;
 let positions=[],active=null, end=1, frame=0;
 function keepInView(center=false){
  if(!active){list.scrollTop=0;return}
  if(narrow.matches&&!sheet.open)return;
  const rect=active.link.getBoundingClientRect(), view=list.getBoundingClientRect();
  if(rect.top<view.top||rect.bottom>view.bottom){
   const pad=Math.min(60,view.height*.22);
   list.scrollTop+=center?(rect.top+rect.bottom-view.top-view.bottom)*.5:
    rect.top<view.top?rect.top-view.top-pad:rect.bottom-view.bottom+pad;
  }
 }
 function select(entry){
  if(active===entry)return;
  if(active){
   active.link.removeAttribute('aria-current');
   if(active.group)active.group.classList.remove('is-here');
  }
  active=entry;
  if(active){
   active.link.setAttribute('aria-current','location');
   if(active.group)active.group.classList.add('is-here');
  }
  locationText.textContent=active?active.link.textContent.trim():summary;
  keepInView();
 }
 function track(){
  frame=0;
  const y=Math.max(0,window.scrollY), line=y+(narrow.matches?98:76);
  let lo=0, hi=positions.length;
  while(lo<hi){const mid=(lo+hi)>>1;if(positions[mid]<=line)lo=mid+1;else hi=mid}
  select(indices[lo-1]||null);
  if(narrow.matches)dock.style.setProperty('--idx-progress',Math.min(1,y/end).toFixed(4));
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(track)}
 function measure(){
  const y=window.scrollY;
  positions=indices.map(({target})=>target.getBoundingClientRect().top+y);
  end=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  schedule();
 }
 function resetButton(){trigger.setAttribute('aria-expanded','false')}
 function closeMenu(){if(sheet.open)sheet.close();resetButton()}
 function relayout(){
  closeMenu();
  (narrow.matches?sheet:slot).appendChild(nav);
  dock.classList.add('is-ready');
  measure();keepInView(true);
 }
 trigger.addEventListener('click',()=>{
  if(sheet.open||!narrow.matches)return;
  sheet.showModal();
  trigger.setAttribute('aria-expanded','true');
  keepInView(true);
 });
 $('.idx-dismiss',nav).addEventListener('click',closeMenu);
 sheet.addEventListener('close',resetButton);
 sheet.addEventListener('click',e=>{
  if(e.target!==sheet)return;
  const rect=sheet.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeMenu();
 });
 nav.addEventListener('click',event=>{
  const a=event.target.closest('a[href^="#"]');
  if(!a||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  const target=document.getElementById(a.hash.slice(1));
  if(!target)return;
  closeMenu();
  if(target.tagName==='DETAILS')target.open=true;
  if(target!==document.getElementById('content')){
   // Move keyboard focus to the requested section without a second scroll.
   if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
   target.focus({preventScroll:true});
  }
  measure();
 });
 if(narrow.addEventListener)narrow.addEventListener('change',relayout);
 else narrow.addListener(relayout);
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',measure);
 window.addEventListener('hashchange',measure);
 window.addEventListener('pageshow',measure);
 root.addEventListener('toggle',measure,true);
 if(window.ResizeObserver)new ResizeObserver(measure).observe(root);
 if(document.fonts)document.fonts.ready.then(measure);
 relayout();
}
installContents();


const viewer=$('#rk-view'), stage=$('.zoomstage'), zoom=$('[data-zoom]');
let original, filename, math, focusSource;
function openFigure(svg,tag,label,isMath=false){
 if(!viewer.showModal)return;
 math=isMath;original=svg;focusSource=document.activeElement;
 filename='ranking-'+tag.replace('图 ','fig-').replace('公式 ','equation-').replace(' · ','-').toLowerCase()+'.svg';
 $('.vtools span').textContent=tag;
 $('.va').textContent=label;
 zoom.textContent=isMath?'复制 TeX':'放大';
 let clone=svg.cloneNode(true);
 clone.removeAttribute('tabindex');clone.setAttribute('role','img');
 all('marker',clone).forEach(marker=>{marker.id='large-'+marker.id});
 all('[marker-end]',clone).forEach(line=>line.setAttribute('marker-end',line.getAttribute('marker-end').replace('url(#','url(#large-')));
 const box=clone.viewBox.baseVal;
 clone.style.setProperty('--ratio',box.width/box.height);
 const compact=window.matchMedia('(max-width:620px)').matches;
 clone.style.setProperty('--zoomed',(compact?Math.max(box.width,Math.min(580,box.width*1.35)):Math.max(700,box.width*1.8))+'px');
 if(!math&&tag==='图 C'&&box.width>1000)clone.style.setProperty('--zoomed',box.width+'px');
 if(math){clone.style.setProperty('--w',Math.max(420,box.width*3.4)+'px')}
 stage.replaceChildren(clone); viewer.showModal();stage.scrollTo(0,0);
}
all('figure').forEach((fig,i)=>{
 const panels=all('.r-panel',fig);
 panels.forEach((svg,j)=>{
  const tag=(fig.dataset.fig||'图 '+(i+1))+(panels.length===1?'':' · '+String.fromCharCode(97+j));
  svg.tabIndex=0;svg.setAttribute('role','button');
  svg.setAttribute('aria-label','放大'+tag+'，'+$('title',svg).textContent);
  const show=()=>openFigure(svg,tag,$('title',svg).textContent);
  svg.addEventListener('click',show);
  svg.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show()}});
 });
});
all('.equation').forEach((box,j)=>{
 const m=$('.math',box), a=$('.eqscroll',box), no=$('.enum',box);
 const show=()=>openFigure(m,'公式 '+(no?no.textContent.slice(1,-1):'S'+(j+1)),m.getAttribute('aria-label'),true);
 a.title='查看公式并复制 LaTeX';a.setAttribute('role','button');a.setAttribute('aria-label','查看公式并复制 LaTeX，'+m.getAttribute('aria-label'));
 a.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show()}});
 a.addEventListener('click',show);
});
$('[data-close]').onclick=()=>viewer.close();
viewer.addEventListener('close',()=>{stage.replaceChildren();if(focusSource)focusSource.focus({preventScroll:true})});
viewer.addEventListener('click',e=>{
 if(e.target!==viewer)return;
 const b=viewer.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)viewer.close();
});
zoom.onclick=async()=>{
 if(math){
  try{await navigator.clipboard.writeText($('.va').textContent);zoom.textContent='已复制'}
  catch{const range=document.createRange();range.selectNodeContents($('.va'));window.getSelection().removeAllRanges();window.getSelection().addRange(range);zoom.textContent='已选中'}
  return;
 }
 const on=stage.firstElementChild.classList.toggle('plus');
 zoom.textContent=on?'全图':'放大';stage.scrollTo(0,0);
};
$('[data-save]').onclick=()=>{
 const copy=original.cloneNode(true),view=copy.viewBox.baseVal;
 copy.setAttribute('role','img');copy.removeAttribute('tabindex');copy.removeAttribute('style');copy.removeAttribute('class');
 copy.setAttribute('aria-label',$('.va').textContent);
 copy.setAttribute('width',Math.round(2*view.width));copy.setAttribute('height',Math.round(2*view.height));
 if(math){
  copy.setAttribute('fill','#1d3536');copy.setAttribute('stroke','none');
  const group=document.getElementById($('use',copy).getAttribute('href').slice(1)).cloneNode(true);
  const ids=new Set(all('use',group).map(el=>el.getAttribute('href').slice(1)));
  const defs=document.createElementNS('http://www.w3.org/2000/svg','defs');
  ids.forEach(id=>defs.appendChild(document.getElementById(id).cloneNode(true)));defs.appendChild(group);copy.prepend(defs);
 }else{
  copy.setAttribute('fill','none');copy.setAttribute('stroke','none');
  const bg=document.createElementNS('http://www.w3.org/2000/svg','rect');
  bg.setAttribute('width','100%');bg.setAttribute('height','100%');bg.setAttribute('fill','#fbfaf6');copy.prepend(bg);
 }
 const data=new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml;charset=utf-8'});
 const link=document.createElement('a');link.href=URL.createObjectURL(data);link.download=filename;
 viewer.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};
function reveal(){
 const anchor=document.getElementById(location.hash.slice(1));
 if(!anchor||!root.contains(anchor))return;
 const details=anchor.closest('details');
 if(details&&!details.open){details.open=true;requestAnimationFrame(()=>anchor.scrollIntoView())}
}
addEventListener('hashchange',reveal);reveal();
all('a[href^="#s"]').forEach(link=>link.addEventListener('click',()=>{
 const dest=document.getElementById(link.hash.slice(1));if(dest&&dest.matches('details'))dest.open=true;
}));

function recalc(){
 const [n,w,B,k,M]=all('.sliders select').map(x=>Number(x.value)),m=n/B;
 let pairs=0;for(let j=0;j<m;j++)pairs+=B*B*Math.min(k,j)+B*(B+1)/2;
 const vals=[n*n,n*(n+1)/2,n*w-w*(w-1)/2,pairs,M*n+M*M,n];
 all('#labrows .labrow').forEach((row,j)=>{
  let pct=vals[j]*100/vals[0];$('output',row).textContent=vals[j].toLocaleString('en-US');$('.labbar i',row).style.width=pct+'%';$('.pct',row).textContent=pct.toFixed(3)+'%';
 });
 $('#route').textContent=(B*m*(m-1)/2).toLocaleString('en-US');
 $('#routedetail').textContent='共 '+m+' 块。每个查询对已结束的块逐一打分，再选至多 '+Math.min(m-1,k)+' 块。';
 $('#labvalues').textContent='N = '+n+'　W = '+w+'　B = '+B+'　k = '+k+'　M = '+M;
}
all('.sliders select').forEach(sel=>sel.onchange=recalc);recalc();
function requestCounts(n,c){
 const ua=8*(512*(2*n-511)/2+256*(1024-255)/2+128*(512-127)/2);
 const uh=8*(512*n+256*512+128*256);
 const stats=[[0,24*n],[ua,64*(n+768)],[0,192*n],[0,24*n],[uh,24576]];
 const totals=stats.map(([u,v])=>u+c*v);
 const diff=totals[4]-totals[0],saving=stats[0][1]-stats[4][1];
 const threshold=saving>0?Math.floor(uh/saving)+1:null;
 return {stats,totals,diff,threshold};
}
const narrowChart=window.matchMedia('(max-width:620px)');
function refreshRequest(){
 const n=Number($('#reqn').value), c=Number($('#reqc').value), fmt=x=>x.toLocaleString('en-US');
 const {stats,totals,diff,threshold}=requestCounts(n,c);
 $('#reqC').textContent=String(c);
 $('.rqvalues').textContent='历史长度 N = '+fmt(n)+'　候选数 C = '+c;
 all('[data-set]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.set===c)));
 all('[data-model]').forEach((r,i)=>{
  const vs=[...stats[i],totals[i]];vs.forEach((v,j)=>r.cells[j+1].textContent=fmt(v))
 });
 let txt='C = '+c+' 时，'+(diff?'HELIX 比 STCA '+(diff>0?'多':'少')+' '+fmt(Math.abs(diff))+' 对。':'两者配对数相同。');
 $('#rqcap').textContent=txt+(threshold?'按当前配置，候选数从 '+threshold+' 起，HELIX 的配对数更少。':'两者每增加一个候选所需的配对数相同，压缩成本无法通过增加候选数摊平。');
 const [a,b]=stats[4],k=stats[0][1],maxV=Math.max(512*k,a+512*b);
 const step=[2,4,5,8,10,15,20,25,30,50,75,100,120,150,200].find(v=>4e6*v>=maxV*1.03);
 const small=narrowChart.matches, top=small?93:55, bottom=small?424:273, X=t=>80+t*790/512,Y=v=>bottom-(bottom-top)*v/(4e6*step),pos=(x,y)=>'translate('+x+' '+y+')';
 const scope=$('#request .arch');
 scope.setAttribute('viewBox',small?'-16 0 936 550':'0 0 920 335');
 const lines=all(':scope > path:not([data-series])',scope), texts=all(':scope > text',scope);
 const move=(el,x,y)=>{el.setAttribute('x',x);el.setAttribute('y',y)};
 for(const el of all('text',scope))el.setAttribute('font-size',small?28:15);
 move(texts[0],small?30:70,small?38:24);
 [small?540:620,small?727:743].forEach((x,i)=>{
  lines[i].setAttribute('d','M'+x+' '+(small?38:24)+' h28');move(texts[i+1],x+37,small?38:24);
 });
 for(let i=0;i<5;i++){
  const y=bottom-i*(bottom-top)/4;lines[2+i].setAttribute('d','M80 '+y+' H870');
  move(texts[3+2*i],63,y);move(texts[4+2*i],X(i*128),bottom+(small?37:19));
 }
 lines[7].setAttribute('d','M80 '+top+' V'+bottom+' H870');
 move(texts[texts.length-1],475,small?515:318);
 $('[data-focus] path',scope).setAttribute('d','M0 '+top+' V'+bottom);
 $('[data-cross-label]',scope).setAttribute('y',small?-35:-20);
 $('title',scope).textContent='STCA 与 HELIX 配对数 · N = '+n+'，C = '+c;
 all('[data-grid]',scope).forEach((x,i)=>x.textContent=String(i*step));
 $('[data-series=s]',scope).setAttribute('d','M80 '+bottom+' L870 '+Y(512*k));
 $('[data-series=h]',scope).setAttribute('d','M80 '+Y(a)+' L870 '+Y(a+512*b));
 const p=k>b?a/(k-b):0, cross=$('[data-cross]',scope);
 cross.setAttribute('opacity',p>0&&p<=512?'1':'0');cross.setAttribute('transform',pos(X(p),Y(p*k)));
 $('[data-cross-label]',scope).textContent='C ≈ '+p.toFixed(1);
 $('[data-focus]',scope).setAttribute('transform',pos(X(c),0));
 all('[data-spot]',scope).forEach((x,i)=>x.setAttribute('cy',Y(i===0?totals[0]:totals[4])));
}
if(narrowChart.addEventListener)narrowChart.addEventListener('change',refreshRequest);
$('#reqn').onchange=refreshRequest; $('#reqc').oninput=refreshRequest;
all('[data-set]').forEach(x=>x.onclick=()=>{$('#reqc').value=x.dataset.set;refreshRequest()});
refreshRequest();

// Preserve the same tensor address through a transpose and, where present, its inverse.
all('.tracekit').forEach(kit=>{
 const [row,col]=all('select',kit),i=Number(kit.dataset.trace),h=i===2?3:4,w=12/h;
 const graph=$('#system-0'+i+' .r-panel'), slots=all('[data-cell]',graph);
 // A readable, indexed pair remains available when a full plate is scaled to a phone.
 const pair=elemTrace('div','trace-pair'), actions=elemTrace('div','trace-modes');
 function elemTrace(tag,cls,txt){
  const n=document.createElement(tag);n.className=cls;if(txt)n.textContent=txt;return n;
 }
 const open=elemTrace('button','trace-open','放大整图 ↗');open.type='button';
 open.onclick=()=>openFigure(graph,'图 '+i,$('title',graph).textContent);
 actions.appendChild(open);let inverse=false;
 const modes=(i===3?['Mix 转置','Revert 逆置换']:['Mix 转置']).map((n,k)=>{
  const b=elemTrace('button','trace-mode',n);b.type='button';
  b.onclick=()=>{inverse=Boolean(k);redraw()};actions.insertBefore(b,open);return b;
 });
 const figures=elemTrace('div','trace-figs');
 pair.append(actions,figures);kit.insertBefore(pair,$('output',kit));
 let tiles=[];
 function renderPair(){
  tiles=[];figures.replaceChildren();
  const seq=i===2?'UIC':'ABG',digits='₁₂₃₄';
  for(let p=0;p<2;p++){
   const flip=inverse?p===0:p===1,rows=flip?h:3,cols=flip?3:h;
   const panel=elemTrace('div','trace-matrix');
   panel.style.setProperty('--c',cols);
   const title=flip?(inverse?'头内输出':'按头排列')+'  '+h+' × '+3*w:(inverse?'位置还原':'按特征排列')+'  3 × 12';
   panel.appendChild(elemTrace('span','trace-title',title));
   for(let u=0;u<rows;u++)for(let v=0;v<cols;v++){
    const t=flip?v:u,j=flip?u:v;
    const cell=elemTrace('button','trace-tile row-'+t,seq[t]+(inverse?'′':'')+digits[j]);cell.type='button';
    cell.setAttribute('aria-label',title+'，第 '+(u+1)+' 行第 '+(v+1)+' 列');
    cell.onclick=()=>{row.value=t;col.value=j;redraw()};
    tiles.push([cell,t,j]);panel.appendChild(cell);
   }
   figures.appendChild(panel);
   if(!p)figures.appendChild(elemTrace('span','trace-arrow','→'));
  }
 }
 function redraw(){
  if(!tiles.length||modes[0].getAttribute('aria-pressed')!==String(!inverse))renderPair();
  modes.forEach((b,k)=>b.setAttribute('aria-pressed',String(Boolean(k)===inverse)));
  const t=Number(row.value), j=Number(col.value), from=j*w+1,to=t*w+1;
  tiles.forEach(([tile,u,v])=>{
   tile.setAttribute('aria-pressed',String(u===t&&v===j));tile.classList.toggle('is-track',inverse?u===t:v===j);
  });
  for(const slot of slots)$('[data-focus-cell]',slot).setAttribute('opacity',slot.dataset.cell===t+'-'+j?1:0);
  const segment='第 '+(t+1)+' 行的通道 '+from+'–'+(from+w-1),head='第 '+(j+1)+' 头的通道 '+to+'–'+(to+w-1);
  $('output',kit).textContent=inverse?head+' → '+segment+'。逆置换还原排列，保留头内变换后的新值。':segment+' → '+head+'。第 '+(j+1)+' 头收集三行的第 '+(j+1)+' 片，每片 '+w+' 维。';
 }
 slots.forEach(slot=>{
  slot.style.cursor='pointer';
  slot.addEventListener('click',ev=>{
   ev.stopPropagation();
   [row.value,col.value]=slot.dataset.cell.split('-');redraw();
  });
 });
 row.onchange=col.onchange=redraw;kit.hidden=false;redraw();
});
function installComparison(){
 const table=$('#all-models'), grid=$('.cmp-grid'), rail=$('.cmp-scroll'), bar=$('.cmp-tools');
 if(!grid||!table||!bar)return;
 const presets={end:[12,13,16,14],dense:[2,3,5,6],seq:[7,12,11,9],joint:[14,15,13,16]};
 const groups=['特征交叉与稠密主干','长序列建模','联合建模'];
 const rows=all('tbody tr',table), headers=all('thead th',table).map(n=>n.textContent);
 const names=rows.map(r=>r.cells[0].textContent);
 const buttons=all('[data-setcmp]',bar),count=$('select',bar),actions=$('.cmp-actions',bar),detail=$('.cmp-type',bar);
 let chosen=[...presets.end],topic='end',last='end',showFull=false;
 count.value=matchMedia('(max-width:620px)').matches?'2':'3';
 function elem(tag,cls,txt){
  const node=document.createElement(tag);node.className=cls;
  if(txt!==undefined)node.textContent=txt;
  return node;
 }
 function asSVG(tag,properties,txt){
  const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,val] of Object.entries(properties))n.setAttribute(key,val);
  if(txt)n.textContent=txt;
  return n;
 }
 const ids=()=>chosen.slice(0,Number(count.value));
 const originalGraph=id=>$('#system-'+String(id).padStart(2,'0')+' .r-panel');
 function drawGraphic(id,full=false){
  const g=full?originalGraph(id).cloneNode(true):$('#mini-'+id).content.querySelector('svg').cloneNode(true);
  g.removeAttribute('tabindex');g.removeAttribute('role');g.setAttribute('aria-hidden','true');
  all('[data-cell]',g).forEach(t=>t.removeAttribute('style'));
  if(full){
   all('marker',g).forEach(m=>{m.id='col-'+m.id});
   all('[marker-end]',g).forEach(n=>n.setAttribute('marker-end',n.getAttribute('marker-end').replace('url(#','url(#col-')));
  }
  return g;
 }
 function combined(){
  const selected=ids(),unit=showFull?650:222, gap=showFull?30:12, top=showFull?59:35;
  const name=selected.map(id=>names[id-1]).join('  ·  '), width=selected.length*unit;
  const svg=asSVG('svg',{class:'r-panel',fill:'none',stroke:'none'});
  svg.appendChild(asSVG('title',{},name));
  let max=0;
  selected.forEach((id,j)=>{
   const item=drawGraphic(id,showFull), b=item.viewBox.baseVal,scale=(unit-2*gap)/b.width;
   const group=asSVG('g',{transform:'translate('+(unit*j+gap)+' '+top+') scale('+scale+')'});
   max=Math.max(max,scale*b.height);
   for(const node of Array.from(item.children))if(node.localName!=='title')group.appendChild(node);
   svg.append(group,asSVG('text',{x:(j+.5)*unit,y:top*.64,'text-anchor':'middle','font-weight':700,'font-size':showFull?25:18,'font-family':'Georgia, Songti SC, serif',fill:'#19766d'},names[id-1]));
  });
  const height=top+max+12;
  for(let j=1;j<selected.length;j++)svg.appendChild(asSVG('path',{stroke:'#c4cdc5',d:'M'+j*unit+' 0V'+height}));
  svg.setAttribute('viewBox','0 0 '+width+' '+height);
  openFigure(svg,'图 C',name);
 }
 function refresh(focusIndex){
  const matrix=topic==='all';
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.setcmp===topic)));
  actions.hidden=rail.hidden=matrix;table.hidden=!matrix;
  if(matrix){table.scrollLeft=0;return}
  last=topic;
  detail.setAttribute('aria-pressed',String(showFull));
  detail.textContent=showFull?'切回对齐简图':'完整计算图';
  const selected=ids(), n=selected.length;grid.replaceChildren();grid.style.setProperty('--n',n);
  grid.classList.toggle('full-view',showFull);
  const pickers=[];
  selected.forEach((id,j)=>{
   const sel=elem('select','cmp-picker');sel.setAttribute('aria-label','第 '+(j+1)+' 列模型');
   groups.forEach((title,k)=>{
    const group=elem('optgroup','');group.label=title;
    for(let a=[1,7,13][k];a<=[6,12,16][k];a++)group.append(new Option(names[a-1],String(a)));
    sel.append(group);
   });
   sel.value=String(id);
   sel.addEventListener('change',()=>{
    const next=Number(sel.value),prev=chosen.indexOf(next);
    if(prev>=0)chosen[prev]=chosen[j];
    chosen[j]=next;topic='custom';refresh(j);
   });
   pickers.push(sel);grid.append(sel);
  });
  selected.forEach(id=>{
   const el=elem('button','cmp-figure');el.type='button';el.setAttribute('aria-label','查看 '+names[id-1]+' 完整计算图');
   el.append(drawGraphic(id,showFull));
   el.onclick=()=>{const g=originalGraph(id);openFigure(g,'图 '+id,$('title',g).textContent)};
   grid.append(el);
  });
  selected.forEach(id=>{
   const a=elem('a','cmp-link','§ '+rows[id-1].dataset.sec+'　查看详解 ↓');
   a.href='#arch-'+String(id).padStart(2,'0');grid.append(a);
  });
  headers.slice(1).forEach((t,k)=>{
   grid.append(elem('strong','cmp-prop',t));
   selected.forEach(id=>grid.append(elem('div','cmp-data',rows[id-1].cells[k+1].textContent)));
  });
  if(focusIndex!==undefined)pickers[focusIndex].focus({preventScroll:true});
  else rail.scrollLeft=0;
 }
 buttons.forEach(b=>b.onclick=()=>{
  const t=b.dataset.setcmp;
  if(t==='all'){topic=topic==='all'?last:'all'}
  else{topic=t;chosen=[...presets[t]]}
  refresh();
 });
 count.onchange=()=>refresh();detail.onclick=()=>{showFull=!showFull;refresh()};
 $('.cmp-view',bar).onclick=combined;
 refresh();bar.hidden=false;
}
installComparison();

})();
