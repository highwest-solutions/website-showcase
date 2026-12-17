(()=>{
  'use strict';
  const $=s=>document.querySelector(s);
  const samples=[
    ['landing','Sombra Studio','Tier 1','1 page','Introduce your business and give customers a way to reach you.','sombra/index.html'],
    ['business','Good Mud','Tier 2','5 pages','Help customers choose a service, see your work and ask for a quote.','business/index.html'],
    ['professional','Undertow','Tier 3','10–20 pages','Let visitors plan a project. See which campaigns bring in inquiries.','professional/index.html'],
    ['booking','Limone','Online bookings','','Choose a date, party size and dinner time.'],
    ['store','Daybreak','Online store','','Choose a roast and preview checkout.'],
    ['portal','Forma','Client portal','','Review a floor plan and request a change.']
  ];
  const byId=new Map(samples.map(s=>[s[0],s]));
  const heroMedia={
    booking:'<img src="limone.svg" width="900" height="600" alt="Limone restaurant reservations">',
    landing:'<img src="sombra.webp" width="1080" height="680" alt="Sombra Studio interior design website">',
    business:'<img src="business.webp" width="1080" height="680" alt="Good Mud dog grooming website">',
    professional:'<video autoplay muted loop playsinline preload="metadata" poster="professional/media/salt1-sm.webp" aria-hidden="true"><source src="professional/media/salt.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)"><source src="professional/media/salt.webm" type="video/webm" media="(prefers-reduced-motion: no-preference)"></video><img class="crest" src="professional/crest.svg" alt="">'
  };
  const report=$('#report'),demo=$('#demo'),stage=$('#stage'),list=$('#list');
  for(const [id,name,title,pages,body,url] of samples){
    const target='#demo/'+id, text=(url?'View ':'Try ')+name;
    const el=document.createElement('article');
    el.className='example';
    el.innerHTML='<div class="tile-media"><a tabindex="-1" aria-label="'+text+'" href="'+target+'" class="scene '+(id==='professional'?'reel':'')+'">'+(heroMedia[id]||window.demoArt(id))+'</a>'+
    (id==='professional'?'<button id="motion" aria-label="Pause film preview">Ⅱ</button>':'')+'</div>'+
    '<div class="card-title"><h3>'+title+'</h3>'+(pages?'<span>'+pages+'</span>':'')+'</div>'+
    '<p>'+body+'</p><a class="action try" href="'+target+'">'+text+'<span class="direction" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.25"><path d="M5 19 19 5M6 5h13v13"/></svg></span></a>';
    $(url?'#sites':'#demos').append(el);
  }
  const reel=$('.reel video'),toggle=$('#motion'),motion=matchMedia('(prefers-reduced-motion: reduce)');
  let enabled=!motion.matches,inView=false;
  function playback(){
    if(!enabled||!inView||document.hidden||demo.open||list.open||report.open){reel.pause();return}
    if(!reel.currentSrc&&reel.querySelector('[media]')&&motion.matches){
      reel.querySelectorAll('source').forEach(s=>s.removeAttribute('media'));reel.load();
    }
    reel.muted=true;
    reel.play().catch(()=>label());
  }
  function label(){
    toggle.textContent=reel.paused?'▶':'Ⅱ';
    toggle.setAttribute('aria-label',(reel.paused?'Play':'Pause')+' film preview');
  }
  toggle.onclick=()=>{enabled=reel.paused;playback()};
  reel.onpause=reel.onplay=label;
  label();
  motion.onchange=()=>{enabled=!motion.matches;playback()};
  new IntersectionObserver(([e])=>{inView=e.isIntersecting;playback()}).observe(reel);
  document.addEventListener('visibilitychange',playback);
  for(const d of [demo,list,report])d.addEventListener('toggle',playback);

  const mudPages={'Home':'index','Services':'services','Our Work':'work','About':'about','Contact':'contact'};
  const services=new Set(['bath-brush','full-groom','tidy-up','de-shedding','puppy-introduction','nail-trim']);
  const sections=new Set([...services,'finder','gallery','details','film','visit','inquiry']);
  const experiences=new Set(['atlas','lab','plan','screening','campaign','services','films','contact','process','studio','journal','salt','loam','drift','beacon','breath','mesa']);
  function mudURL(route){
    const [page,search]=route.split('?');
    const name=Object.entries(mudPages).find(([k,v])=>k===page||v===page||encodeURIComponent(k)===page)?.[1]||'index';
    const q=new URLSearchParams(search),svc=q.get('service'),sec=q.get('section');
    return 'business/'+name+'.html'+(services.has(svc)?'?service='+svc:'')+(sections.has(sec)?'#'+sec:'');
  }
  let active,source;
  $('#websites').addEventListener('click',e=>{
    const link=e.target.closest('.jump a');
    if(link)source=link;
  });
  function exit(){
    const useApps=!byId.get(active)?.[5];
    history.replaceState(null,'',useApps?'#apps':'#websites');
    closeStage();
  }
  function closeStage(){
    if(!demo.open)return;
    demo.close();stage.replaceChildren();
    const previous=source||document.querySelector('a.try[href="#demo/'+active+'"]');
    previous?.focus({preventScroll:true});
    if(previous?.getBoundingClientRect().top>innerHeight)previous.scrollIntoView({block:'center'});
    source=null;
    active=null;
  }
  demo.oncancel=e=>{e.preventDefault();exit()};
  $('#exit').onclick=exit;
  function openStage(id,page){
    const [,name,title,,,url]=byId.get(id);
    active=id;
    $('#demo-title').textContent=name+' / '+title;
    stage.replaceChildren();
    stage.scrollTop=0;
    if(!demo.open)demo.showModal();
    if(url){
      const f=document.createElement('iframe');
      f.title=name+' website example';
      f.allow='autoplay; fullscreen';
      let path=url;
      if(id==='business')path=mudURL(page);
      if(id==='professional'&&experiences.has(page))path='professional/'+page+'.html';
      if(id==='landing'&&['project','services','inquiry'].includes(page))path+='#sombra-'+page;
      f.src=id==='professional'?path+'?v=8':path;
      stage.append(f);
    }else window.mountDemo(stage,id);
  }
  addEventListener('message',event=>{
    const f=stage.querySelector('iframe');
    if(!f||event.source!==f.contentWindow||event.origin!==location.origin)return;
    const data=event.data;
    if(['undertow-close','goodmud-close','sombra-close'].includes(data?.type)){exit();return}
    if(active!=='business'||data?.type!=='goodmud-navigation'||!Object.hasOwn(mudPages,data.page))return;
    const qs=new URLSearchParams();
    if(sections.has(data.section))qs.set('section',data.section);
    if(services.has(data.service))qs.set('service',data.service);
    const hash='#demo/business/'+mudPages[data.page]+(qs.size?'?'+qs:'');
    if(location.hash===hash)route();else location.hash=hash;
  });

  const groups=window.HIGHWEST_IDEAS;
  const drawings=[
    'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4m-8 8 3 3 5-5',
    'M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6m-6 4h6m-6 4h3',
    'M4 8h16l1 13H3zM8 10V7a4 4 0 0 1 8 0v3',
    'M3 4h18v16H3zM3 9h18M9 9v11m4-7h4m-4 3h2',
    'M2 3h7v6H2zM15 15h7v6h-7zM9 6h7q3 0 3 3v6M6 9v6q0 3 3 3h6',
    'M2 17V6h12v11m0-8h4l4 5v3h-2M8 17h8M2 17h2m4 1a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l9 5v4',
    'M12 22S4 14 4 10a8 8 0 0 1 16 0q0 5-8 12zm3-12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    'M3 3v18h18M7 16v-5m6 5V4m6 12V8',
    'M10 3q0 9 9 9-9 0-9 9 0-9-8-9 8 0 8-9zM19 2v6m-3-3h6',
    'M2 5q5-2 10 2 5-4 10-2v14q-5-2-10 2-5-4-10-2zM12 7v14',
    'M11 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM1 21a6 6 0 0 1 12 0M15 4a4 4 0 1 1 0 8m1 3q6 0 6 6'
  ];
  drawings.push(
    'M9 14l6-6M7 9l-3 3a5 5 0 0 0 7 7l3-3m3-1 3-3a5 5 0 0 0-7-7l-3 3',
    'M3 20 10 4l4 9 2-4 6 11H3ZM16 3h5M10 4V2',
    'M2 11 12 3l10 8M5 10v11h14V10m-9 11v-7h4v7',
    'M3 7h16v14H3zm0 0V5l13-3v5M21 11h-7v5h7z',
    'M2 6h7m4 0h9M2 18h12m4 0h4M9 3h4v6H9zm5 12h4v6h-4z',
    'M3 8h5l12-5v16L8 14H3zM8 8v6l2 7H6l-2-7'
  );
  const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+drawings[i]+'"/></svg>';
  const ideas=groups.flatMap(({group,items},g)=>items.map(([name,description],n)=>({name,description,group,g:g+1,n,id:(g+1)+'-'+(n+1)}))).sort((a,b)=>a.n-b.n);
  const all=new Map(ideas.map(i=>[i.id,i]));
  const selected=new Set();
  const search=$('#search'),tabs=$('.topics'),topic=$('#topic'),matches=$('#matches');
  let focusGroup=0,limit=12,shortHash=false;
  for(const [index,g] of [{group:'All ideas',items:ideas},...groups].entries()){
    const b=document.createElement('button');b.dataset.group=index;
    b.innerHTML=icon(index)+g.group+'<span>'+g.items.length+'</span>';
    b.onclick=()=>filter(index);
    tabs.append(b);topic.add(new Option(g.group+' ('+g.items.length+')',index));
  }
  function filter(g){
    focusGroup=g;topic.value=g;limit=12;
    for(const b of tabs.children)b.setAttribute('aria-pressed',Number(b.dataset.group)===g);
    render();
  }
  const words=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(Boolean);
  function render(){
    const query=words(search.value).map(w=>w.length>4&&w.endsWith('s')?w.slice(0,-1):w);
    const filtered=ideas.filter(i=>(!focusGroup||i.g===focusGroup)&&query.every(t=>words(i.group+' '+i.name+' '+i.description).some(w=>t.length<=2?w===t:w.includes(t))));
    const end=Math.min(filtered.length,limit);
    $('#reset').hidden=!focusGroup&&!search.value;
    $('#result-count').textContent=(end<filtered.length?'Showing '+end+' of ':'')+filtered.length+(filtered.length===1?' idea':' ideas');
    $('#more').hidden=end===filtered.length;
    matches.replaceChildren();
    for(const i of filtered.slice(0,end)){
      const card=document.createElement('article');card.className='idea';
      card.innerHTML='<small>'+icon(i.g)+i.group+'</small><h3>'+i.name+'</h3><button data-id="'+i.id+'"></button><p>'+i.description+'</p>';
      matches.append(card);
    }
    if(!end)matches.innerHTML='<p class="empty">No matches. Try another word or clear the filters.</p>';
    markSelected();
  }
  function markSelected(){
    $('#howmany').textContent=selected.size;
    for(const b of matches.querySelectorAll('button')){
      const on=selected.has(b.dataset.id);
      b.setAttribute('aria-pressed',on);
      b.setAttribute('aria-label',all.get(b.dataset.id).name+' on shortlist');
      b.textContent=on?'✓':'+';
    }
  }
  function toggleIdea(id){
    if(!all.has(id))return;
    if(selected.has(id))selected.delete(id);else selected.add(id);
    if(shortHash)history.replaceState(null,'',selected.size?'#shortlist/'+[...selected].join(','):'#ideas');
    markSelected();
  }
  matches.onclick=e=>toggleIdea(e.target.closest('button')?.dataset.id);
  topic.onchange=()=>filter(+topic.value);
  search.oninput=()=>filter(focusGroup);
  $('#reset').onclick=()=>{search.value='';filter(0);search.focus()};
  $('#more').onclick=()=>{
    const first=limit;limit+=12;render();
    matches.children[first]?.querySelector('button').focus({preventScroll:true});
    matches.children[first]?.scrollIntoView({block:'nearest'});
  };
  filter(0);
  const picked=()=>[...selected].map(id=>all.get(id));
  function review(){
    $('#message').textContent='';$('#manual').hidden=true;
    $('#list-help').textContent=selected.size?'Copy your brief or share a link.':'Select + beside an idea to save it here.';
    $('#copy').hidden=!selected.size;$('#link').hidden=!selected.size||location.protocol==='file:';
    $('#saved').replaceChildren();
    for(const i of picked()){
      const item=document.createElement('li');
      item.innerHTML='<div><strong>'+i.name+'</strong><p>'+i.description+'</p></div><button aria-label="Remove '+i.name+'">×</button>';
      item.querySelector('button').onclick=()=>{
        const idx=[...selected].indexOf(i.id);toggleIdea(i.id);review();
        ($('#saved').children[Math.min(selected.size-1,idx)]?.querySelector('button')||$('#back')).focus();
      };
      $('#saved').append(item);
    }
    if(!list.open)list.showModal();
  }
  async function share(value,success){
    try{await navigator.clipboard.writeText(value);$('#message').textContent=success;$('#manual').hidden=true}
    catch{const area=$('#manual');area.hidden=false;area.value=value;area.focus();area.select();$('#message').textContent='Copy the selected text below.'}
  }
  $('#copy').onclick=()=>share('Hi HighWest Solutions, could you quote an app with these features?\n\n'+picked().map(i=>'• '+i.name+' — '+i.description).join('\n'), 'Brief copied.');
  $('#link').onclick=()=>share(location.origin+location.pathname+'#shortlist/'+[...selected].join(','),'Shortlist link copied.');
  $('#shortlist').onclick=review;
  $('#dismiss').onclick=()=>list.close();
  $('#back').onclick=()=>{list.close();$('#ideas').scrollIntoView()};
  list.onclose=()=>{if(shortHash){shortHash=false;history.replaceState(null,'','#ideas');$('#ideas').scrollIntoView()}};
  function route(){
    const [area,id,page='']=location.hash.slice(1).split('/');
    if(area==='demo'&&byId.has(id)){openStage(id,page);return}
    closeStage();
    if(area==='shortlist'&&id){
      selected.clear();
      for(const key of id.split(','))if(all.has(key))selected.add(key);
      shortHash=true;markSelected();review();
    }else if(list.open){shortHash=false;list.close()}
  }
  window.addEventListener('hashchange',route);route();
})();

