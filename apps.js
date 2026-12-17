/* Self-contained, fictional demos. All choices live inside the current preview. */
(() => {
  let serial = 0;
  const uid = () => 'hw-illustration-' + ++serial;
  const art = (width, height, caption, drawing) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${caption}" style="display:block;width:100%;height:100%">${drawing}</svg>`;
  const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const sun = (x,y,r) => `<g transform="translate(${x} ${y}) scale(${r/40})"><circle fill="currentColor" r="27"/><path stroke="currentColor" stroke-width="4" d="${repeat(18,i=>'M'+(32*Math.cos(i*Math.PI/9)).toFixed(2)+' '+(32*Math.sin(i*Math.PI/9)).toFixed(2)+'L'+(40*Math.cos(i*Math.PI/9)).toFixed(2)+' '+(40*Math.sin(i*Math.PI/9)).toFixed(2))}"/></g>`;
  const icon = name => `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${{
    arrow:'M3 12h18m-7-7 7 7-7 7', back:'M20 12H4m7-7-7 7 7 7',bag:'M4 7h16l1 14H3L4 7m4 2V6a4 4 0 0 1 8 0v3',
    check:'M4 12l5 5L20 6', clock:'M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
    map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3ZM9 2v17M15 5v17',file:'M5 2h9l5 5v15H5ZM14 2v6h5M9 13h6M9 17h4',
    edit:'M4 20l1-5L17 3l4 4L9 19ZM14 6l4 4'
  }[name]}"/></svg>`;

  const coffees = [
    ['Red Mesa', 'Medium', 'Caramel, cherry & milk chocolate', 19, '#fa654c','#ffd895','#883831'],
    ['Honeycomb', 'Light', 'Jasmine, apricot & wild honey', 22, '#ffcd53','#fff3cb','#994b26'],
    ['Moonrise', 'Dark', 'Blackberry, cacao & toasted almond', 20, '#9589ec','#ffeaca','#402e71']
  ];
  function packet(i,x,y,scale,angle){
    const [name,roast,,,color,label,ink]=coffees[i],id=uid();
    return `<g transform="translate(${x} ${y}) scale(${scale}) rotate(${angle})" font-family="Arial,sans-serif" fill="#381e18">
      <defs><linearGradient id="${id}"><stop stop-color="#000" stop-opacity=".15"/><stop offset=".09" stop-color="white" stop-opacity=".15"/><stop offset=".16" stop-color="white" stop-opacity=".05"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset=".94" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#f9f2df" stop-opacity=".4"/></linearGradient></defs>
      <path opacity=".14" d="M-108 173 102 147 162 195 78 203 -92 195Z"/>
      <path fill="${color}" d="M-107-177H107L103-125Q128 1 127 163L115 178Q0 192-116 178L-128 158Q-124-10-105-125Z"/>
      <path fill="${ink}" opacity=".45" d="M-105-124 -89-96 -117 102 -109 143 -92 66 -106 159 -120 172 -128 158Z M103-125 124 100 98-60Z M-115 177Q7 192 116 178L113 158Q-1 168-115 163Z"/>
      <path fill="none" stroke="${ink}" stroke-width="2" opacity=".5" d="M-107-167H107M-106-162H106M-106-142H106M-106-135H106"/>
      <g text-anchor="middle"><text y="-108" font-weight="700" font-size="10" letter-spacing="3">COFFEE ROASTERS</text>
        <text y="-56" font-family="Georgia,serif" letter-spacing="-3" font-weight="700" textLength="184" lengthAdjust="spacingAndGlyphs" font-size="47">Daybreak</text>
        <rect x="-91" y="-35" width="182" height="153" rx="4" fill="${label}"/>
        <path fill="${color}" d="M-91 53Q-51 21-10 43C27 64 53 15 91 32V63H-91Z"/>
        ${i===2?'<path fill="#402e71" d="M-6-22A31 31 0 1 0 27 21Q-13 24-6-22M42-17l4 11 10 2-10 3-4 11-2-11-10-3 10-2Z"/>':'<g style="color:'+color+'">'+sun(0,16,40)+'</g>'}
        <path fill="${ink}" d="M-91 52Q-56 27-13 53Q11 44 35 45L47 34 65 33 91 51V64H-91Z"/>
        <text font-weight="800" font-size="20" y="87">${name.toUpperCase()}</text>
        <text y="105" font-weight="700" letter-spacing="2" font-size="10">${roast.toUpperCase()} ROAST</text>
        <text y="143" font-weight="700" font-size="11" letter-spacing="1">WHOLE BEAN • 12 OZ</text></g>
      <path fill="url(#${id})" d="M-107-177H107L103-125Q128 1 127 163L115 178Q0 192-116 178L-128 158Q-124-10-105-125Z"/>
    </g>`;
  }
  function beans(x,y,a){return `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse cx="2" cy="3" rx="18" ry="11" opacity=".2"/><ellipse rx="17" ry="11" fill="#613628"/><path d="M-16 1Q-8-5 3 0T16-1Q14 4 4 3T-16 1" fill="#291b12"/></g>`}
  function coffeeArt(index){
    const trio=index===undefined;
    return art(900,600,trio?'Three bags of Daybreak coffee beans':coffees[index][0]+' roast in an illustrated coffee bag',
      `<rect width="900" height="600" fill="${trio?'#ffceac':['#ffdbbd','#ffe8b0','#dcd3ff'][index]}"/><path fill="#fff7df" opacity=".32" d="M0 430 590 0H427L0 285ZM594 0 0 466V600H346L900 198V0Z"/><path opacity=".06" d="M0 460 900 401V600H0Z"/>
      ${trio?packet(0,177,307,1.06,-8)+packet(2,723,299,1.06,8)+packet(1,454,296,1.27,-1):packet(index,441,285,1.25,[-7,5,-4][index])}
      ${beans(128,534,7)}${beans(89,508,-30)}${beans(698,523,-38)}${beans(737,541,25)}${beans(772,521,-4)}${beans(156,561,60)}`)
  }
  function planArt(){
    const id=uid();
    const tree=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/50})"><path d="${repeat(40,i=>{let a=i*Math.PI*.05,d=43+7*Math.sin(i*41);return(i?'L':'M')+(Math.cos(a)*d).toFixed(2)+' '+(Math.sin(a)*d).toFixed(2)})}Z"/><path opacity=".45" d="${repeat(12,i=>'M0 0L'+(Math.cos(i*.524)*40).toFixed(2)+' '+(Math.sin(i*.524)*40).toFixed(2))}"/><circle r="5" fill="white"/></g>`;
    return art(900,600,'Blueprint floor plan of a two-bedroom residence with a courtyard and terrace',`
      <defs><pattern id="${id}grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="#c9ddff" fill="none" opacity=".2"/></pattern><pattern id="${id}deck" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0V7" stroke="#fff" opacity=".55"/></pattern></defs>
      <rect width="900" height="600" fill="#214dcc"/><rect width="900" height="600" fill="url(#${id}grid)"/>
      <g stroke="#fff" fill="none">
      <path opacity=".45" stroke-dasharray="9 8" d="M133 20V565M360 20V565M607 20V565M756 20V565M28 126H875M28 291H875M28 456H875"/>
      <path d="M133 83H756M124 89l17-12M354 89l12-12M601 89l12-12M750 89l12-12M94 126V456M88 132l12-12M88 297l12-12M88 462l12-12"/>
      <g stroke-width="8"><path d="M190 126H133V456H239M292 456H360V394M360 350V126H327M458 126H360M595 126H756V456H689M643 456H607V378M607 337V126M133 291H280M328 291H360M607 291H756M607 456H540M480 456H360"/></g>
      <g stroke-width="2"><path d="M190 126H327M190 131H327M462 126H591M462 131H591M295 456H238M648 456H690M478 456H547M377 212H549V134H585M416 133V181H512V133M389 325H442V379H535V408H389ZM453 379V408M493 379V408M389 355H442M238 156H160V253H238Z M249 167H317V212H249Z M149 304H243V388H149Z M623 143H741V238H623Z M630 157H675V180H630ZM688 157H734V180H688ZM623 186H741M173 164H190V206H173ZM173 215H190V244H173ZM198 156V253M254 342H341V357H254ZM626 312H678V380H626ZM692 312H742V354H692Z"/>
      <rect x="475" y="308" width="60" height="45" rx="12"/><rect x="452" y="233" width="81" height="43" rx="20"/>${repeat(3,i=>`<circle cx="${467+26*i}" cy="227" r="8"/><circle cx="${467+26*i}" cy="282" r="8"/>`)}
      <path d="M280 291V243A48 48 0 0 1 328 291M360 350H316A44 44 0 0 0 360 394M607 337H648A41 41 0 0 1 607 378M540 456V396A60 60 0 0 0 480 456"/>
      <path fill="url(#${id}deck)" d="M361 460H606V522H361Z M755 180H820V408H755Z"/></g>
      ${tree(212,520,51)}${tree(300,520,32)}${tree(794,482,40)}${tree(852,380,29)}${tree(56,354,29)}
      <path stroke-width="2" d="M825 111 839 61 852 111 839 101Z"/><circle cx="839" cy="90" r="30"/></g>
      <g fill="white" text-anchor="middle" font-family="monospace" font-size="13"><text x="247" y="74">4.20</text><text x="480" y="74">4.80</text><text x="680" y="74">3.00</text><text x="840" y="49">N</text><text x="282" y="251">STUDIO</text><text x="685" y="270">BEDROOM</text><text x="235" y="425">GUEST</text><text x="495" y="502">TERRACE</text></g>
      <g fill="white" font-family="monospace" font-size="15" letter-spacing="2"><text x="40" y="45">FORMA / 04</text><text x="40" y="570">A.101</text><text x="758" y="570">1 : 100</text></g>`)
  }
  window.demoArt = id => ({store:coffeeArt,portal:planArt})[id]();

  const button=(attrs,text,cls='')=>`<button type="button" ${attrs} class="${cls}">${text}</button>`;
  const go=(id,text,cls='')=>button('data-act="'+id+'"',text,cls);
  const choice=(key,i,active,label)=>button(`data-act="${key}" data-value="${i}" aria-pressed="${active===i}"`, label);
  const amount=(name,qty,key,max=9)=>`<div class="ha-stepper">${button(`data-act="minus" data-value="${key}" aria-label="Decrease ${name}" ${qty<=1?'disabled':''}`,'−')}<strong>${qty}</strong>${button(`data-act="plus" data-value="${key}" aria-label="Increase ${name}" ${qty>=max?'disabled':''}`,'+')}</div>`;
  // Calendar arithmetic uses whole days. Only the clock is in Flagstaff time.
  function limone(container,stage) {
    const clock=new Intl.DateTimeFormat('en-US',{timeZone:'America/Phoenix',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'});
    const dayMs=86400000;
    const dateOf=day=>new Date(day*dayMs);
    const format=(day,options)=>dateOf(day).toLocaleDateString('en-US',{...options,timeZone:'UTC'});
    const fullDate=day=>format(day,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
    const monthStart=(day,offset=0)=>{
      const d=dateOf(day);
      return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+offset,1)/dayMs;
    };
    const hours=['5:00','5:30','6:00','6:30','7:00','7:30','8:00','8:30'];
    let today,minute,party,day,slot;
    function readClock(){
      const t=Object.fromEntries(clock.formatToParts().map(p=>[p.type,Number(p.value)]));
      today=Date.UTC(t.year,t.month-1,t.day)/dayMs;
      minute=t.hour*60+t.minute;
    }
    // Illustrative table sizes rotate by service date. Allow 30 minutes' notice.
    const openSlot=(d,i)=>i>=0 && i<hours.length && (d>today || (d===today && 17*60+30*i>=minute+30))
      && [8,4,6,2,8,0,4,6][(d+i)%8]>=party;
    const openDay=d=>d>=today && d<=today+90 && dateOf(d).getUTCDay()!==1 && hours.some((_,i)=>openSlot(d,i));
    function findDay(start,step){
      for(let d=start;d>=today && d<=today+90;d+=step)if(openDay(d))return d;
    }
    function reset(){
      readClock();
      party=2;
      day=findDay(today,1);
      slot=-1;
    }
    reset();
    stage.innerHTML=`<div class="lm-layout">
      <div class="lm-poster">
        <div class="lm-logo">
          <svg class="lm-lemon" viewBox="0 0 160 106" aria-hidden="true">
            <path fill="#285a3b" d="M83 35Q57-3 5 24Q43 57 83 35M86 38Q121 49 151 5Q103 1 86 38"/>
            <path stroke="#507936" fill="none" stroke-width="3" d="M35 24Q65 23 84 38L98 19M83 39L129 16"/>
            <path fill="#ffc835" d="M44 54C45 32 77 29 92 33Q123 40 122 73Q132 84 116 85Q90 111 56 87C45 80 42 70 44 65Q32 56 44 54"/>
            <path fill="#ffe778" d="M48 53Q71 22 104 44Q64 38 53 79Q44 68 48 53"/>
            <path fill="none" stroke="#e8971f" stroke-linecap="round" stroke-width="4" d="M107 65v1M96 73v1M111 77v1M99 82v1"/>
          </svg>
          <span class="lm-kicker">Trattoria</span><span class="lm-name">Limone</span><span class="lm-location">Flagstaff, Arizona</span></div>
        <img src="limone.svg" width="900" height="600" alt="Tagliatelle, a lemon and a glass of red wine on a checkered table.">
        <div class="lm-service"><strong>Dinner</strong> Tuesday – Sunday <span>5 – 9:30 pm</span></div>
      </div>
      <div class="lm-book">
        <section class="lm-pick" aria-labelledby="lm-title">
          <h2 id="lm-title" tabindex="-1">Reserve a table</h2>
          <div class="ha-row lm-party"><h3>Party size</h3>
            <div class="ha-stepper">${button('data-act="minus" aria-label="Remove a guest"','−')}<strong aria-live="polite"></strong>${button('data-act="plus" aria-label="Add a guest"','+')}</div>
          </div>
          <div class="lm-month ha-row">
            ${button('data-act="prev" aria-label="Previous month"',icon('back'))}
            <h3 id="lm-month" aria-live="polite"></h3>
            ${button('data-act="next" aria-label="Next month"',icon('arrow'))}
          </div>
          <div class="lm-week" aria-hidden="true">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(w=>'<span>'+w+'</span>').join('')}</div>
          <div class="lm-days" role="group" aria-labelledby="lm-month"></div>
          <div class="lm-dinner ha-row"><h3 id="lm-date" aria-live="polite"></h3><span>Arizona time</span></div>
          <div class="lm-times" role="group" aria-labelledby="lm-date"></div>
          <p class="lm-hint">Closed Mondays. Book up to 90 days ahead.</p>
          ${button('data-act="continue" disabled','Choose a time','ha-main')}
        </section>
        <section class="lm-guest" hidden aria-labelledby="lm-details">
          <h2 id="lm-details" tabindex="-1">Guest details</h2>
          <p class="lm-selection"></p>
          <p class="lm-info">Use fictional details. Nothing is sent or saved.</p>
          <form autocomplete="off">
            <label for="guest">Name</label><input id="guest" required maxlength="70" pattern=".*\\S.*" title="Enter a name" placeholder="Alex Morgan">
            <label for="email">Email</label><input id="email" type="email" required maxlength="150" placeholder="alex@example.com">
            <label for="notes">Special requests <span>(optional)</span></label><textarea id="notes" rows="3" maxlength="300" placeholder="Window seat, birthday, dietary needs…"></textarea>
            <button class="ha-main" data-act="preview" type="submit">Preview reservation ${icon('arrow')}</button>
            ${go('back','Change date, time or guests','ha-link')}
          </form>
        </section>
        <section class="lm-review" hidden aria-labelledby="lm-preview">
          <h2 id="lm-preview" tabindex="-1">Reservation preview</h2>
          <p class="lm-info">Demo only. No table has been booked.</p>
          <dl>${['Date','Time','Party','Name','Email','Requests'].map(label=>'<div><dt>'+label+'</dt><dd></dd></div>').join('')}</dl>
          ${go('edit',icon('edit')+' Edit reservation','ha-main')}
          ${go('reset','Start over','ha-link')}
        </section>
        <p class="lm-warning" role="alert"></p>
      </div>
    </div>`;
    const get=selector=>stage.querySelector(selector);
    const action=id=>get('[data-act="'+id+'"]');
    const people=()=>party+(party===1?' guest':' guests');
    const warning=get('.lm-warning');
    const days=get('.lm-days');
    const form=get('form');
    function update(){
      get('.ha-stepper strong').textContent=people();
      action('minus').disabled=party===1;
      action('plus').disabled=party===8;
      const first=monthStart(day),end=monthStart(day,1);
      get('#lm-month').textContent=format(day,{month:'long',year:'numeric'});
      action('prev').disabled=!findDay(first-1,-1);
      action('next').disabled=!findDay(end,1);
      days.innerHTML=repeat(end-first,i=>{
        const d=first+i, date=dateOf(d), picked=day===d;
        const reason=date.getUTCDay()===1?', closed':openDay(d)?'':', unavailable';
        return button(`data-date="${date.toISOString().slice(0,10)}" data-value="${d}" aria-label="${fullDate(d)+reason}" aria-pressed="${picked}"
          tabindex="${picked?0:-1}" ${reason?'disabled':''} ${d===today?'aria-current="date"':''}
          ${i===0?'style="grid-column:'+(date.getUTCDay()+1)+'"':''}`,date.getUTCDate());
      });
      get('#lm-date').textContent=format(day,{weekday:'short',month:'short',day:'numeric'});
      get('.lm-times').innerHTML=hours.map((h,i)=>button(
        `data-act="time" data-value="${i}" aria-pressed="${i===slot}" ${openSlot(day,i)?'':'disabled'}`,h+' pm')).join('');
      setContinue();
    }
    function setContinue(){
      action('continue').disabled=slot<0;
      action('continue').innerHTML=slot<0?'Choose a time':'Continue '+icon('arrow');
    }
    function view(name){
      for(const section of stage.querySelectorAll('section'))section.hidden=!section.classList.contains('lm-'+name);
      container.scrollTop=0;
      get('section:not([hidden]) h2').focus({preventScroll:true});
    }
    function selectDay(d){
      if(d!==day){day=d;slot=-1}
      update();
    }
    function validSelection(){
      readClock();
      if(openDay(day)&&openSlot(day,slot))return true;
      slot=-1;
      selectDay(openDay(day)?day:findDay(today,1));
      view('pick');
      warning.textContent='That time is no longer available. Choose another seating.';
      return false;
    }
    days.addEventListener('keydown',event=>{
      const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[event.key];
      if(!delta||!event.target.dataset.date)return;
      event.preventDefault();
      const d=findDay(Number(event.target.dataset.value)+delta,Math.sign(delta));
      if(d===undefined)return;
      warning.textContent='';
      selectDay(d);
      days.querySelector('[aria-pressed=true]').focus();
    });
    stage.addEventListener('click',event=>{
      const btn=event.target.closest('button');
      if(!btn||btn.disabled||btn.type==='submit')return;
      const {act,value}=btn.dataset;
      warning.textContent='';
      if(btn.hasAttribute('data-date')){
        selectDay(Number(value));
        days.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      }else if(act==='prev'||act==='next'){
        const d=act==='prev'?findDay(monthStart(day)-1,-1):findDay(monthStart(day,1),1);
        if(d!==undefined)selectDay(d);
        if(btn.disabled)days.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      }else if(act==='plus'||act==='minus'){
        party+=act==='plus'?1:-1;
        if(!openSlot(day,slot))slot=-1;
        selectDay(openDay(day)?day:findDay(day+1,1));
        if(btn.disabled)action(act==='plus'?'minus':'plus').focus({preventScroll:true});
      }else if(act==='time'){
        slot=Number(value);
        for(const option of get('.lm-times').children)option.setAttribute('aria-pressed',option===btn);
        setContinue();
      }else if(act==='continue'&&validSelection()){
        get('.lm-selection').textContent=`${fullDate(day)}\n${hours[slot]} pm MST · ${people()}`;
        view('guest');
      }else if(act==='edit'||act==='back'||act==='reset'){
        if(act==='reset'){
          reset();
          form.reset();
          get('.lm-selection').textContent='';
          stage.querySelectorAll('dd').forEach(item=>item.textContent='');
        }
        update();
        view('pick');
      }
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!validSelection())return;
      const values=[fullDate(day),hours[slot]+' pm MST',people(),get('#guest').value.trim(),get('#email').value.trim(),get('#notes').value.trim()];
      stage.querySelectorAll('dd').forEach((item,i)=>{
        item.textContent=values[i];
        item.parentElement.hidden=!values[i];
      });
      view('review');
    });
    update();
  }
  function roaster(){
    let section='shop',delivery='pickup';
    const units=[0,0,0];
    return {
      render(){
        const count=units.reduce((a,b)=>a+b,0), freight=delivery==='ship'?6:0;
        const total=units.reduce((a,n,i)=>a+coffees[i][3]*n,0);
        const shelf=coffees.map(([name,roast,notes,cost],i)=>
          `<article><div class="ha-bag">${coffeeArt(i)}</div><div class="ha-descr">
          <p class="ha-tag">${roast} roast • 12 oz</p><h3>${name}</h3><p>${notes}</p>
          ${button('data-act="add" data-value="'+i+'" aria-label="Add '+name+' to bag" '+(units[i]===9?'disabled':''),'<span>$'+cost+'</span> '+(units[i]===9?'9 in bag':units[i]?units[i]+' in bag ? Add +':'Add to bag +'),'ha-buy')}</div></article>`).join('');
        const lines=coffees.map(([name,roast,,cost],i)=>units[i]?`<li><div class="ha-thumb">${coffeeArt(i)}</div><div><h3>${name}</h3>
          <p>${units[i]} × $${cost}</p>${section==='cart'?amount(name,units[i],i):''}</div>
          <div><strong>$${units[i]*cost}</strong>${section==='cart'?button('data-act="remove" data-value="'+i+'" aria-label="Remove '+name+'"','Remove','ha-link'):''}</div></li>`:'').join('');
        return `<div class="ha-bar">${go('shop',art(84,84,'Rising sun',sun(42,42,40))+'Daybreak','ha-brand')}
         ${go('cart',icon('bag')+' Bag ('+count+')','ha-tote')}</div>
         ${section==='shop'?`<div class="ha-shop"><div class="ha-row"><h2>Fresh off the roast.</h2><p class="ha-tag">Small batches / Whole bean</p></div><div class="ha-beans">${shelf}</div>
          <div class="ha-order" role="status" ${count?'':'hidden'}><span>${count} bag${count===1?'':'s'} · $${total}</span>${go('cart','Review bag '+icon('arrow'),'ha-main')}</div></div>`:
          `<div class="ha-cart">
           ${go('shop',icon('back')+' Back to coffee','ha-link')}
           <h2 tabindex="-1">${section==='cart'?'Your bag.':'Order preview.'}</h2>
           ${!count?`<p>Your bag is empty.</p>${go('shop','Browse coffee '+icon('arrow'),'ha-main')}`:
           `<ul>${lines}</ul>
            ${section==='cart'?`<h3>Delivery</h3><div class="ha-chipline">${choice('delivery',0,delivery==='pickup'?0:1,'Pickup · Free')}${choice('delivery',1,delivery==='ship'?1:0,'Shipping · $6')}</div>`:`<p>${freight?'Shipping · $6':'Pickup · Free'} · No payment or order was placed.</p>`}
            <div class="ha-row"><h3>Sample total</h3><strong>$${total+freight}</strong></div>
            ${section==='cart'?go('checkout','Preview checkout '+icon('arrow'),'ha-main'):go('cart',icon('edit')+' Edit bag','ha-main')+go('clear','Clear order','ha-link')}`}</div>`}`;
      },
      act(action,i){
        if(['shop','cart','checkout'].includes(action))section=action;
        if(action==='plus'||action==='add')units[i]=Math.min(9,units[i]+1);
        if(action==='minus')units[i]=Math.max(1,units[i]-1);
        if(action==='remove')units[i]=0;
        if(action==='delivery')delivery=i?'ship':'pickup';
        if(action==='clear'){units.fill(0);delivery='pickup';section='shop'}
      }
    };
  }

  function workspace(){
    let tab=0,decision='',doc=0;
    const files=[
      ['Floor plan','A.101','Revision 03 · The guest room and studio now share a garden view. A west-facing terrace sits off the main living area.'],
      ['Material schedule','M.102','Exterior walls · Sand limewash. Terrace · Brushed limestone. Cabinetry · Quarter-sawn white oak. Window frames · Satin bronze.'],
      ['Design notes','N.103','The covered terrace shades the afternoon sun. The new entry bench has space for boots and packs. Confirm the kitchen island position before detailing.']
    ];
    const prompts=['Can we widen the terrace?','Please show another finish.','Can we meet to review?'];
    const notes=[];
    return {
      render(){
        const nav=['Overview','Documents','Messages'].map((name,i)=>choice('tab',i,tab,name)).join('');
        const panel=`<div class="ha-blueprint">${planArt()}</div>`;
        const review=`<div class="ha-review"><p class="ha-tag">Drawing A.101 · Revision 03</p><h3>Review floor plan</h3>
          <p>${decision==='yes'?'Marked approved in this demo. The next stage is material selection.':decision==='change'?'Marked for revision in this demo. Add a note for the design team.':'The terrace now runs along the living room. Review the revised layout before we select finishes.'}</p>
          ${decision?go('reset',icon('back')+' Revisit decision','ha-link'):go('approve',icon('check')+' Approve plan','ha-main')+go('change','Request changes','ha-outline')}
          ${decision==='change'?go('message','Open messages '+icon('arrow'),'ha-main'):''}</div>`;
        const stages=['Brief','Floor plan','Finishes','Handoff'];
        const progress=decision==='yes'?2:1;
        const timeline=`<ol class="ha-road">${stages.map((stage,i)=>`<li ${i===progress?'aria-current="step"':''}><b>${i<progress?icon('check'):'0'+(i+1)}</b><span>${stage}<small>${i<progress?'Complete':i>progress?'Upcoming':decision==='change'?'Revisions requested':'In progress'}</small></span></li>`).join('')}</ol>`;
        const documentList=`<div class="ha-files"><div>${files.map(([name,number],i)=>choice('file',i,doc,icon('file')+'<span>'+name+'</span>'+number)).join('')}</div>
          <article class="ha-review"><p class="ha-tag">Sample file / ${files[doc][1]}</p><h3>${files[doc][0]}</h3><p>${files[doc][2]}</p>${doc===0?panel:''}</article></div>`;
        const discussions=`<div class="ha-discussion"><p class="ha-tag">Project thread / Sample messages</p><div class="ha-note"><strong>Lucia · Project lead</strong><p>Have a look at the revised terrace on A.101. What would you like to discuss?</p></div>
          ${notes.map(n=>'<div class="ha-note ha-reply"><strong>Your preview</strong><p>'+prompts[n]+'</p></div>').join('')}
          <p>Choose a sample reply. Nothing is sent.</p>${prompts.map((t,i)=>notes.includes(i)?'':button('data-act="reply" data-value="'+i+'"',t+' ↗','ha-outline')).join('')}
          ${notes.length?go('clear','Clear replies','ha-link'):''}</div>`;
        return `<div class="ha-bar"><div class="ha-brand"><svg width="35" viewBox="0 0 40 40" aria-hidden="true"><path fill="#204acf" d="M2 2H38L28 12H12V16H30L20 26H12V38H2Z"/></svg>Forma</div><div class="ha-tabs">${nav}</div><span class="ha-avatar">JR</span></div>
          <div class="ha-work"><p class="ha-tag">Client workspace &nbsp; / &nbsp; JR–04</p><div class="ha-row"><h2>Juniper Ridge</h2><p>Sedona, Arizona</p></div>
          ${tab===0?'<div class="ha-files">'+panel+review+'</div>'+timeline:tab===1?documentList:discussions}</div>`
      },
      act(action,i){
        if(action==='tab')tab=i;
        if(action==='file')doc=i;
        if(action==='approve')decision='yes';
        if(action==='change')decision='change';
        if(action==='reset')decision='';
        if(action==='message')tab=2;
        if(action==='reply'&&!notes.includes(i))notes.push(i);
        if(action==='clear')notes.length=0;
      }
    };
  }
  window.mountDemo=(container,id)=>{
    const stage=document.createElement('div');
    stage.className='hw-app ha-'+id;
    stage.tabIndex=-1;
    container.replaceChildren(stage);
    if(id==='booking')return limone(container,stage);
    const model={store:roaster,portal:workspace}[id]();
    stage.innerHTML=model.render();
    stage.addEventListener('click',event=>{
      const button=event.target.closest('button[data-act]');
      if(!button||button.disabled)return;
      const {act,value}=button.dataset;
      const y=stage.scrollTop;
      model.act(act,Number(value));
      stage.innerHTML=model.render();
      const switchView=['shop','cart','checkout','clear','message','tab'].includes(act);
      const focus=stage.querySelector('[data-act="'+act+'"]'+(value===undefined?'':'[data-value="'+value+'"]'));
      const pair=act==='plus'?'minus':act==='minus'?'plus':null;
      const twin=pair&&stage.querySelector('[data-act="'+pair+'"][data-value="'+value+'"]');
      const target=focus&&!focus.disabled?focus:twin||stage.querySelector('h2[tabindex],.ha-main,.ha-link,.ha-outline,[aria-pressed=true]')||stage;
      target.focus({preventScroll:true});
      if(switchView){
        stage.scrollTop=0;
        if(stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:'start',behavior:'instant'});
      }else stage.scrollTop=y;
    });
  };
})();

