(() => {
  const sites = document.getElementById('sites');
  const toggles = [];
  function closeTier(button) {
    button.setAttribute('aria-expanded', 'false');
    document.getElementById(button.getAttribute('aria-controls')).hidden = true;
  }
  for (const article of sites.querySelectorAll('article')) {
    const id = article.querySelector('.try').hash.split('/')[1];
    const panel = document.getElementById('inside-' + id);
    article.after(panel);
    const button = document.createElement('button');
    button.className = 'explore-tier';
    button.textContent = 'Explore what’s included';
    button.setAttribute('aria-label', button.textContent + ' in ' + article.querySelector('h3').textContent);
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-expanded', 'false');
    article.append(button);
    toggles.push(button);
    button.onclick = () => {
      const opening = panel.hidden;
      toggles.forEach(closeTier);
      if (opening) {
        panel.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        if (panel.getBoundingClientRect().bottom > innerHeight)
          button.scrollIntoView({block:'start'});
      }
    };
  }
  const comparison = document.getElementById('differences');
  if (location.hash === '#differences') comparison.open = true;
  document.querySelector('.gallery .chapter a').onclick = () => {
    comparison.open = true;
    comparison.querySelector('summary').focus({preventScroll:true});
  };
  const concepts = [
    'Pick a reference film, a look and a release format to estimate shoot days and prepare a brief.',
    'Start with a floor plan. Compare layouts and finishes, then bring a wish list to the builder.',
    'Choose sun exposure, yard size and water use to see suitable planting plans.',
    'Test guest counts, seating layouts and seasonal packages before requesting a tour.',
    'Compare trims, explore color combinations and send a preferred configuration to the dealer.',
    'Explore an illustrated development map and compare floor plans by lot.',
    'Select the rooms, finish level and scope to estimate a remodel timeline.',
    'Compare rooms by view, layout and accessibility before contacting the front desk.'
  ];
  const industry = document.getElementById('industry');
  industry.onchange = () => document.getElementById('concept').textContent = concepts[industry.selectedIndex];
  industry.onchange();

  const report = document.getElementById('report'), month = document.getElementById('month');
  const reports = {
    visitors: {
      label: 'Tier 2', business: 'Good Mud', metric: 'Visits by source',
      description: 'A sample of the visitor data available after analytics setup.',
      months: [
        [420,[238,109,73], 'Bath & Brush'],
        [460,[260,140,60], 'Puppy Introduction'],
        [528,[306,122,100], 'De-shedding']
      ]
    },
    inquiries: {
      label: 'Tier 3', business: 'Undertow', metric: 'Inquiries by source',
      description: 'A sample monthly report with an action for next month.',
      months: [
        [800,[9,4,3], 'Search brought in the most inquiries. Add a short example of an outdoor campaign to the services page.'],
        [960,[11,10,3], 'Visitors from ads sent ten briefs. Test a direct link to the planner beside the first film.'],
        [1000,[13,14,3], 'Ads accounted for 14 of 30 inquiries. Test a second campaign headline focused on turnaround time.']
      ]
    }
  };
  const plan = report.querySelector('details');
  function updateReport() {
    const basic = report.dataset.mode === 'visitors';
    const data = reports[report.dataset.mode];
    const [visits, counts, note] = data.months[month.selectedIndex];
    const total = counts.reduce((a,b)=>a+b,0);
    const labels = ['Search', basic ? 'Social' : 'Ads', 'Other'];
    const [phrase,views,clicks] = [
      ['surf film production',350,24], ['outdoor video production',470,29], ['outdoor brand films',540,46]
    ][month.selectedIndex];
    const search = basic ? '' : '<p><strong>Search highlight</strong><br>“' + phrase +
      '” brought ' + clicks + ' clicks from ' + views + ' appearances on Google.</p>';
    const stats = basic ? [[visits,'Visits'],[counts[0],'From search'],[counts[1],'From social']]
      : [[visits,'Visits'],[total,'Inquiries'],[(100*total/visits).toFixed(1)+'%','Conversion']];
    document.getElementById('numbers').innerHTML =
      '<div class="stats">' + stats.map(([n, label])=>`<div><b>${n.toLocaleString('en-US')}</b>${label}</div>`).join('') + '</div>' +
      counts.map((count,i)=>`<div class="bar">${labels[i]}<span aria-hidden="true"><i style="width:${count*100/total}%"></i></span>${count}</div>`).join('') + search +
      `<p>${basic ? 'Most viewed service this month · ' : ''}${note}</p>`;
  }
  for (const button of document.querySelectorAll('[data-report]')) {
    button.onclick = () => {
      const data = reports[button.dataset.report];
      report.dataset.mode = button.dataset.report;
      report.querySelector('.eyeline').textContent = data.label + ' · Fictional data';
      report.querySelector('h2').firstChild.textContent = data.business + ' ';
      report.querySelector('p').textContent = data.description;
      report.querySelector('h3').textContent = data.metric;
      plan.open = false;
      plan.hidden = report.dataset.mode === 'visitors';
      updateReport();
      report.showModal();
      report.scrollTop = 0;
    };
  }
  document.getElementById('hide-report').onclick = () => report.close();
  report.querySelector('a').onclick = () => report.close();
  month.onchange = updateReport;
})();
