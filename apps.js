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
    pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    edit:'M4 20l1-5L17 3l4 4L9 19ZM14 6l4 4'
  }[name]}"/></svg>`;

  // Switchback. Four planes of trees lead the eye from the trail down into the valley.
  function landscape(twilight=false) {
    const id=uid();
    const [sky,peak,haze,mid,pine,light,stone]=twilight?
      ['#ffba83','#996473','#bc7a7d','#633e59','#352d46','#ffef90','#ff8753']:
      ['#b9e5dd','#52928d','#8cbdaf','#216864','#073b39','#ffdc65','#ee8453'];
    const trees=(x,y,n,step,scale,slope,fill)=>`<g fill="${fill}">${repeat(n,i=>`<use href="#${id}pine" transform="translate(${x+i*step} ${Math.round(y+i*slope+Math.sin(i*.4)*4)}) scale(${(scale*(.4+.6*Math.abs(Math.sin(i*123.4+.8)))).toFixed(2)})"/>`)}</g>`;
    return art(900,600,"Illustration of a hiker above a turquoise river in a sunlit mountain valley",`
      <defs>
        <linearGradient id="${id}sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".55" stop-color="#fff5cd"/></linearGradient>
        <path id="${id}pine" d="M-2 0V-15L-19-10 -11-19 -23-16 -13-28 -18-26 -9-37 -15-32 -9-45 -16-44 -7-55 -12-53 -5-65 -8-62 0-90 7-63 4-66 13-51 7-54 16-40 10-42 18-27 11-30 23-16 13-19 19-10 2-15 2 0Z"/>
      </defs>
      <rect width="900" height="600" fill="url(#${id}sky)"/>
      <circle fill="${light}" cx="591" cy="180" r="122"/>
      <g fill="#fff8df"><path d="M0 114Q60 85 105 106Q150 58 222 99Q280 98 285 116L397 124H0ZM0 143H210L127 150H0ZM900 73Q860 78 828 97Q770 75 722 115L616 120H900ZM900 137H581L790 146H900Z"/>
      <path d="M471 169H753L689 178H539Z"/></g>
      <path fill="${haze}" d="M0 206 118 158 164 176 257 127 428 241 611 161 672 204 748 155 900 210V424H0Z"/>
      <path fill="${peak}" d="M0 217 155 262 205 207 253 216 341 135 370 136 399 113 432 128 455 165 474 163 551 241 676 171 709 200 828 122 900 115V411H0Z"/>
      <path fill="#fff6d8" d="M180 250 205 207 253 216 341 135 370 136 399 113 432 128 455 165 474 163 551 241 472 190 486 218 449 193 437 158 428 170 395 128 366 181 374 154 339 169 309 205 311 182 261 224 209 216ZM655 184 676 171 709 200 683 189 682 196ZM710 203 828 122 899 115 840 137 833 160 822 144 778 183 787 162Z"/>
      <path fill="${mid}" d="M204 301 270 248 249 269 331 203 302 249 389 157 361 208 389 188 370 225 420 161 455 239 429 221 516 295 572 290 656 204 611 281 679 238 668 270 800 180 858 128 841 174 900 153V408H0V272Z"/>
      <path fill="${haze}" d="M0 286Q277 247 449 317Q579 282 779 301L900 349V448H0Z"/>
      <path fill="#fcf3ce" d="M341 294H634L515 302ZM453 310H787L700 318Z"/>
      <path fill="${mid}" d="M0 171Q149 276 267 294L451 348 501 352Q696 285 900 213V600H0Z"/>
      ${trees(0,209,53,8,.59,2.8,mid)}${trees(573,334,42,8,.65,-2.5,mid)}
      <path fill="#5bc7b5" d="M412 346Q545 348 603 358T475 384Q351 399 391 410Q467 432 670 437Q830 461 418 511L150 478Q166 446 319 439Q438 432 327 417Q278 392 460 377T412 346"/>
      <path fill="#fcf3ca" d="M411 349Q627 354 560 366Q475 383 402 385Q508 373 518 367L429 365 511 361ZM608 447Q721 462 478 489L564 463 422 458ZM324 404Q345 423 501 431L423 432Q306 422 324 404M402 424H534L460 429Z"/>
      <path fill="${pine}" d="M0 298Q132 332 309 432L470 532 754 419 900 332V600H0Z"/>
      ${trees(2,345,25,12,.88,3.8,pine)}${trees(688,462,22,12,1.28,-4.9,pine)}
      <g class="ha-cliff"><path fill="${stone}" d="M0 546 191 505 289 465 460 454 511 473 558 469 607 503 587 519 682 548 856 600H0Z"/>
      <path fill="#ffd491" d="M200 503 292 464 462 453 511 473 461 469 370 475 394 463 309 472ZM534 481 558 470 604 503Z"/>
      <path fill="${pine}" d="M0 600V501L165 496 271 522 401 495 337 533 462 520 426 548 547 516 524 556 615 547 802 488 900 478V600Z"/>
      ${trees(24,517,6,29,2.5,-3,pine)}${trees(808,558,4,34,2.7,-8,pine)}
      <g transform="translate(449 455)" fill="${pine}">
        <path d="M-10-49 14-49 21-22 20-3 27 1 14 2 9-20 4-31 -4-18 -15 3 -27 3 -21-4 -14-26Z"/>
        <path fill="#fc7734" stroke="${pine}" stroke-width="3" d="M-13-82 8-87 16-76 24-57 35-61 38-54 20-47 12-58 14-42 -12-45 -19-68Z"/>
        <path d="M0-85 -4-94 1-100 12-98 14-93 21-91 13-90 11-82Z M-22-77Q-23-84-12-85L-6-84 -2-53 -8-47 -24-51Z"/>
        <path stroke="${pine}" stroke-width="3" d="M36-66 46 1"/>
      </g></g>
      <g fill="none" stroke="${pine}" stroke-width="3"><path d="M270 67q13-1 21 9q6-13 19-16M305 87q10-1 16 7q4-9 13-12M514 219q10-1 16 7q4-9 13-12"/></g>`);
  }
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
  window.demoArt = id => ({booking:landscape,store:coffeeArt,portal:planArt})[id]();

  const button=(attrs,text,cls='')=>`<button type="button" ${attrs} class="${cls}">${text}</button>`;
  const go=(id,text,cls='')=>button('data-act="'+id+'"',text,cls);
  const choice=(key,i,active,label)=>button(`data-act="${key}" data-value="${i}" aria-pressed="${active===i}"`, label);
  const amount=(name,qty,key,max=9)=>`<div class="ha-stepper">${button(`data-act="minus" data-value="${key}" aria-label="Decrease ${name}" ${qty<=1?'disabled':''}`,'−')}<strong>${qty}</strong>${button(`data-act="plus" data-value="${key}" aria-label="Increase ${name}" ${qty>=max?'disabled':''}`,'+')}</div>`;
  function summit(){
    const routes=[
      ['Aspen Loop','Easy','3.2 miles','2 hrs',52,['7:00 am','10:30 am','2:00 pm']],
      ['Ridge Trail','Moderate','5.8 miles','4 hrs',84,['6:30 am','9:00 am','1:00 pm']],
      ['Golden Hour','Easy','2.4 miles','90 min',45,['4:30 pm','5:00 pm','5:30 pm']]
    ];
    let route=0,day=0,slot=0,people=2,preview=false;
    const dates=Array.from({length:5},(_,i)=>{const date=new Date();date.setDate(date.getDate()+1+i);return date});
    const format=(d,options)=>d.toLocaleDateString('en-US',options);
    return {
      render(){
        const [title,difficulty,dist,duration,cost,hours]=routes[route];
        const date=format(dates[day],{weekday:'long',day:'numeric',month:'long'});
        return `<div class="ha-bar"><div class="ha-brand"><svg viewBox="0 0 48 32" width="44" aria-hidden="true"><circle cx="30" cy="12" r="10" fill="#d0ef78"/><path d="M3 29 18 5 32 29H16L30 13 44 29" stroke="currentColor" stroke-width="4" fill="none"/></svg>Switchback</div><span>${icon('pin')} Flagstaff, AZ</span></div>
        <div class="ha-trip">
          <div class="ha-poster"><div class="ha-print">${landscape(route===2||slot===2)}</div>
          <div class="ha-route">
            <p class="ha-tag">Guided day hike · 0${route+1}</p><h2>${title}</h2>
            <p>${difficulty} <span>·</span> ${dist} <span>·</span> ${duration}</p>
          </div></div>
          <div class="ha-panel">${preview?
            `<p class="ha-tag">Itinerary preview</p><h2 tabindex="-1">Your day outside.</h2>
             <p>This is a sample itinerary. No hike has been reserved.</p>
             <dl>${[['Trail',title],['Date',date],['Depart',hours[slot]+' MST'],['Group',people+' hiker'+(people===1?'':'s')],['Total','$'+people*cost]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
             ${go('edit',icon('back')+' Edit itinerary','ha-main')}`:
            `<p class="ha-tag">Northern Arizona / Day hikes</p><h2>Pick your trail.</h2>
            <div class="ha-chipline" role="group" aria-label="Trail">${routes.map(([name],i)=>choice('trail',i,route,name)).join('')}</div>
            <div class="ha-row"><h3>Choose a day</h3><span>${format(dates[0],{month:'short'})}${dates[0].getMonth()===dates[4].getMonth()?'':' – '+format(dates[4],{month:'short'})}</span></div>
            <div class="ha-days" role="group" aria-label="Days">${dates.map((d,i)=>choice('day',i,day,'<span>'+format(d,{weekday:'short'})+'</span><b>'+d.getDate()+'</b>')).join('')}</div>
            <div class="ha-row"><h3>Start time</h3><span>Arizona time</span></div>
            <div class="ha-chipline" role="group" aria-label="Departure">${hours.map((t,i)=>choice('time',i,slot,t)).join('')}</div>
            <div class="ha-row ha-group"><div><h3>Hikers</h3><span>$${cost} per person</span></div>${amount('number of hikers',people,'guests',6)}</div>
            ${go('preview','Preview itinerary <b>$'+cost*people+'</b>'+icon('arrow'),'ha-main')}`}</div>
        </div>`;
      },
      act(action,value){
        if(action==='trail'){route=value;slot=0}
        if(action==='day')day=value;
        if(action==='time')slot=value;
        if(action==='plus')people=Math.min(6,people+1);
        if(action==='minus')people=Math.max(1,people-1);
        preview=action==='preview';
      }
    };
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
    const model={booking:summit,store:roaster,portal:workspace}[id]();
    const stage=document.createElement('div');
    stage.className='hw-app ha-'+id;
    stage.tabIndex=-1;
    container.replaceChildren(stage);
    stage.innerHTML=model.render();
    stage.addEventListener('click',event=>{
      const button=event.target.closest('button[data-act]');
      if(!button||button.disabled)return;
      const {act,value}=button.dataset;
      const y=stage.scrollTop;
      model.act(act,Number(value));
      stage.innerHTML=model.render();
      const switchView=['shop','cart','checkout','preview','edit','clear','message','tab'].includes(act);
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

