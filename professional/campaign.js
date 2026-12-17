(() => {
  const get = s => document.querySelector(s);
  const films = [
    ["salt","Salt Line","Breakwater","Watch the paddle out from shore. Cut below the lip as the wave breaks."],
    ["drift","Cold Front","Ridgeline","Keep the camera close on the climb. Open up for the first turn in fresh snow."],
    ["loam","Loam","Timber","Let the rider disappear between the trunks. Pick up the trail at the next bend."],
    ["breath","Held Breath","Open water","Find the point where the bubbles turn silver. Hold the frame until the diver passes."],
    ["mesa","Red Shift","Red rock","Trace the line of the road into the rock. Cut to a hand searching for its next grip."],
    ["beacon","Afterglow","Headland","Follow the water as the tide pulls back. Leave the last shot for the lighthouse."]
  ];
  const turn = get('#turn'), box = get('.box-model'), table = get('.turntable');
  let index=0, back=false, start=null, angle=-23, origin;
  function rotate(degrees) {
    angle = degrees;
    box.style.setProperty('--angle', angle + 'deg');
  }
  function describe() {
    const [,title,place,notes] = films[index];
    get('#cut-name').textContent = '0' + (index+1) + ' / 06   ' + title;
    get('#cut-note').textContent = back ? place + '. ' + notes : '';
  }
  function snap(turns) {
    back = Math.abs(turns) % 2 === 1;
    rotate(turns * 180 - 23);
    turn.setAttribute('aria-pressed', String(back));
    turn.textContent = back ? 'See cover ⟳' : 'Turn over ⟳';
    describe();
  }
  turn.onclick = () => snap(Math.round((angle + 23) / 180) + 1);
  table.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    start = e.clientX;
    origin = angle;
    table.setPointerCapture(e.pointerId);
    table.classList.add('dragging');
  };
  table.onpointermove = e => {
    if (start !== null && e.isPrimary) rotate(origin + (e.clientX - start)*240/table.clientWidth);
  };
  table.onlostpointercapture = () => {
    start = null;
    table.classList.remove('dragging');
    snap(Math.round((angle + 23)/180));
  };
  const links = document.querySelectorAll('.campaign-start, header a[href^="contact.html"], footer a[href^="contact.html"]');
  function select(step) {
    index = (index + step + films.length) % films.length;
    const [id,title,place,notes] = films[index];
    describe();
    get('.artwork').src = 'media/' + id + '-print.webp';
    get('.film-code b').textContent = title;
    get('.spine b').textContent = 'Undertow / ' + title;
    get('.reverse b').textContent = place;
    get('.notes').textContent = notes;
    document.querySelectorAll('.catalog').forEach(s => s.textContent = 'UT / 0' + (index+1));
    document.querySelectorAll('.stamps img').forEach((img,i) => img.src = 'media/' + id + i + '-sm.webp');
    get('#watch').dataset.film = id;
    get('#watch').dataset.title = title;
    get('#edit-title').textContent = title;
    get('#starting-point').textContent = 'Start with ' + title + ' as your reference. Review the crew, schedule and deliverables before you write a brief.';
    links.forEach(a => {
      a.href = 'plan.html?type=1&film=' + id + '&format=landscape&release=social&look=amber&v=8';
    });
    if (!step) return;
    for (const v of document.querySelectorAll('.campaign main video')) {
      v.poster = 'media/' + id + '1-sm.webp';
      for (const source of v.querySelectorAll('source')) {
        source.dataset.file = 'media/' + id + '.' + source.type.split('/')[1];
        source.removeAttribute('src');
      }
      v.load();
    }
    animate();
  }
  get('#prev-cover').onclick = () => select(-1);
  get('#next-cover').onclick = () => select(1);
  select(0);

  // Match the visible chapter to its delivery format without taking over scrolling.
  const chapters = [...document.querySelectorAll('.cut-list article')];
  const preview = get('.format-stage');
  let frame = 0;
  function update() {
    frame = 0;
    const line = innerHeight * (matchMedia('(max-width:740px)').matches ? .72 : .55);
    const current = Math.max(0,chapters.filter(c => c.getBoundingClientRect().top <= line).length - 1);
    if (+preview.dataset.index === current) return;
    preview.dataset.index = current;
    get('#edit-size').textContent = ['01 / 16:9','02 / 9:16','03 / 1:1'][current];
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  update();
})();
