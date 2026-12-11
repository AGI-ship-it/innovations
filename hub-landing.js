/* PROTOTYPE: Tech Incubation Hub launch page (Magic Patterns design "Tech Incubation Hub · Landing Page").
   Active with ?launch (e.g. http://localhost:8000/?launch). It sits on the Innovation Hub's sky; "Launch into the Hub"
   flies the rocket into the Hub (launch.js), and Newsroom links go to the Al Ghurair Newsroom hub. */
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (!window.ATLAS_LANDING) return;

  const VIEW_KEY = 'tih-view';
  const NEWSROOM = 'https://al-ghurair.com/en/newsroom-hub';
  // PROTOTYPE: the Hub's Teams channel link is not known yet; replace '#' with the channel's share link.
  const TEAMS_CHANNEL = '#';
  const ext = `href="${NEWSROOM}" target="_blank" rel="noopener"`;
  /* Tabs (site architecture v4, after the website review): Discover (statement + highlights, our services, our team),
     Foresight Reports (flipbook), Tech Radar (overview), Contact us (have an idea form), then Newsroom as a link. */
  const TABS = [
    { id: 'discover', label: 'Discover' },
    { id: 'foresight', label: 'Foresight Reports' },
    { id: 'tech-radar', label: 'Tech Radar' },
    { id: 'contact', label: 'Contact us' },
  ];
  const tabHref = id => { const u = new URLSearchParams(location.search); if (id === 'discover') u.delete('tab'); else u.set('tab', id); const q = u.toString(); return q ? `?${q}` : './'; };
  // Hub figures (last updated 1 Dec 2026, from the content review): [label, number, suffix]. They will change over time.
  const KPIS = [['Use cases identified', 60, '+'], ['Quick wins prioritised', 20, '+'], ['Prototypes in progress', 2, '']];
  /* Where we look: read from the use cases. The best-ranked use case in each service line, then the top four of
     those, so the band follows the Hub's own prioritisation. Each has a photo in assets/landing/usecases/<id>.jpg. */
  const FOCUS_PHOTOS = ['uc-40', 'uc-34', 'uc-14', 'uc-03'];
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const focusCases = () => {
    const best = {};
    (window.RADAR_DATA?.useCases || []).filter(u => u.collection === 'service' && u.prioritisation?.rank != null).forEach(u => {
      if (!best[u.groupId] || u.prioritisation.rank < best[u.groupId].prioritisation.rank) best[u.groupId] = u; });
    return Object.values(best).sort((a, b) => a.prioritisation.rank - b.prioritisation.rank).slice(0, 4);
  };
  const TRENDS = [
    ['Generative AI & copilots', 'Answers in seconds, not searches', true],
    ['AI/ML predictive maintenance', 'Repairs made before breakdowns'],
    ['IoT & smart buildings', 'Every site, one live view'],
    ['Building systems & HVAC', 'Energy savings, managed remotely', true],
    ['ESG & carbon tracking', 'Sustainability you can measure'],
    ['Robots, drones & wearables', 'Safer work, made faster'],
  ];
  const DOMAINS = ['Generative AI', 'AI copilots', 'Machine learning', 'Predictive maintenance', 'Computer vision', 'IoT', 'Smart buildings',
    'HVAC optimisation', 'Energy management', 'ESG & carbon tracking', 'Digital twins', 'Robotics', 'Drones', 'Wearables',
    'Process automation', 'Data platforms', 'Cybersecurity'];
  const STAGES = [
    { n: '01', name: 'Discovery', objective: 'Identify opportunities', description: 'Scan the market and the business to find problems worth solving.',
      capabilities: ['Foresight & trend scanning', 'Market research', 'Problem & opportunity framing'], outcome: 'A ranked list of opportunities' },
    { n: '02', name: 'Validation', objective: 'Prioritise what matters', description: 'Test each idea against the business case before any build starts.',
      capabilities: ['Idea design', 'Idea validation & feasibility assessment'], outcome: 'Validated ideas with a clear case' },
    { n: '03', name: 'Prototyping', objective: 'Build & test', description: 'Design the future service and prove it works with real users.',
      capabilities: ['Concept & service design', 'Rapid prototyping', 'Implementation assessment'], outcome: 'A tested, high value prototype' },
    { n: '04', name: 'Handover', objective: 'Prepare for implementation', description: 'Define what delivery teams need to implement it.',
      capabilities: ['Business requirements definition', 'Delivery readiness review'], outcome: 'Concept prototype, handover pack and filled demand template' },
  ];
  const CAPABILITIES = [
    ['Foresight & trend scanning', 'Discovery', 'You sense the change in the industry/market but need to map it to business priorities.', ['Trend brief', 'Opportunity map'], 'We scan trending technology domains and map them to your business priorities.'],
    ['Market research', 'Discovery', 'You need evidence on customers, vendors or competitors before deciding.', ['Research report', 'Vendor landscape'], 'Desk research and interviews, summarised into decisions you can act on.'],
    ['Problem & opportunity framing', 'Discovery', 'A pain point is clear but the problem behind it isn’t, or the pain points and their root causes still need to be found.', ['Problem statement', 'Opportunity canvas'], 'Short working sessions that turn symptoms into a problem worth solving.'],
    ['Idea design', 'Validation', 'You have a problem and want strong options to solve it.', ['Idea cards', 'Concept sketches'], 'Structured ideation with your team through co-creation workshops, to define the future state or solution.'],
    ['Idea validation & feasibility', 'Validation', 'You feel that an idea is promising but need to know whether it will pay off.', ['Feasibility assessment', 'Business case outline'], 'We test value, viability and technical fit before any build.'],
    ['Concept & service design', 'Prototyping', 'You need to define visual concept for clarity on user journeys for an idea.', ['Service blueprint', 'User journeys'], 'We design the target end-to-end experience with business users in the room.'],
    ['Rapid prototyping', 'Prototyping', 'You want to see it working on a small scale before committing budget.', ['Working prototype', 'Test findings'], 'Short build cycles, tested with users each week.'],
    ['Implementation assessment', 'Prototyping', 'You see that the prototype works and you need to know what scaling involves.', ['Implementation options', 'Risk register'], 'We review integration, data and operating-model needs with IT.'],
    ['Business requirements', 'Handover', 'You have decided to scale and need a clear brief for solution delivery on a larger scale.', ['Prototype', 'Handover pack', 'Filled demand template'], 'We translate prototype learnings into requirements the business signs off.'],
  ];
  // Type of value: AGI's five value drivers (from the operating model rubric, 1 Dec 2026)
  const BENEFITS = [
    ['P01', 'Expand Revenue & Unlock New Value Streams', 'trending-up', 'Revenue'],
    ['P02', 'Optimise Cost & Operational Efficiency', 'piggy-bank', 'Cost & efficiency'],
    ['P03', 'Strengthen Resilience & Strategic Agility', 'shield-half', 'Resilience'],
    ['P04', 'Elevate Workforce Capability & Culture', 'users-round', 'Workforce'],
    ['P05', 'Accelerate Digital, Data & AI Transformation', 'brain-circuit', 'Digital & AI'],
  ];

  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('stars-paused');
  const ic = name => `<i data-lucide="${name}"></i>`;
  const paintIcons = root => window.lucide?.createIcons({ attrs: { 'aria-hidden': 'true', focusable: 'false' }, root });

  /* Internal product for now (content review, 1 Dec 2026): the page always shows the Teams view and the Public / Teams
     switch is hidden. The Public view and its form stay in the code for a later public launch. */
  let view = 'teams', intent = 'question', capIndex = 0, svcStage = 0;
  // Teams start on Share an idea; Public visitors start on a question.
  const defaultIntent = () => view === 'teams' ? 'idea' : 'question';
  intent = defaultIntent();

  /* ---------- Markup ---------- */
  const segmented = (label, value, options, name) => `
    <div class="hl-seg" role="radiogroup" aria-label="${label}" data-seg="${name}">
      ${options.map(([v, l]) => `<button type="button" role="radio" data-value="${v}" aria-checked="${v === value}" tabindex="${v === value ? 0 : -1}">${l}</button>`).join('')}
    </div>`;
  const viewSwitch = () => ''; // hidden while the Hub is internal; was segmented('Audience view', view, [['public', 'Public'], ['teams', 'Teams']], 'view')

  const kpis = () => `
    <p class="hl-mono hl-dim hl-kpi-label">Highlights</p>
    <dl class="hl-kpis">
      ${KPIS.map(([l, v, plus]) => `<div><dt>${l}</dt><dd><span class="hl-count" data-to="${v}" aria-label="${v}${plus}">${reduced() ? String(v).padStart(2, '0') : '00'}</span>${plus ? `<span aria-hidden="true">${plus}</span>` : ''}</dd></div>`).join('')}
    </dl>
    <p class="hl-mono hl-dim hl-kpi-note">T+ <time datetime="2026-12-01">1 Dec 2026</time> · last updated</p>`;

  const hero = () => `
    <section id="discover" class="hl-hero" aria-labelledby="hl-hero-title">
      <div class="hl-hero-sky" aria-hidden="true">
        <canvas class="hl-stars"></canvas>
        <img class="hl-hero-bg" src="assets/landing/hero.png" alt="">
        <div class="hl-rocket"><div class="hl-rocket-float"><img src="assets/landing/rocket.png" alt=""><span class="hl-flame"></span><span class="hl-flame hl-flame-core"></span></div></div>
        <span class="hl-scrim"></span>
      </div>
      <div class="hl-wrap hl-hero-inner">
        <div class="hl-hero-copy">
          <p class="hl-mono hl-kicker">Tech Incubation Hub</p>
          <h1 id="hl-hero-title" class="hl-display"><span class="hl-line">Turning innovative ideas</span> <span class="hl-line"><em>into</em> high value prototypes</span></h1>
          <p class="hl-lede">We discover, validate & prototype ideas for business problems by applying proven & emerging technologies across Al Ghurair businesses through a rapid tech incubation cycle.</p>
          <div class="hl-actions">
            <a href="#about" class="lp-primary hl-btn" data-to="about">Our services ${ic('chevron-down')}</a>
            <a href="#team" class="lp-ghost hl-btn" data-to="team">Our team ${ic('chevron-down')}</a>
          </div>
        </div>
        <div class="hl-clock" data-slot="kpis">${kpis()}</div>
      </div>
    </section>`;


  /* ---------- Tech Radar page: domains, the radar, use case highlights, then Enter the Radar and the full report ---------- */
  const MATURITY = [
    ['Established', 3, 'Proven and in use. Ready to scale across the business.'],
    ['Scaling', 2, 'Working in early sites. Being rolled out more widely.'],
    ['Emerging', 1, 'Early technology. We start with a careful pilot.'],
  ];
  const radarStats = () => {
    const all = window.RADAR_DATA?.useCases || [], by = m => all.filter(u => u.maturity === m).length;
    return { cases: all.length, domains: DOMAINS.length, by };
  };

  /* The radar graphic: every use case is a dot. Rings are maturity (Established inside, Emerging outside), sectors are
     the service lines. Positions are fixed per use case, so the picture is the same on every visit. */
  const radarSvg = () => {
    const all = window.RADAR_DATA?.useCases || [], groups = (window.RADAR_DATA?.serviceGroups || []).map(g => g.id);
    const n = Math.max(groups.length, 1), band = { Established: [.14, .38], Scaling: [.44, .66], Emerging: [.72, .9] };
    const hash = t => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967295; };
    const R = 200, C = 210, colour = { Established: '#62e08c', Scaling: '#f5c26b', Emerging: '#6fc6ff' };
    const dots = all.map(u => {
      const g = Math.max(0, groups.indexOf(u.groupId)), [r0, r1] = band[u.maturity] || band.Scaling;
      const a = (g + .12 + hash(u.id + 'a') * .76) / n * Math.PI * 2 - Math.PI / 2, r = (r0 + hash(u.id + 'r') * (r1 - r0)) * R;
      return `<circle cx="${(C + Math.cos(a) * r).toFixed(1)}" cy="${(C + Math.sin(a) * r).toFixed(1)}" r="4.2" fill="${colour[u.maturity] || '#fff'}"/>`;
    }).join('');
    const spokes = groups.map((_, i) => { const a = i / n * Math.PI * 2 - Math.PI / 2; return `<line x1="${C}" y1="${C}" x2="${(C + Math.cos(a) * R).toFixed(1)}" y2="${(C + Math.sin(a) * R).toFixed(1)}"/>`; }).join('');
    return `<svg viewBox="0 0 420 420" aria-hidden="true">
      <defs><radialGradient id="hl-rd2-glow"><stop offset="0" stop-color="#de0090" stop-opacity=".22"/><stop offset="1" stop-color="#de0090" stop-opacity="0"/></radialGradient>
        <linearGradient id="hl-rd2-sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff7fd0" stop-opacity="0"/><stop offset="1" stop-color="#ff7fd0" stop-opacity=".28"/></linearGradient></defs>
      <circle cx="${C}" cy="${C}" r="${R}" fill="url(#hl-rd2-glow)"/>
      <g class="hl-rd2-grid">${[.41, .69, 1].map(k => `<circle cx="${C}" cy="${C}" r="${(k * R).toFixed(1)}"/>`).join('')}${spokes}</g>
      <g class="hl-rd2-sweep"><path d="M${C} ${C} L${C + R} ${C} A${R} ${R} 0 0 0 ${(C + Math.cos(-.9) * R).toFixed(1)} ${(C + Math.sin(-.9) * R).toFixed(1)} Z" fill="url(#hl-rd2-sweep)"/></g>
      <g class="hl-rd2-dots">${dots}</g>
      <circle cx="${C}" cy="${C}" r="5" fill="#fff"/>
    </svg>`;
  };
  const radarVisual = () => {
    const st = radarStats();
    return `
      <div class="hl-rd2-panel">
        <figure class="hl-rd2-scope hl-rd2-view"><button type="button" class="hl-rd2-shot" data-act="hub-dissolve" aria-label="Open the Emerging Tech Radar"><iframe class="hl-rd2-live" src="./?hub&embed" title="The Emerging Tech Radar, live" loading="lazy" tabindex="-1" aria-hidden="true"></iframe><span class="sr-only">The Emerging Tech Radar: business areas as planets around the Hub. Facilities is live with ${st.cases} use cases.</span><span class="hl-rd2-shot-go">Open the radar ${ic('arrow-up-right')}</span></button></figure>
        <div class="hl-rd2-copy">
          <p class="hl-mono hl-kicker">Edition 01 · Facilities</p>
          <h2 id="hl-radar-title" class="hl-h2 hl-rd2-h2">Emerging Tech Radar</h2>
          <p class="hl-sub hl-rd2-sub">The Emerging Tech Radar maps the proven & emerging technologies we track for Al Ghurair businesses: what each one is, how ready it is today & the use cases where it can help.</p>
          <p class="hl-body">Each planet is a business area. Open Facilities to see its use cases, grouped by how ready each one is today.</p>
          <ul class="hl-rd2-legend">${MATURITY.map(([m, n, t]) => `<li class="is-${m.toLowerCase()}"><span class="hl-rd2-stage" aria-hidden="true">${[1, 2, 3].map(k => `<i${k <= n ? ' class="is-on"' : ''}></i>`).join('')}</span><strong>${st.by(m)}</strong><span><b>${m}</b></span></li>`).join('')}</ul>
          <p class="hl-dim hl-rd2-note">${st.domains} tech domains · 1 of 4 business areas live</p>
          <p class="hl-radar-go"><button type="button" class="hl-link" data-act="hub-dissolve">Open the Tech Radar ${ic('arrow-up-right')}</button></p>
        </div>
      </div>`;
  };
  const useCaseHighlights = () => `
    <div class="hl-focus" id="hl-stories">
      <div class="hl-wrap hl-focus-head">
        <h3 class="hl-h3">Use case highlights</h3>
        <div class="hl-focus-aside">
          <p class="hl-body hl-oneline">Our four <b class="hl-pink">top-ranked</b> facilities use cases, and what they have delivered.</p>
          <button type="button" class="hl-link hl-view-all" data-act="hub-dissolve">View all use cases ${ic('arrow-up-right')}</button>
        </div>
      </div>
      <ul>
        ${focusCases().map(u => `<li><a href="./#${esc(u.id)}" class="hl-focus-card" aria-label="${esc(u.title)}: see it in the Emerging Tech Radar">
          <img src="assets/landing/usecases/${FOCUS_PHOTOS.includes(u.id) ? u.id : FOCUS_PHOTOS[0]}.jpg" alt="" loading="lazy">
          <span class="hl-focus-go" aria-hidden="true">${ic('arrow-up-right')}</span>
          <span class="hl-focus-rank">#${u.prioritisation.rank} · ${esc(u.prioritisation.category)}</span>
          <strong class="hl-focus-title">${esc(u.title)}</strong>
          ${u.value ? `<span class="hl-focus-value">${esc(String(u.value).split(';')[0].trim())}</span>` : ''}
        </a></li>`).join('')}
      </ul>
    </div>`;
  /* Use case highlights: what the Hub does today (the Foresight Report covers what is next). Each card opens a ~2-minute
     story. PROTOTYPE: draft copy from the workshop decks; Humza is sending the prospect-to-lead article. */
  const STORIES = [
    { id: 'prospect-to-lead', status: 'Concept prototype', planet: 'clouds', title: 'Prospect to Lead Automation', sub: 'Commercial & Bidding · Dynamics 365 + AI',
      source: 'Built from the AGFS and Tech Incubation Hub co-creation workshop, November 2026.',
      teaser: 'AGFS searches around 70 tender portals manually every day and still risks missing good opportunities. A new AI prototype turns each tender email into a qualified sales lead and could add an estimated AED 13.5M of new contracts a year.',
      headline: 'Every tender in time: how AI turns tender emails into qualified leads at AGFS',
      standfirst: 'Public and private clients across the UAE publish facility management tenders every day. The Al Ghurair Tech Incubation Hub worked with AG Facilities Solutions (AGFS) to ensure relevant tenders are discovered, reviewed and approved in time for bidding.',
      article: [
        ['The challenge', 'triangle-alert', [
          'Today a Bid Analyst in Business Development checks around 70 tender portals and the tender links that clients send by email. This search takes about five hours a day.',
          'Each relevant tender is then summarised manually and sent by email to the VP Commercial and the Operations head of the service line for review. After a go-ahead is confirmed by email, the Bid Analyst types the details into the sales system as a new lead.',
          'This way of working creates three problems:']],
        ['What the technology does', 'cpu', [
          'The Hub built a working prototype that connects the tender mailbox in Microsoft Outlook to the sales system in Microsoft Dynamics 365. When a tender email arrives the solution creates a draft lead automatically and attaches the tender documents.',
          'Artificial intelligence helps read the documents in English or Arabic and writes a short summary of the scope. It picks out key dates, tender fees and confidentiality agreements and records them as tracked actions. It also checks each tender against agreed qualification criteria and suggests a priority.',
          'The Commercial Leader, and optionally the Head of Commercial, review every AI suggestion before the lead is saved in Dynamics. A shared tracker follows up every approval with reminders. Approved tenders then pass straight to the bidding team.']],
        ['The expected value', 'trending-up', [
          'AGFS business leaders estimated the value in a workshop. They expect that around 30 tenders that are missed today would be found in time each year. At a win rate of about 15% and an average contract value of AED 3M this could add an estimated AED 13.5M in revenue from new contracts annually.',
          'The solution should also cut the time to turn a new tender prospect into an approved lead from two and a half days to one day. This gives the bidding team an extra day and a half to prepare each bid. It should also free around 625 hours of screening time a year for the bid analysts and the rest of the commercial team, saving time for higher-value bid work.']]],
      problems: [['search-x', 'Tenders seen late', 'Tenders published after the daily check are seen late and some are missed altogether.'],
        ['hourglass', 'Approvals wait', 'Approvals wait in email inboxes with no agreed response time, which leaves less time to prepare a strong bid.'],
        ['scale', 'Different answers', 'Decisions depend on individual reviewers, so similar tenders may receive different bidding decisions.']],
      flow: [['mail', 'Tender email arrives', 'Outlook'], ['file-plus', 'Draft lead created', 'Dynamics 365'], ['sparkles', 'AI summary & priority', 'English or Arabic'],
        ['user-check', 'Bid Analyst reviews', 'People stay in control'], ['badge-check', 'Commercial leader approves', 'Same system'], ['send', 'Bidding team', 'Straight hand-off']],
      figures: [['AED 13.5M', 'new contracts a year'], ['1 day', 'from tender to approved lead, down from 2.5'], ['625 hours', 'of screening time freed a year']],
      points: ['AI turns each tender email into a qualified sales lead', 'Could add an estimated AED 13.5M of new contracts a year'],
      what: 'Every new AGFS contract starts as a tender. Today one bid analyst finds them by hand: 11 key portals are checked from a diary each day at 3 pm, and about 40% of prospects arrive as emailed links. Finds go into an Excel tracker, documents sit on a local drive, details are retyped for the service-line head, and approval waits on email before the lead is typed into Dynamics 365. Some tenders are seen late, and some are missed.',
      workshop: 'We didn’t design this for the business. We designed it with them. In a 2.5-hour co-creation workshop, the people who live this process every day — business development, commercial and operations — walked the printed workflow, added what we had missed on sticky notes, voted on the pain points, built the future flow lane by lane and put their own numbers into the value equations.',
      photos: [['p2l-vote', 'Voting on pain points'], ['p2l-tobe', 'Designing the to-be flow'],
        ['p2l-notes', 'Ideas on sticky notes'], ['p2l-value', 'Estimating the value']],
      steps: ['Validated today’s process. The room ranked seven pain points; the top three were manual portal browsing, HoD approval waiting on email, and prequalification that depends on one person’s judgement.',
        'Co-designed the to-be flow. Emailed links become Dynamics 365 leads automatically; AI summarises each tender, then prequalifies and prioritises it on agreed criteria. The VP Commercial approves, Ops heads answer within 24 hours, and a tracker chases replies.',
        'Agreed the value and built the concept prototype. Next is the system prototype: an Outlook component in the Dynamics lead module.'],
      challenge: 'Tenders are scanned manually once a day, so AGFS sees some opportunities late and may miss others.',
      outcome: 'Every tender becomes a Dynamics lead with one summary, the same criteria every time, and a clean hand-off to the bidding team.',
      value: [['P01', 'AED 13.5M a year in new contracts from tenders found in time (30 missed tenders × 15% win rate × AED 3M)'],
        ['P01', 'AED 7.2M more qualified pipeline in Dynamics 365'], ['P02', '625 hours of tender screening freed a year'],
        ['P02', '1.5 days gained per bid: the lead is created in 1 day instead of 2.5']] },
    { id: 'variable-work-order', soon: true, status: 'Concept prototype', planet: 'bands', title: 'Variable work order', sub: 'Operations · Dynamics 365',
      teaser: 'Quoting and approving variations and additional works in one flow, on Dynamics.',
      points: ['Variations quoted and approved in one flow', 'Built to live on Dynamics, where the work order already sits'],
      what: 'Story to come.', steps: [], challenge: 'To come.', outcome: 'To come.', value: [] },
    { id: 'manpower', soon: true, status: 'In discovery', planet: 'veins', title: 'Manpower optimisation', sub: 'Operations & Deployment · AI recommendation engine',
      teaser: 'A recommendation engine for the right crew size and skill mix on each contract.',
      points: ['Finds under- and over-supplied contracts across about 600 contracts', 'Recommends the leanest crew that still meets the SLA'],
      what: 'Manpower is about 80% of the cost base, yet staffing on about 600 contracts is reviewed by hand, and only the biggest or most visible ones get attention.',
      steps: ['With operations, we mapped three scenarios: under-supplied contracts, over-supplied maintenance contracts and an idle reliever pool.',
        'We listed the data an engine would learn from: skills, cost per worker, utilisation and SLA outcomes.',
        'Next: shape the recommendation engine and the margin forecast for each action.'],
      challenge: 'Billing gaps and excess labour cost are hard to find across the whole portfolio.',
      outcome: 'Staffing recommendations and a margin uplift forecast for each contract.',
      value: [['P01', 'Recover billing on under-supplied contracts'], ['P02', 'Leaner crews where the SLA is already met']] },
  ];
  /* Use case highlights, in the radar's style: each story is a planet with a glowing node and a connector into its card,
     like a planet's hover card in the radar. A story opens full screen, like a use case in the radar. */
  const storyTag = st => `<span class="hl-story-tag${st.status === 'In discovery' ? ' is-discovery' : ''}">${st.status}</span>`;
  const highlights = () => `
    <section id="highlights" class="hl-section hl-stories" aria-labelledby="hl-stories-title">
      <div class="hl-wrap hl-ul">
        <div class="hl-ul-head">
          <h2 id="hl-stories-title" class="hl-h2">Use case highlights</h2>
          <p class="hl-sub">Short stories from our work: what each use case is, what we did and the value we expect.</p>
        </div>
        <ul class="hl-ul-list">${STORIES.map(st => `
          <li><button type="button" class="hl-ul-row${st.status === 'In discovery' ? ' is-discovery' : ''}" data-act="story" data-story="${st.id}" aria-label="${st.title}: read the story, 2 minutes">
            <span class="hl-ul-planet" aria-hidden="true"><span class="hl-pl is-${st.planet}"></span></span>
            <span class="hl-ul-body">
              <strong>${st.title}</strong>
              <span class="hl-ul-text" data-full="${st.teaser}"><span>${st.teaser}</span></span>
            </span>
            <span class="hl-ul-read"><b>2 min</b><span>read</span></span>
            <span class="hl-ul-go" aria-hidden="true">${ic('arrow-up-right')}</span>
          </button></li>`).join('')}
        </ul>
      </div>
    </section>`;
  const storyPage = (st, i) => `
    <button type="button" class="hl-sv-close" data-story-close aria-label="Close">${ic('x')}</button>
    <aside class="hl-sv-side" aria-hidden="true">
      <span class="hl-sv-ring"><span class="hl-pl is-${st.planet}"></span><i></i><i></i><i></i><span class="hl-sv-node"></span></span>
      <span class="hl-sv-side-title">${st.title}</span>
      <span class="hl-sv-side-tag">${st.status}</span>
    </aside>
    <span class="hl-sv-link" aria-hidden="true"><span class="hl-fork"></span></span>
    <div class="hl-sv-main">
      <div class="hl-sv-scroll">
        <h2 id="hl-story-title">${st.headline || st.title}</h2>
        <p class="hl-sv-sub">${st.sub}</p>
        ${st.article ? `
        <p class="hl-sv-standfirst">${st.standfirst}</p>
        ${st.article.map(([h, icon, paras], k) => `<section><h3 class="hl-sv-h"><span class="hl-sv-hi">${ic(icon)}${h}</span>${k === 0 ? `<span class="hl-sv-h-aside"><span class="hl-sv-pill is-status">${st.status}</span><span class="hl-sv-pill">${ic('clock')} 2 min read</span></span>` : k === 2 ? '<span class="hl-sv-h-aside"><span class="hl-sv-pill">Estimate</span></span>' : ''}</h3>
          ${paras.map(t => `<p class="hl-sv-lead">${t}</p>`).join('')}
          ${k === 0 ? `<ul class="hl-sv-probs">${st.problems.map(([i2, t, d]) => `<li><span class="hl-sv-ic">${ic(i2)}</span><b>${t}</b><span>${d}</span></li>`).join('')}</ul>` : ''}
          ${k === 1 ? `<ol class="hl-sv-flow">${st.flow.map(([i2, t, d]) => `<li><span class="hl-sv-ic">${ic(i2)}</span><b>${t}</b><span>${d}</span></li>`).join('')}</ol>` : ''}
          ${k === 2 ? `<ul class="hl-sv-figs">${st.figures.map(([n, l], j) => `<li><span class="hl-sv-ic">${ic(['trending-up', 'clock', 'hourglass'][j])}</span><b>${n}</b><span>${l}</span></li>`).join('')}</ul>` : ''}</section>`).join('')}
        ${st.photos ? `<section><figure class="hl-sv-strip is-end"><div>${st.photos.map(([src, cap]) => `<img src="assets/landing/stories/${src}.jpg" alt="${cap}" title="${cap}">`).join('')}</div>
          <figcaption>${ic('users-round')} From the co-creation workshop with business development, commercial and operations, November 2026</figcaption></figure></section>` : ''}
` : st.soon ? `<div class="hl-sv-soon"><span class="hl-sv-pill is-status">${st.status}</span><h3>Coming soon</h3><p>This story is being written. Check back soon.</p></div>` : `
        ${st.source ? `<p class="hl-story-draft hl-sv-source">${ic('users-round')} ${st.source}</p>` : `<p class="hl-story-draft"><span class="hl-wn-draft">Draft</span> ${st.id === 'variable-work-order' ? 'Placeholder until the story is written.' : 'Draft from the discovery deck.'}</p>`}
        <section><h3 class="hl-sv-h"><span>The use case</span><span class="hl-sv-h-aside"><span class="hl-sv-pill is-status">${st.status}</span><span class="hl-sv-pill">${ic('clock')} 2 min read</span></span></h3><p class="hl-sv-lead">${st.what}</p></section>
        ${st.workshop ? `<section><h3 class="hl-sv-h"><span>Co-created with the business</span><span class="hl-sv-h-aside"><span class="hl-sv-pill">${ic('users-round')} Workshop · 2.5 hours</span></span></h3><p class="hl-sv-lead">${st.workshop}</p>
          <div class="hl-sv-photos">${st.photos.map(([src, cap]) => `<figure><img src="assets/landing/stories/${src}.jpg" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('')}</div></section>` : ''}
        <section><h3 class="hl-sv-h"><span>What we did</span></h3>
          ${st.steps.length ? `<ol class="hl-sv-steps">${st.steps.map((t, k) => `<li><span class="hl-sv-step">Step <b>${k + 1}</b></span><p>${t}</p></li>`).join('')}</ol>` : '<p class="hl-sv-lead">To come.</p>'}
          <div class="hl-sv-co">
            <div class="hl-sv-ch"><p class="hl-sv-co-h"><span class="hl-sv-badge">${ic('triangle-alert')}</span>Challenge</p><p>${st.challenge}</p></div>
            <span class="hl-sv-co-arrow" aria-hidden="true">${ic('arrow-right')}</span>
            <div class="hl-sv-out"><p class="hl-sv-co-h"><span class="hl-sv-badge">${ic('circle-check')}</span>Outcome</p><p>${st.outcome}</p></div>
          </div>
        </section>
        <section><h3 class="hl-sv-h"><span>Expected value</span><span class="hl-sv-h-aside"><span class="hl-sv-pill">Estimate</span></span></h3>
          ${st.value.length ? `<ul class="hl-sv-value">${st.value.map(([c, v]) => `<li><span class="hl-mono">${c}</span>${v}</li>`).join('')}</ul>` : '<p class="hl-sv-value hl-sv-lead">To come.</p>'}</section>`}
      </div>
      <div class="hl-sv-pager"><button type="button" data-story-step="-1" aria-label="Previous story">${ic('chevron-left')}</button><span>${i + 1} / ${STORIES.length}</span><button type="button" data-story-step="1" aria-label="Next story">${ic('chevron-right')}</button></div>
    </div>`;

  const radarPage = () => `
    <section id="tech-radar" class="hl-section hl-tab-first" aria-labelledby="hl-radar-title">
      <div class="hl-wrap">
        <div class="hl-block hl-rd2">${radarVisual()}</div>
        <a href="#highlights" class="hl-scrollcue" data-to="highlights" aria-label="Scroll down to Use case highlights"><span class="hl-scrollcue-text"><small>Next</small>Use case highlights</span><span class="hl-scrollcue-line" aria-hidden="true"></span></a>
      </div>
    </section>
    ${highlights()}`;

  /* ---------- Foresight Reports: one card per report, each opens a flipbook. Start with one; add more over time. ---------- */
  const REPORTS = [
    { id: 'fm', live: true, sector: 'Facilities Management', title: 'Emerging Tech Trends in Facility Management', edition: 'Edition 01 · Nov 2026', cover: 'uc-40', pages: 12 },
    { id: 'healthcare', sector: 'Healthcare', tone: 'teal', title: 'Emerging Tech Trends in Healthcare' },
    { id: 'foods', sector: 'Foods', tone: 'green', title: 'Emerging Tech Trends in Foods' },
    { id: 'automotive', sector: 'Automotive', tone: 'blue', title: 'Emerging Tech Trends in Automotive' },
  ];
  /* Each report shows as a closed book on a stage; on hover the cover swings open onto its contents page, the same
     way the flipbook opens. */
  const bookArt = r => `
      <span class="hl-rep-stage" aria-hidden="true">
        <span class="hl-book${r.live ? '' : ' is-ghost'}${r.tone ? ` is-${r.tone}` : ''}">
          <span class="hl-book-edge"></span>
          <span class="hl-book-inside"><span class="hl-book-kick">In this report</span><b>Contents</b><i></i><i></i><i></i><i></i></span>
          <span class="hl-book-cover">
            ${r.live ? `<img src="assets/landing/usecases/${r.cover}.jpg" alt="" loading="lazy">` : ''}
            <span class="hl-book-title"><span>Foresight Report</span><b>${r.title}</b></span>
          </span>
        </span>
      </span>`;
  // Compact cards, four to a row: the book, the sector, and either "Flipbook · n pages" or "Coming soon"
  const reportCard = r => r.live ? `
    <li><button type="button" class="hl-rep is-live" data-act="report" data-report="${r.id}" aria-label="${r.title}: open the flipbook">
      ${bookArt(r)}
      <span class="hl-rep-body">
        <span class="hl-rep-sector">${r.sector}</span>
        <span class="hl-mono hl-dim">${r.edition}</span>
        <span class="hl-rep-kind">${ic('book-open')} Flipbook · ${r.pages} pages</span>
      </span>
    </button></li>` : `
    <li><div class="hl-rep is-soon${r.tone ? ` is-${r.tone}` : ''}">
      ${bookArt(r)}
      <span class="hl-rep-body">
        <span class="hl-rep-sector">${r.sector}</span>
        <span><span class="hl-tag hl-tag-in-flight">Coming soon</span></span>
      </span>
    </div></li>`;
  const foresightPage = () => `
    <section id="foresight" class="hl-section hl-tab-first" aria-labelledby="hl-fs-title">
      <div class="hl-wrap">
        <div class="hl-head">
          <h2 id="hl-fs-title" class="hl-h2">Foresight Reports</h2>
          <p class="hl-sub">Sector-specific reports on the key trends & use cases in each sector, with views from its leaders on how these trends will shape their business.</p>
        </div>
        <ul class="hl-reps">${REPORTS.map(reportCard).join('')}</ul>
      </div>
    </section>`;

  /* The report as a flipbook, laid out like a magazine. PROTOTYPE: the first report is still being written (emerging
     tech trends in FM, top use cases, views from Faisal and MSL). Figures and use cases come from the radar's data;
     photos are samples and every note marked "Draft" is dummy text until the team supplies its own. */
  // Foreword: Saad's title is confirmed; the text is a draft for him to edit.
  const FOREWORD = { name: 'Saad Farooq', photo: 'sample-1', role: 'Senior Vice President, Software Engineering', unit: 'Group Digital & Technology',
    lede: 'Facilities is where technology meets people every day: in the buildings we run, the sites we maintain and the customers we serve.',
    body: [
      'This first Foresight Report brings together what the Tech Incubation Hub has learned from scanning 17 technology domains and working alongside our facilities teams. It separates what is proven and ready to scale from what still needs a careful pilot.',
      'Our aim is simple: help every Al Ghurair business invest with confidence, learn from each other, and move from good ideas to working solutions faster.',
    ] };
  const PULL = { name: 'Ayesha', photo: 'sample-2', note: 'Every use case here started as a conversation with a site team. The best ideas came from the people who run our buildings.' };
  const TEAM_NOTES = [
    { name: 'Saad Farooq', photo: 'sample-1', note: 'The surprise for me was how much is already proven. Most of this is about scaling what works, not betting on the unknown.' },
    { name: 'Ayesha', photo: 'sample-2', note: 'Energy and comfort came up in almost every site visit. Expect the next pilots to start there.' },
    { name: 'Rehan', photo: 'sample-3', note: 'We kept it practical: what each technology does, how ready it is, and what it has already delivered for us.' },
  ];
  const TREND_ICON = { 'Generative AI & copilots': 'sparkles', 'AI/ML predictive maintenance': 'wrench', 'IoT & smart buildings': 'building-2',
    'Building systems & HVAC': 'thermometer', 'ESG & carbon tracking': 'leaf', 'Robots, drones & wearables': 'bot' };
  const reportPages = () => {
    const r = REPORTS[0], st = radarStats(), top = focusCases(), lead = top[0];
    const photo = u => FOCUS_PHOTOS.includes(u?.id) ? u.id : FOCUS_PHOTOS[0];
    const firstLine = t => esc(String(t || '').split(/(?<=\.)\s/)[0]);
    const draft = '<span class="hl-fb-demo">Demo content</span>';
    const demo = '<span class="hl-fb-demo">Demo content</span>';
    const voice = v => `
      <p class="hl-fb-kick">0${v.n} · A view from</p>
      <div class="hl-fb-voice">
        <span class="hl-fb-portrait" aria-hidden="true">${ic('user-round')}<small>Photo to come</small></span>
        <div><h3 class="hl-fb-h">${v.name}</h3><p class="hl-fb-role"><b>${v.role}</b>${v.unit ? `<span>${v.unit}</span>` : ''}</p></div>
      </div>
      <blockquote class="hl-fb-quote">${v.quote}</blockquote>
      <dl class="hl-fb-qa">${v.qa.map(([q, a]) => `<dt>${q}</dt><dd>${a}</dd>`).join('')}</dl>
      <p class="hl-fb-demo-note">${demo}<span>Sample text to show the layout. ${v.name}’s own words will replace it.</span></p>`;
    return [
      // 0 cover
      `<div class="hl-fb-cover2">
        <div class="hl-fb-cover2-top">
          <p class="hl-fb-cover2-kick">Foresight Report · Edition 01 · November 2026</p>
          <h2><em>Facility Management:</em> the emerging tech that is ready now & what to watch next</h2>
          <i class="hl-fb-cover2-bar" aria-hidden="true"></i>
          <p class="hl-fb-cover2-brand"><img src="assets/mark-white.svg?v=2" alt="">Tech Incubation Hub<span>Al Ghurair</span></p>
        </div>
        <div class="hl-fb-cover2-photo"><img src="assets/landing/usecases/${r.cover}.jpg" alt=""><span>${st.domains} domains · ${st.cases} use cases · 4 views</span></div>
      </div>`,
      // 1 foreword: a note from the team
      `<p class="hl-fb-kick">Foreword</p><h3 class="hl-fb-h">Why we wrote <mark>this report</mark></h3>
        <div class="hl-fb-foreword">
          <figure class="hl-fb-fig"><img src="assets/landing/people/${FOREWORD.photo}.jpg" alt=""><figcaption>Sample photo</figcaption></figure>
          <div>
            <p class="hl-fb-p hl-fb-lede hl-fb-dropcap">${FOREWORD.lede}</p>
            ${FOREWORD.body.map(t => `<p class="hl-fb-p">${t}</p>`).join('')}
          </div>
        </div>
        <p class="hl-fb-sign"><b>${FOREWORD.name}</b><span>${FOREWORD.role}</span><span>${FOREWORD.unit} · Al Ghurair</span><span>${draft}</span></p>`,
      // 2 contents
      `<p class="hl-fb-kick">In this report</p><h3 class="hl-fb-h">Contents</h3>
        <ol class="hl-fb-toc">
          <li><span>01</span>Emerging tech trends in FM<em>3</em></li><li><span>02</span>How ready is it?<em>5</em></li>
          <li><span>03</span>Top 4 use cases<em>6</em></li><li><span>04</span>A view from Faisal<em>8</em></li>
          <li><span>05</span>A view from MSL<em>9</em></li><li><span>06</span>Notes from the Hub team<em>10</em></li></ol>
        <p class="hl-fb-pending">Demo content · the report is being written</p>`,
      // 3 trends opener: picture + at a glance
      `<figure class="hl-fb-bleed"><img src="assets/landing/usecases/uc-14.jpg" alt=""><figcaption>Sample photo</figcaption></figure>
        <p class="hl-fb-kick">01 · Trends</p><h3 class="hl-fb-h">Proven tech today. Bold bets tomorrow.</h3>
        <ul class="hl-fb-glance"><li><strong>${st.domains}</strong>domains scanned</li><li><strong>${st.cases}</strong>use cases</li><li><strong>${TRENDS.filter(t => !t[2]).length}/${TRENDS.length}</strong>trends ready to scale</li></ul>`,
      // 4 trends list
      `<p class="hl-fb-kick">01 · Trends</p><h3 class="hl-fb-h"><mark>Six trends</mark> to know</h3>
        ${(() => { const list = [...TRENDS.filter(t => !t[2]), ...TRENDS.filter(t => t[2])], now = list.filter(t => !t[2]).length;
          return `<div class="hl-fb-tsum"><div class="hl-fb-tsum-bar">${list.map(t => `<i class="${t[2] ? 'is-pilot' : 'is-now'}"></i>`).join('')}</div>
            <p><span class="is-now"><b>${now}</b> ready to scale now</span><span class="is-pilot"><b>${list.length - now}</b> to pilot first</span></p></div>
          <ol class="hl-fb-trows">${list.map(([d, h, pilot], k) => `<li class="${pilot ? 'is-pilot' : 'is-now'}">
            <span class="hl-fb-tn">${String(k + 1).padStart(2, '0')}</span>
            <span class="hl-fb-ti">${ic(TREND_ICON[d] || 'sparkles')}</span>
            <span class="hl-fb-tt"><b>${d}</b><span>${h}</span></span>
            <span class="hl-fb-ts">${pilot ? 'Pilot first' : 'Scale now'}</span>
          </li>`).join('')}</ol>`; })()}`,
      // 5 maturity + team pull quote
      `<p class="hl-fb-kick">02 · Readiness</p><h3 class="hl-fb-h"><mark>How ready</mark> is it?</h3>
        <ul class="hl-fb-stats">${MATURITY.map(([m, , t]) => `<li class="is-${m.toLowerCase()}"><strong>${st.by(m)}</strong><b>${m}</b><span>${t}</span></li>`).join('')}</ul>
        <aside class="hl-fb-pull"><img src="assets/landing/people/${PULL.photo}.jpg" alt=""><p>“${PULL.note}”<b>${PULL.name} ${draft}</b></p></aside>`,
      // 6, 7 the top 4 use cases: two to a page, each with its picture, rank, what it is and what it delivered
      ...[top.slice(0, 2), top.slice(2, 4)].map((pair, k) => `
        <p class="hl-fb-kick">03 · Top 4 use cases</p><h3 class="hl-fb-h">${k ? 'The <mark>top four</mark>, continued' : 'The <mark>top four</mark> for Facilities'}</h3>
        <div class="hl-fb-top4">${pair.map((u, n) => `<article>
          <figure><img src="assets/landing/usecases/${photo(u)}.jpg" alt=""><span>${k * 2 + n + 1}</span></figure>
          <p class="hl-fb-uc-meta">#${u.prioritisation.rank} overall · ${esc(u.prioritisation.category)} · ${esc(u.maturity)}</p>
          <h4>${esc(u.title)}</h4>
          <p class="hl-fb-uc-desc">${firstLine(u.description)}</p>
          ${u.value ? `<p class="hl-fb-uc-result">${esc(String(u.value).split(';')[0].trim())}</p>` : ''}
        </article>`).join('')}</div>`),
      // 8, 9 views
      voice({ n: 4, name: 'Faisal', role: 'Chief Digital, Technology & Global Services Officer', unit: 'Group Digital & Technology',
        quote: 'The question is no longer whether to use this technology, but where it pays back first.',
        qa: [['Where should Facilities start?', 'With what is already proven: predictive maintenance, smart building controls and a single view of every site. These pay back within a year.'],
             ['What will change in the next three years?', 'AI copilots will sit beside every technician and planner, and our buildings will report their own energy and condition in real time.']] }),
      voice({ n: 5, name: 'MSL', role: 'Placeholder', unit: '',
        quote: 'Start with the problems our site teams feel every day. The technology should follow.',
        qa: [['What makes a pilot succeed?', 'A clear owner on site, a measure agreed before we start, and a decision date. Without those, pilots drift.'],
             ['What should we watch?', 'Robots and drones for inspection, and carbon tracking that customers can see for themselves.']] }),
      // 10 notes from the team
      `<p class="hl-fb-kick">06 · Notes from the Hub team</p><h3 class="hl-fb-h">What <mark>stood out</mark> to us</h3>
        <ul class="hl-fb-notes">${TEAM_NOTES.map(n => `<li><img src="assets/landing/people/${n.photo}.jpg" alt=""><p>${n.note}<b>${n.name}</b></p></li>`).join('')}</ul>
        <p class="hl-fb-pending">Demo content · sample photos</p>`,
      // 11 back
      `<div class="hl-fb-end"><p class="hl-fb-kick">What’s next</p><h3 class="hl-fb-h">See every use case on the <mark>Tech Radar</mark></h3>
        <p class="hl-fb-p">The next Foresight Reports cover Healthcare, Foods and Automotive.</p>
        <p class="hl-fb-p">Have an idea or a question about this report? Talk to the Hub.</p>
        <div class="hl-fb-ctas"><button type="button" class="hl-fb-cta is-main" data-fb="radar">Open the Tech Radar <span aria-hidden="true">→</span></button><button type="button" class="hl-fb-cta" data-fb="contact">Contact the Hub</button><a class="hl-fb-cta" href="assets/reports/foresight-facility-management-edition-01.pdf" download>Download PDF</a></div></div>`,
    ];
  };

  /* ---------- Our team (Discover). PROTOTYPE: names from the team; roles and photos to be confirmed. ---------- */
  /* Team: the lead first, as a feature; the rest as matching compact cards. PROTOTYPE: Saad's title is confirmed;
     the intro and the other roles are placeholders (marked) until the team supplies them. */
  /* Team photo placeholder: a branded astronaut (assets/landing/astronauts, transparent PNGs) in front of a dark
     planet whose rim glows in the same colour, until real photos arrive. */
  // Each card's colour comes from a class (.hl-c-blue and so on in hub-landing.css): the page's CSP blocks inline style attributes.
  const PERSON_PH = astro => `<span class="hl-tm-planet"></span><img class="hl-tm-astro-img" src="assets/landing/astronauts/branded-astronaut-${astro}.png" alt="" loading="lazy">`;
  const TEAM = [
    // Team from the content review (1 Dec 2026). Photos are placeholders until each person sends theirs.
    // Names and titles as in Teams (1 Dec 2026), most senior first.
    { name: 'Faisal Khaliq', astro: 'blue', initials: 'FK', role: 'Chief Digital, Technology & Global Services Officer' },
    // Rehan Zubair hidden for now (1 Dec 2026): { name: 'Rehan Zubair', initials: 'RZ', role: 'EVP - IT' },
    { name: 'Khawaja Saad Farooq', astro: 'orange', initials: 'SF', role: 'Head of Incubation Hub' },
    { name: 'Ayesha Shamim', astro: 'teal', initials: 'AS', role: 'Incubation Hub Lead' },
    { name: 'Syeda Saad', astro: 'yellow', initials: 'SS', role: 'Business Analyst' },
    { name: 'Matar Almazrooei', astro: 'pink', initials: 'MA', role: 'Power BI Developer' },
    { name: 'Priyamvada Khanolkar', astro: 'purple', initials: 'PK', role: 'Experienced Design Specialist' },
  ];
  // "Have an idea?" closes Discover, after the team: a card for Al Ghurair teams, a line for everyone else
  const ideaCta = () => view === 'teams' ? `
          <div class="hl-card hl-idea">
            <div><p class="hl-h3">Have an idea?</p><p class="hl-body">Tell us the problem. We’ll take it from Discovery.</p></div>
            <button type="button" class="lp-primary hl-btn" data-act="idea">Share your idea ${ic('chevron-down')}</button>
          </div>`
        : `<p class="hl-body hl-more">Want to work with the Hub? <a href="#contact" class="hl-link" data-to="contact">Contact us ${ic('arrow-right')}</a></p>`;
  const team = () => `
    <span class="hl-team-earth" aria-hidden="true"></span>
    <div class="hl-wrap">
      <div class="hl-head">
        <h2 id="hl-team-title" class="hl-h2">Our team</h2>
        <p class="hl-sub">The people behind the Hub. Talk to any of us about an idea.</p>
      </div>
      <ul class="hl-team2">
        ${TEAM.map(m => `<li class="hl-tm${m.lead ? ' is-lead' : ''}${m.astro ? ` hl-c-${m.astro}` : ''}">
          <span class="hl-tm-photo" aria-hidden="true">${m.photo ? `<img src="assets/landing/people/${m.photo}.jpg" alt="" loading="lazy"><small>Sample photo</small>` : `<span class="hl-tm-ph">${PERSON_PH(m.astro)}</span><small>Photo to come</small>`}</span>
          <div class="hl-tm-body">
            <strong>${m.name}</strong>
            <span class="hl-tm-role">${m.role || 'Placeholder'}</span>
          </div>
        </li>`).join('')}
      </ul>
      ${'' /* "Have an idea?" card hidden for now (1 Dec 2026): <div class="hl-team-cta" data-slot="idea-cta">${ideaCta()}</div> */}
    </div>`;

  const about = () => {
    const compact = view === 'teams';
    return `
      <div class="hl-svc-space" aria-hidden="true"><i class="hl-svc-orbit"></i><i class="hl-svc-orbit is-2"></i><i class="hl-svc-galaxy"></i><span class="hl-svc-saturn"><i class="hl-sat-ring is-back"></i><span class="hl-sat-globe"></span><i class="hl-sat-ring is-front"></i></span><span class="hl-svc-moon"></span><i class="hl-svc-comet"></i><i class="hl-svc-stars"></i></div>
      <div class="hl-wrap">
        <div class="hl-head">
          <h2 id="hl-about-title" class="hl-h2">Our services</h2>
          <p class="hl-sub">A structured, four-stage process takes every problem or opportunity from idea to a high value prototype, ready for implementation.</p>
        </div>
        ${compact ? `<ol class="hl-stages hl-svc-tabs" role="tablist" aria-label="Our four stages">${STAGES.map((st, k) => `<li><button type="button" role="tab" id="hl-svc-t-${k}" aria-controls="hl-svc-panel" data-svc-stage="${k}" aria-selected="${k === svcStage}" aria-pressed="${k === svcStage}">
            <span class="hl-stage-bar" data-arrow="${k === 0 ? 'first' : k === STAGES.length - 1 ? 'last' : 'mid'}"><span class="hl-mono hl-dim">${st.n}</span><strong>${st.name}</strong></span></button></li>`).join('')}</ol>
        <div class="hl-svc-panel" id="hl-svc-panel" role="tabpanel" aria-live="polite">${svcPanel(svcStage)}</div>` : `
        <ol class="hl-stages">
          ${STAGES.map((s, i) => `<li>
            <div class="hl-stage-bar" data-arrow="${i === 0 ? 'first' : i === STAGES.length - 1 ? 'last' : 'mid'}"><span class="hl-mono hl-dim">${s.n}</span><strong>${s.name}</strong></div>
            <p class="hl-stage-obj">${s.objective}</p>
            ${compact ? '' : `<p class="hl-body">${s.description}</p>
              <ul class="hl-caps">${s.capabilities.map(c => `<li>${c}</li>`).join('')}</ul>
              <p class="hl-outcome"><span class="hl-mono hl-dim">Outcome</span> ${s.outcome}</p>`}
          </li>`).join('')}
        </ol>`}
      </div>`;
  };
  const SVC_ICONS = ['telescope', 'badge-check', 'flask-conical', 'package-check'];
  const CAP_ICONS = { 'Foresight & trend scanning': 'telescope', 'Market research': 'search', 'Problem & opportunity framing': 'crosshair', 'Idea design': 'lightbulb',
    'Idea validation & feasibility': 'scale', 'Concept & service design': 'pen-tool', 'Rapid prototyping': 'flask-conical', 'Implementation assessment': 'clipboard-check', 'Business requirements': 'file-check' };
  const svcPanel = k => { const st = STAGES[k];
    return `<h3 class="hl-svc-title">${st.objective}</h3>
      <div class="hl-svc-list" role="table" aria-label="${st.name} services">
        <div class="hl-svc-lh" role="row"><span role="columnheader">Service</span><span role="columnheader">Use it when</span><span role="columnheader">You get</span></div>
        ${CAPABILITIES.filter(c => c[1] === st.name).map(c => `
        <div class="hl-svc-lr" role="row">
          <div role="cell"><h4>${c[0]}</h4></div>
          <p role="cell" class="hl-svc-lwhen">${c[2]}</p>
          <ul role="cell" class="hl-svc-lget">${c[3].map(d => `<li>${d}</li>`).join('')}</ul>
        </div>`).join('')}
      </div>
      <div class="hl-svc-nav">
        <button type="button" class="hl-btn lp-ghost" data-svc-step="-1"${k === 0 ? ' disabled' : ''}>${ic('chevron-left')} Back${k ? `<span>: ${STAGES[k - 1].name}</span>` : ''}</button>
        ${k < STAGES.length - 1 ? `<button type="button" class="hl-btn lp-primary" data-svc-step="1">Next: ${STAGES[k + 1].name} ${ic('chevron-right')}</button>` : '<span></span>'}
      </div>`; };

  /* Capabilities in detail: an accordion, grouped by stage. One item is open at a time; each opens in place. */
  const capDetail = i => {
    const [, , when, deliverables, approach] = CAPABILITIES[i];
    return `<dl class="hl-cap-grid">
        <div><dt>When to engage</dt><dd>${when}</dd></div>
        <div><dt>Deliverables</dt><dd><ul>${deliverables.map(d => `<li>${d}</li>`).join('')}</ul></dd></div>
        <div><dt>Approach</dt><dd>${approach}</dd></div>
      </dl>`;
  };
  const capExplorer = () => `
    <div class="hl-block">
      <div class="hl-acc">
        ${STAGES.map(st => `<section class="hl-acc-group" aria-label="${st.name}">
          <p class="hl-acc-stage"><span class="hl-mono hl-dim">${st.n}</span> ${st.name}</p>
          <div class="hl-acc-items">
            ${CAPABILITIES.map((c, i) => [c, i]).filter(([c]) => c[1] === st.name).map(([c, i]) => `
            <div class="hl-acc-item${i === capIndex ? ' is-open' : ''}">
              <h4><button type="button" class="hl-acc-btn" id="hl-acc-b-${i}" aria-expanded="${i === capIndex}" aria-controls="hl-acc-p-${i}" data-acc="${i}">
                <span>${c[0]}</span><span class="hl-acc-icon" aria-hidden="true">${ic('plus')}</span></button></h4>
              <div class="hl-acc-panel" id="hl-acc-p-${i}" role="region" aria-labelledby="hl-acc-b-${i}"><div class="hl-acc-inner">${capDetail(i)}</div></div>
            </div>`).join('')}
          </div>
        </section>`).join('')}
      </div>
    </div>`;

  // Required fields carry a pink asterisk; screen readers already hear "required" from aria-required on the control.
  const REQ = '<span class="hl-req" aria-hidden="true">*</span>';
  const field = (label, id, control, { optional, error, aside } = {}) => `
    <div class="hl-field" data-field="${id}">
      <div class="hl-field-head"><label for="hl-${id}">${label}${control.includes('data-required') ? REQ : ''}${optional ? ' <span class="hl-dim">optional</span>' : ''}</label>${aside ? `<span class="hl-dim">${aside}</span>` : ''}</div>
      ${control}
      ${error ? `<p class="hl-error" id="hl-${id}-error" hidden>${error}</p>` : ''}
    </div>`;
  // One of the four idea questions: a numbered step on a rail (it turns into a tick once answered), and one box holding the label and the answer.
  const question = (n, label, hint, id, error) => `
    <div class="hl-field hl-q" data-field="${id}">
      <span class="hl-q-n" aria-hidden="true"><b>${n}</b>${ic('check')}</span>
      <div class="hl-q-box">
        <label for="hl-${id}" class="hl-q-label">${label}${REQ}</label>
        <textarea id="hl-${id}" name="${id}" rows="2" data-required aria-required="true" placeholder="${hint}"></textarea>
      </div>
      <p class="hl-error" id="hl-${id}-error" hidden>${error}</p>
    </div>`;
  const input = (id, attrs = '') => `<input id="hl-${id}" name="${id}" ${attrs}>`;
  const textarea = (id, attrs = '') => `<textarea id="hl-${id}" name="${id}" ${attrs}></textarea>`;
  const select = (id, options, attrs = '') => `<span class="hl-select"><select id="hl-${id}" name="${id}" ${attrs}>${options}</select>${ic('chevron-down')}</span>`;
  const opts = list => list.map(o => Array.isArray(o) ? `<option value="${o[0]}"${o[2] ? ' selected' : ''}${o[3] ? ' disabled' : ''}>${o[1]}</option>` : `<option>${o}</option>`).join('');

  const publicFields = () => {
    const idea = intent === 'idea';
    return `
      <div class="hl-grid2">
        ${field('I am a', 'iam', select('iam', opts([['', 'Choose one', true, true], 'Technology vendor', 'Startup', 'Partner', 'Researcher', 'Investor', 'Media']), 'data-required aria-required="true"'), { error: 'Choose who you are.' })}
        ${field('Area of interest', 'area', select('area', opts([['question', 'Ask a question', !idea], ['idea', 'Propose a solution or idea', idea], ['partnership', 'Partnership'], ['media', 'Media enquiry']]), 'data-intent'))}
      </div>
      ${field('Al Ghurair business it relates to', 'biz', select('biz', opts([['group', 'Not sure / Group-wide', true], 'Foods', 'Properties', 'Construction', 'Resources', 'Energy'])), { optional: true })}
      <div class="hl-grid2">
        ${field('Full name', 'name', input('name', 'autocomplete="name" data-required aria-required="true"'), { error: 'Enter your full name.' })}
        ${field('Work email', 'email', input('email', 'type="email" autocomplete="email" data-required aria-required="true"'), { error: 'Enter a work email, like name@company.com.' })}
        ${field('Company or institution', 'company', input('company', 'autocomplete="organization"'))}
        ${field('Mobile', 'mobile', `<span class="hl-phone"><span dir="ltr">+971</span>${input('mobile', 'type="tel" dir="ltr" placeholder="50 123 4567" autocomplete="tel-national"')}</span>`, { optional: true })}
      </div>
      ${field(idea ? 'Describe your solution or idea' : 'Message', 'msg',
        textarea('msg', `rows="3" maxlength="500" data-required aria-required="true" placeholder="${idea ? 'What does it do, and which problem does it solve?' : 'Tell us what you would like to discuss.'}"`),
        { error: idea ? 'Describe your idea in a few lines.' : 'Write a short message.', aside: '<span aria-live="polite" data-counter>0 / 500</span>' })}
      <div class="hl-field" data-field="consent">
        <label class="hl-check"><input type="checkbox" id="hl-consent" name="consent" value="yes" data-required aria-required="true"><span class="hl-box">${ic('check')}</span><span>I agree that Al Ghurair may use my details to respond to this enquiry.${REQ}</span></label>
        <p class="hl-error" id="hl-consent-error" hidden>Tick the box so we can reply to you.</p>
      </div>`;
  };

  const teamsFields = () => {
    const idea = intent === 'idea';
    return `
      ${segmented('What would you like to do?', intent, [['idea', 'Share an idea'], ['question', 'Ask a question']], 'intent')}
      ${!idea ? `
        ${field('Topic', 'topic', select('topic', opts([['process', 'How the Hub process works', true], 'A technology domain', 'An existing use case', 'Something else'])))}
        ${field('Your question', 'question', textarea('question', 'rows="4" data-required aria-required="true"'), { error: 'Write your question.' })}`
      : `
        <div class="hl-q-group">
          <p class="hl-q-legend">Start with the problem <span>A sentence or two for each is enough. Write it as you would explain it to a colleague.</span></p>
          ${question(1, 'What’s the problem?', 'e.g. We re-key the same claim data into three systems, which adds two days to every approval.', 'problem', 'Describe the problem you see.')}
          ${question(2, 'Who has this problem?', 'e.g. Claims processors in four business units, about 40,000 claims a month.', 'customer', 'Say who has this problem.')}
          ${question(3, 'What’s your idea?', 'e.g. A tool that reads the form once and fills in all three systems.', 'idea', 'Describe your idea.')}
          ${question(4, 'What would change if it works?', 'e.g. Approvals take 4 hours instead of 2 days.', 'value', 'Say what would change if it works.')}
        </div>
        <div class="hl-grid2 hl-q-top">
          ${field('Give it a short name', 'title', input('title', 'data-required aria-required="true" placeholder="e.g. Predict lift faults"'), { error: 'Give your idea a short name.' })}
          ${field('Area it affects', 'affects', select('affects', opts([['', 'Choose an area', true, true], 'Operations', 'Customer experience', 'Finance', 'People', 'Sustainability', 'Not sure yet'])), { optional: true })}
        </div>
        <fieldset class="hl-benefits"><legend>Type of value <span class="hl-dim">optional · choose any that apply</span></legend>
          <div class="hl-tiles">${BENEFITS.map(([code, b, icon, short]) => `<label class="hl-tile-opt" title="${b}"><input type="checkbox" name="benefit" value="${code} - ${b}" aria-label="${b}"><span class="hl-tile-box"><span class="hl-tile-tick">${ic('check')}</span>${ic(icon)}<span class="hl-tile-label">${short}</span></span></label>`).join('')}</div>
        </fieldset>
        ${field('Attachment', 'file', `<label class="hl-file" for="hl-file">${ic('paperclip')} <span data-file-label>Add a file <span class="hl-dim">· up to 10 MB</span></span><input id="hl-file" name="file" type="file"></label>`, { optional: true })}`}`;
  };


  /* How ideas are evaluated (from the Innovation Studio triage): seven perspectives react to each idea, five factors are
     scored and multiplied, and the score suggests Build, Pilot or Stop. The Hub team makes the final call.
     PROTOTYPE: the score bands (42 and 20) come from the Studio draft and still need to be confirmed. */
  const PERSPECTIVES = [
    ['briefcase-business', 'CEO', 'Would I sponsor this?'],
    ['coins', 'IT Business Partner', 'Economics, return and hidden costs'],
    ['users-round', 'Customer', 'Would people really use it?'],
    ['cpu', 'Technology', 'Can we build it on what we have?'],
    ['scale', 'Risk', 'Compliance and operational risk'],
    ['swords', 'Challenger', 'Tries to kill the idea'],
    ['rocket', 'Venture', 'Finds ways to scale it'],
  ];
  // Two scores, as in the op model rubric: each parameter is scored 1 to 4.
  const VALUE_DRIVERS = ['Revenue & new value streams', 'Cost & operational efficiency', 'Resilience & strategic agility', 'Workforce capability & culture', 'Digital, data & AI'];
  const FEASIBILITY = ['Strategic alignment', 'Adoption viability', 'Technical complexity', 'Technology maturity', 'Data readiness'];
  const TRIAGE = ['Opportunities evaluated', 'Opportunity register', 'Intake', 'Prototype', 'Scaling'];
  const OUTCOMES = [  // wording from the reviewed content document (9 Dec 2026)
    ['discovery', 'search', 'Discovery session', 'Moves to a discovery session with a sponsor for problem or opportunity framing.'],
    ['bau', 'wrench', 'Process Reengineering / Factory / IT', 'Moves to business-as-usual development or delivery, because the problem and solution are known and development is straightforward.'],
    ['ideation', 'lightbulb', 'Ideation', 'Moves to ideation because, while the problem or opportunity is clear, the solution is unknown and needs proper ideation on options.'],
    ['prototype', 'flask-conical', 'Prototype', 'Moves to the prototyping stage, where the problem and solution are clear but not straightforward, and so need testing.'],
  ];
  const evalBody = () => `
    <p class="hl-evd-intro">Every idea follows the same path and is scored the same way, so you know where it stands and what happens next.</p>
    <section class="hl-evd-sec" aria-labelledby="hl-evd-s1">
      <h3 class="hl-evd-h" id="hl-evd-s1"><span class="hl-evd-n">1</span>How an idea moves</h3>
      <ol class="hl-evd-funnel">${TRIAGE.map((t, k) => `<li class="${t === 'Intake' ? 'is-here' : ''}"><span class="hl-evd-seg" aria-hidden="true">${ic(['search', 'list-checks', 'filter', 'flask-conical', 'rocket'][k])}</span><span class="hl-evd-label">${t}</span>${t === 'Intake' ? '<small>Your idea starts here</small>' : ''}</li>`).join('')}</ol>
      <p class="hl-evd-note">${ic('filter')}<span><b>Intake gate.</b> Ideas from across the business, plus top-down exploration, build a long list. Each one is scored before it moves on.</span></p>
    </section>
    <section class="hl-evd-sec" aria-labelledby="hl-evd-s2">
      <h3 class="hl-evd-h" id="hl-evd-s2"><span class="hl-evd-n">2</span>How it’s scored</h3>
      <div class="hl-evd-scores">
        <div class="hl-evd-card"><p class="hl-evd-card-h">${ic('trending-up')}<span><b>Business value</b><small>5 value drivers · each scored 1 to 4</small></span></p>
          <ul>${VALUE_DRIVERS.map(v => `<li>${v}</li>`).join('')}</ul></div>
        <span class="hl-evd-x" aria-hidden="true">×</span>
        <div class="hl-evd-card"><p class="hl-evd-card-h">${ic('wrench')}<span><b>Feasibility</b><small>5 parameters · each scored 1 to 4</small></span></p>
          <ul>${FEASIBILITY.map(v => `<li>${v}</li>`).join('')}</ul></div>
      </div>
      <p class="hl-evd-note">${ic('sparkles')}<span>Ideas that score high on both move fastest.</span></p>
    </section>
    <section class="hl-evd-sec" aria-labelledby="hl-evd-s3">
      <h3 class="hl-evd-h" id="hl-evd-s3"><span class="hl-evd-n">3</span>What can happen next</h3>
      <ul class="hl-evd-outcomes">${OUTCOMES.map(([cls, icon, name, text]) => `
        <li class="is-${cls}"><span class="hl-evd-o-icon" aria-hidden="true">${ic(icon)}</span><span><strong>${name}</strong><span>${text}</span></span></li>`).join('')}
      </ul>
    </section>
    <details class="hl-eval-more"><summary>Seven perspectives we use to review each idea</summary>
      <ul class="hl-evd-people">${PERSPECTIVES.map(([icon, name, role]) => `
        <li><span class="hl-eval-icon" aria-hidden="true">${ic(icon)}</span><span><strong>${name}</strong><span>${role}</span></span></li>`).join('')}
      </ul></details>
    <p class="hl-eval-note"><span class="hl-wn-draft">To confirm</span> The scores suggest an outcome; the Hub team makes the final decision and tells you in Teams.</p>`;
  const evaluate = () => `
    <div class="hl-wrap hl-eval hl-evd-inline" aria-labelledby="hl-eval-title">
      <div class="hl-eval-head">
        <p class="hl-mono hl-kicker">How we evaluate ideas</p>
        <h3 id="hl-eval-title" class="hl-h3">What happens to your idea</h3>
      </div>
      ${evalBody()}
    </div>`;
  // The same content as a pop-up, opened from the line under "Submit idea"
  // "What happens to your idea" pop-up: three tabs. The path (stages you can select), Try scoring (rate an idea 1 to 4 and
  // see it on a value × feasibility grid), Outcomes. PROTOTYPE: the outcome suggested by the grid is an illustration; the
  // cut-off (2.5) and the quadrant-to-outcome mapping follow the prioritisation sheet loosely and need confirming.
  // Sources: op model triage (opportunities evaluated → register → intake → prototype → scaling) and Humza's notes, 4 Dec 2026.
  const STAGES_INFO = [  // wording from the reviewed content document (11 Dec 2026)
    ['search', 'Opportunities evaluated', 'Opportunities across the business are evaluated.'],
    ['filter', 'Intake', 'The intake gate: top-down idea generation & exploration build a long list of ideas. Each idea is scored on business value & feasibility.'],
    ['list-checks', 'Opportunity register', 'Evaluated opportunities are recorded in the opportunity register.'],
    ['pencil-ruler', 'Prototype', 'The Hub<br>builds a prototype<br>fast.'],
    ['package-check', 'Handover', 'The prototype is then developed into an MVP based on a prioritised set of epics & features.'],
  ];
  const stageCard = k => `<span class="hl-evd-detail-ic" aria-hidden="true">${ic(STAGES_INFO[k][0])}</span><span><small>Stage ${k + 1} of 5</small><strong>${STAGES_INFO[k][1]}</strong><p>${STAGES_INFO[k][2]}</p></span>
    <span class="hl-evd-stepnav"><button type="button" data-evd-step="-1"${k === 0 ? ' disabled' : ''}>${ic('chevron-left')} ${k ? STAGES_INFO[k - 1][1] : 'Previous'}</button>
      <button type="button" data-evd-step="1"${k === 4 ? ' disabled' : ''}>${k < 4 ? STAGES_INFO[k + 1][1] : 'Next'} ${ic('chevron-right')}</button></span>`;
  // Scoring, from the AGFS prioritisation sheet (v0.2): four value drivers per set, five feasibility parameters, each 1–4,
  // equal-weight averages, cut-offs 2.5 (value) and 2.5 (feasibility, changed from 2.6 in the 11 Dec review), four categories. Hints are the rubric's "what it evaluates".
  const VALUE_SETS = {
    internal: [['Cost & efficiency', 'Operational efficiency and cost reduction for AGFS teams or clients'], ['Resilience & agility', 'Less operational, safety, compliance and penalty risk; faster, better-informed decisions'],
      ['Workforce', 'Experience, skills, safety and engagement of AGFS staff, especially the frontline'], ['Digital, data & AI', 'Moves AGFS up the digital maturity scale; reusable data, platforms or AI']],
    service: [['Revenue', 'Grow revenue from clients, win new contracts or create new sellable services'], ['Client value & experience', 'The measurable outcome the client receives: cost, uptime, SLAs, experience, ESG data'],
      ['Resilience & agility', 'Less SLA-penalty, safety, compliance and continuity risk on client contracts'], ['Digital, data & AI', 'Moves AGFS up the digital maturity scale; reusable data, platforms or AI']],
  };
  const FEAS_PARAMS = [['Strategic alignment', 'How directly it supports AGFS and Al Ghurair strategic priorities'], ['Adoption viability', 'The change, process and governance needed for users to adopt it'],
    ['Technical complexity', 'Infrastructure, development and integration needed (4 means low complexity)'], ['Technology maturity', 'How mature the technology is for successful adoption'],
    ['Data readiness', 'Whether the data is available, accessible and of good quality']];
  const CATEGORIES = {
    'Quick win': 'Fund and start now in the next 0–6 months; assign an owner and a measurable KPI.',
    'Long-term invest': 'High value but needs foundations (data, platform, adoption or capex); put on the 12–24 month roadmap.',
    'Consider for pilot': 'Easy to do but value unproven or narrow; run a small, time-boxed pilot on one site or team.',
    'Deprioritise': 'Low value and hard to build today; park and revisit at the next annual review.',
  };
  const CUT_V = 2.5, CUT_F = 2.5;
  const LEVELS = ['Low', 'Moderate', 'High', 'Very high'];
  // Examples are real internal use cases from the prioritisation sheet (data.js): the top-ranked one in each category,
  // with its actual scores. [category, value scores, feasibility scores, title, rank]
  const EXAMPLES = ['Quick win', 'Long-term invest', 'Consider for pilot', 'Deprioritise'].map(cat => {
    const u = (window.RADAR_DATA?.useCases || []).filter(x => x.collection === 'internal' && x.prioritisation?.category === cat && x.prioritisation.scores)
      .sort((a, b) => a.prioritisation.rank - b.prioritisation.rank)[0];
    const sc = u?.prioritisation.scores || {};
    return [cat, ['P02 Cost & efficiency', 'P03 Resilience & agility', 'P04 Workforce', 'P05 Digital, data & AI'].map(k => sc[k] || 2),
      ['Strategic alignment', 'Adoption viability', 'Technical complexity', 'Technology maturity', 'Data readiness'].map(k => sc[k] || 2), u?.title || '', u?.prioritisation.rank];
  });
  const scoreRow = (group, name, hint, i, v) => `<div class="hl-sc-row"><span class="hl-sc-name">${name}<button type="button" class="hl-sc-info" aria-label="${name}: ${hint}" data-tip="${hint}">${ic('info')}</button></span>
    <span class="hl-sc-bars" role="radiogroup" aria-label="${name}" data-row="${group}-${i}" data-val="${v}">${[1, 2, 3, 4].map(n =>
      `<button type="button" role="radio" aria-checked="${n === v}" aria-label="${n}, ${LEVELS[n - 1]}" data-score="${group}-${i}" data-v="${n}"${n <= v ? ' class="is-on"' : ''}></button>`).join('')}</span><b class="hl-sc-num">${v}</b></div>`;
  const valueGroup = (set, vals) => `<p class="hl-sc-h">${ic('trending-up')} Business value <span>avg <b data-sc-avg2="v">${(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)}</b></span></p>
    ${VALUE_SETS[set].map(([n, h], i) => scoreRow('v', n, h, i, vals[i])).join('')}`;
  // Shown like a Use case highlight story: a planet on the left joined by the connector to the content on the right,
  // one section at a time (the path, how it's scored, outcomes) with a 1 / 3 pager.
  const EVD_SECTIONS = [['path', 'The path'], ['score', 'How it’s scored'], ['out', 'Outcomes']];
  const meter = (g, i, v, name) => `<span class="hl-evd-meter" role="radiogroup" aria-label="${name}" data-mrow="${g}-${i}" data-val="${v}">${[1, 2, 3, 4].map(n =>
    `<button type="button" role="radio" aria-checked="${n === v}" aria-label="${n} of 4" data-m="${g}-${i}" data-v="${n}"${n <= v ? ' class="is-on"' : ''}></button>`).join('')}<b>${v}</b></span>`;
  const avgOf = a => a.reduce((x, y) => x + y, 0) / a.length;
  const fmt = n => (Math.round(n * 100) / 100).toString();
  const evalDialog = () => `
    <div class="hl-evd-space" aria-hidden="true"><i class="hl-sp-stars"></i><i class="hl-sp-stars is-2"></i><i class="hl-sp-nebula"></i><i class="hl-sp-nebula is-2"></i><span class="hl-sp-planet"></span><i class="hl-sp-moon"></i><i class="hl-sp-comet"></i></div>
    <button type="button" class="hl-sv-close" data-evd-close aria-label="Close">${ic('x')}</button>
    <aside class="hl-sv-side" aria-hidden="true">
      <span class="hl-sv-ring"><span class="hl-pl is-veins hl-evd-planet"></span><i></i><i></i><i></i><span class="hl-sv-node"></span></span>
      <span class="hl-sv-side-title">What happens to your idea</span>
      <span class="hl-sv-side-tag">How we evaluate ideas</span>
    </aside>
    <span class="hl-sv-link" aria-hidden="true"><span class="hl-fork"></span></span>
    <div class="hl-sv-main">
      <div class="hl-sv-scroll">
        <h2 id="hl-evd-title">What happens to your idea</h2>
        <div class="hl-evd-subrow"><p class="hl-sv-sub">Every idea is scored on business value & feasibility. Follow its path, see how it’s scored & where it could go next.</p></div>
    <div class="hl-evd-panels">
      <section class="hl-evd-panel" id="hl-evd-p-path" aria-labelledby="hl-evd-h-path"><h3 class="hl-sv-h" id="hl-evd-h-path"><span>The path</span></h3>
        <div class="hl-evd-pathbar"><p class="hl-evd-hint">Select a stage, or play the whole journey.</p>
          <button type="button" class="hl-evd-play" data-evd-play aria-pressed="false">${ic('play')}<span>Play journey</span></button></div>
        <div class="hl-evd-flow">
          <button type="button" class="hl-evd-src" data-evd-stage="0" aria-pressed="false"><span class="hl-evd-src-ic" aria-hidden="true">${ic(STAGES_INFO[0][0])}</span><span><strong>${STAGES_INFO[0][1]}</strong><span>${STAGES_INFO[0][2]}</span></span></button>
          <button type="button" class="hl-evd-gatecard" data-evd-stage="1" aria-pressed="true">
            <svg class="hl-gf" viewBox="0 0 300 230" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><defs><linearGradient id="hl-gf-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#de0090" stop-opacity=".30"/><stop offset=".8" stop-color="#de0090" stop-opacity=".12"/><stop offset="1" stop-color="#ff5cc0" stop-opacity=".5"/></linearGradient><linearGradient id="hl-gf-shine" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path class="hl-gf-body" d="M20 12 C20 140 136 140 142 168 L158 168 C164 140 280 140 280 12 Z"/><path class="hl-gf-shine" d="M32 24 C34 118 110 136 138 158"/><rect class="hl-gf-spout" x="140" y="166" width="20" height="30" rx="4"/><ellipse class="hl-gf-rim" cx="150" cy="12" rx="130" ry="8"/><circle r="2.8" class="hl-gf-p"><animateMotion dur="6.5s" begin="0.0s" repeatCount="indefinite" path="M40 -8 C40 0 95 60 112 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="0.0s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="0.41s" repeatCount="indefinite" path="M260 -15 C260 0 205 60 188 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="0.41s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="0.81s" repeatCount="indefinite" path="M90 -11 C90 0 120 60 129 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="0.81s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.8" class="hl-gf-p"><animateMotion dur="6.5s" begin="1.22s" repeatCount="indefinite" path="M210 -18 C210 0 180 60 171 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="1.22s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="1.62s" repeatCount="indefinite" path="M60 -14 C60 0 105 60 118 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="1.62s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="2.03s" repeatCount="indefinite" path="M240 -10 C240 0 195 60 182 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="2.03s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.8" class="hl-gf-p"><animateMotion dur="6.5s" begin="2.44s" repeatCount="indefinite" path="M130 -17 C130 0 140 60 143 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="2.44s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="2.84s" repeatCount="indefinite" path="M175 -13 C175 0 162 60 159 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="2.84s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="3.25s" repeatCount="indefinite" path="M110 -9 C110 0 130 60 136 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="3.25s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.8" class="hl-gf-p"><animateMotion dur="6.5s" begin="3.66s" repeatCount="indefinite" path="M195 -16 C195 0 172 60 166 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="3.66s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="4.06s" repeatCount="indefinite" path="M75 -12 C75 0 112 60 124 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="4.06s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="4.47s" repeatCount="indefinite" path="M225 -8 C225 0 188 60 176 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="4.47s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.8" class="hl-gf-p"><animateMotion dur="6.5s" begin="4.88s" repeatCount="indefinite" path="M150 -15 C150 0 150 60 150 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="4.88s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="5.28s" repeatCount="indefinite" path="M55 -11 C55 0 102 60 117 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="5.28s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.2" class="hl-gf-p"><animateMotion dur="6.5s" begin="5.69s" repeatCount="indefinite" path="M250 -18 C250 0 200 60 185 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="5.69s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><circle r="2.8" class="hl-gf-p"><animateMotion dur="6.5s" begin="6.09s" repeatCount="indefinite" path="M160 -14 C160 0 155 60 154 110 S150 150 150 198"/><animate attributeName="opacity" dur="6.5s" begin="6.09s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.85;1"/></circle><rect class="hl-gf-mouth" x="136" y="194" width="28" height="6" rx="3"/></svg>
            <span class="hl-evd-gate-t"><span class="hl-evd-gate-ic" aria-hidden="true">${ic(STAGES_INFO[1][0])}</span><span class="hl-evd-step-l">${STAGES_INFO[1][1]}</span><small>Your idea starts here</small></span><span class="hl-evd-step-d hl-evd-gate-d">${STAGES_INFO[1][2]}</span>
          </button>
          <div class="hl-evd-pmark" tabindex="0" aria-describedby="hl-evd-persp-pop"><span class="hl-evd-pmark-chip">${ic('users-round')} 7 perspectives</span><div class="hl-evd-persp-pop" id="hl-evd-persp-pop" role="tooltip"><p class="hl-evd-persp-h">Seven perspectives used at intake<span>To be merged with the intake questions</span></p><ul class="hl-evd-people">${PERSPECTIVES.map(([icon, name, role]) => `
            <li><span class="hl-eval-icon" aria-hidden="true">${ic(icon)}</span><span><strong>${name}</strong><span>${role}</span></span></li>`).join('')}
          </ul></div></div>
          <ol class="hl-evd-pipe">${STAGES_INFO.slice(2).map(([icon, name, text], j) => `<li><button type="button" data-evd-stage="${j + 2}" aria-pressed="false">
            <span class="hl-evd-node" aria-hidden="true">${ic(icon)}</span><span class="hl-evd-step-l">${name}</span><span class="hl-evd-step-d" data-full="${text}"><span>${text}</span></span></button></li>`).join('')}</ol>
        
        </div>
        <div class="hl-evd-detail" aria-live="polite">${stageCard(0)}</div>
      </section>
      <section class="hl-evd-panel" id="hl-evd-p-score" aria-labelledby="hl-evd-h-score" hidden><h3 class="hl-sv-h" id="hl-evd-h-score"><span>How it’s scored <button type="button" class="hl-sc-info hl-evd-h-info" data-evd-ex aria-label="Each line is scored 1 (low) to 4 (very high) and averaged. Example: ${EXAMPLES[0][3]}. Click the blocks to try your own." data-tip="Each line is scored 1 (low) to 4 (very high) and averaged. Example: ${EXAMPLES[0][3]}. Click the blocks to try your own.">${ic('info')}</button></span></h3>
        <div class="hl-evd-scores">
          <div class="hl-evd-stack">
          <span class="hl-evd-try is-left">${ic('mouse-pointer-click')} Click the bars</span>
          <div class="hl-evd-card"><p class="hl-evd-card-h">${ic('trending-up')}<span><b>Business value</b><small>4 value drivers · each scored 1 to 4</small></span></p>
            <ul>${VALUE_SETS.internal.map(([n, h], i) => `<li><span class="hl-evd-tipname" tabindex="0" data-tip="${h}">${n}</span>${meter('v', i, EXAMPLES[0][1][i], n)}</li>`).join('')}</ul>
            <p class="hl-evd-cut">Average <b data-avg="v">${fmt(avgOf(EXAMPLES[0][1]))}</b> · high from 2.5 <em data-tag="v"></em></p></div>
          <span class="hl-evd-x" aria-hidden="true">×</span>
          <div class="hl-evd-card"><p class="hl-evd-card-h">${ic('wrench')}<span><b>Feasibility</b><small>5 parameters · each scored 1 to 4</small></span></p>
            <ul>${FEAS_PARAMS.map(([n, h], i) => `<li><span class="hl-evd-tipname" tabindex="0" data-tip="${h}">${n}</span>${meter('f', i, EXAMPLES[0][2][i], n)}</li>`).join('')}</ul>
            <p class="hl-evd-cut">Average <b data-avg="f">${fmt(avgOf(EXAMPLES[0][2]))}</b> · high from 2.5 <em data-tag="f"></em></p></div>
          </div>
          <span class="hl-evd-x is-arrow" aria-hidden="true">${ic('arrow-right')}</span>
          <div class="hl-evd-lands"><p class="hl-evd-card-h">${ic('layout-grid')}<span><b>Where it lands</b><small>4 categories</small></span></p>
            <div class="hl-evd-quad">${[['Long-term invest', 'On the 12–24 month roadmap', '≥ 2.5', '< 2.5'], ['Quick win', 'Start in the next 0–6 months', '≥ 2.5', '≥ 2.5'], ['Deprioritise', 'Revisit at the annual review', '< 2.5', '< 2.5'], ['Consider for pilot', 'A small, time-boxed pilot', '< 2.5', '≥ 2.5']]
              .map(([c, next, v, f]) => `<div class="hl-evd-cat is-${c.split(' ')[0].toLowerCase()}" data-cat="${c}"><span class="hl-evd-here">Lands here</span><strong>${c}</strong><p>${next}</p><span class="hl-evd-rule"><em>Value ${v}</em><em>Feasibility ${f}</em></span></div>`).join('')}
              <span class="hl-evd-quad-ax is-y">Value ↑ <b>high from 2.5</b></span><span class="hl-evd-quad-ax is-x">Feasibility → <b>high from 2.5</b></span>
              <span class="hl-evd-axis is-y" aria-hidden="true"></span><span class="hl-evd-axis is-x" aria-hidden="true"></span>
              <span class="hl-evd-axl is-y">Business value</span><span class="hl-evd-axl is-x">Feasibility</span>
              <span class="hl-evd-tk is-y">4</span><span class="hl-evd-tk is-y is-mid">${CUT_V}</span><span class="hl-evd-tk is-y is-b">1</span>
              <span class="hl-evd-tk is-x is-l">1</span><span class="hl-evd-tk is-x is-mid">${CUT_F}</span><span class="hl-evd-tk is-x is-r">4</span>
              <span class="hl-evd-qdot" data-qdot aria-hidden="true"></span></div></div>
        </div>
      </section>
      <section class="hl-evd-panel" id="hl-evd-p-out" aria-labelledby="hl-evd-h-out" hidden><h3 class="hl-sv-h" id="hl-evd-h-out"><span>Outcomes</span></h3>
        <p class="hl-evd-hint">After triage, the Hub team decides one of these outcomes for each idea.</p>
        <div class="hl-oc-stage">
          <div class="hl-oc-orb" aria-hidden="true"><span class="hl-oc-planet"></span><i class="hl-oc-ring"></i><i class="hl-oc-ring is-2"></i><span class="hl-oc-orb-l">Triage</span></div>
          <ol class="hl-oc-row">${OUTCOMES.map(([cls, icon, name, text], k) =>
            `<li class="is-${cls}"><span class="hl-oc-ped" aria-hidden="true"><span class="hl-oc-gem">${ic(icon)}</span><i class="hl-oc-disc"></i></span><strong>${name}</strong><p>${text}</p></li>`).join('')}</ol>
        </div>
      </section>
    </div>
        <p class="hl-evd-footnote">${ic('info')}<span>The scores suggest an outcome. The Hub team makes the final decision and tells you in Teams.</span></p>
      </div>
      <div class="hl-sv-pager"><button type="button" data-evd-move="-1" aria-label="Previous section">${ic('chevron-left')}</button><span data-evd-pos>1 / 3 · The path</span><button type="button" data-evd-move="1" aria-label="Next section">${ic('chevron-right')}</button></div>
    </div>`;
  const contact = () => {
    const teams = view === 'teams';
    return `
      <div class="hl-wrap hl-contact">
        <div>
          <p class="hl-mono hl-kicker">${teams ? 'For Al Ghurair teams' : 'For partners, startups & media'}</p>
          <h2 id="hl-contact-title" class="hl-h2">${teams ? 'Bring us a question<br>or an idea.' : 'Have a question or an idea?'}</h2>
          ${teams ? '' : '<p class="hl-lede">Share your enquiry below and the Hub team will respond. Technology partners, startups and researchers welcome.</p>'}
          ${teams ? `<p class="hl-eval-line is-aside">${ic('scan-search')}<span>Every idea is scored on business value and feasibility.</span>
            <button type="button" class="hl-eval-link" data-act="eval-open" aria-haspopup="dialog">How we evaluate ideas ${ic('arrow-up-right')}</button></p>` : ''}
          ${teams ? `<div class="hl-contact-notes"><p class="hl-sawa">${ic('shield-check')}<span>Your SAWA profile fills in your name, business and team once you are signed in.</span></p></div>` : ''}
        </div>
        <div class="hl-card hl-form-card" data-slot="form">${form()}</div>
      </div>`; // "How we evaluate ideas" (evaluate()) is hidden for now; add ${teams ? evaluate() : ''} here to show it.
  };
  const form = () => `
    <form class="hl-form" novalidate>
      <p class="hl-alert" role="alert" hidden>Some required fields are empty. Fill in the fields marked below, then send again.</p>
      ${view === 'teams' ? teamsFields() : publicFields()}
      <div class="hl-submit-row"><button type="submit" class="lp-primary hl-btn">${intent === 'idea' ? 'Submit idea' : view === 'teams' ? 'Send question' : 'Send message'} ${ic('arrow-right')}</button>
        ${view === 'teams' && intent === 'idea' ? `<span class="hl-progress" data-progress aria-live="polite"></span>` : ''}</div>
    </form>`;
  const thanks = () => {
    const idea = view === 'teams' && intent === 'idea';
    return `<div class="hl-thanks" role="status" tabindex="-1">
      <span class="hl-thanks-icon">${ic('check')}</span>
      <p class="hl-h3">${idea ? 'Your idea is on the pad.' : 'Thank you. We’ve got it.'}</p>
      <p class="hl-body">${idea ? 'The Hub team will review it on business value and feasibility and let you know the outcome.'
        : 'Someone from the Hub will reply to your email.'}</p>
      <button type="button" class="lp-ghost hl-btn" data-act="again">Send another</button>
    </div>`;
  };

  const footer = () => `
    <footer class="hl-footer">
      <div class="hl-wrap">
        <div class="hl-footer-grid">
          <div class="hl-footer-brand">
            <p class="hl-footer-name"><span class="hl-tile"><img src="assets/mark-white.svg?v=2" alt="" width="22" height="22"></span>Tech Incubation Hub</p>
            <p class="hl-footer-tag">In pursuit of better.</p>
            <div class="hl-actions">
              <a href="#contact" class="lp-ghost hl-btn" data-to="contact">Contact the Hub</a>
            </div>
          </div>
          <div><p class="hl-small-title">Read</p><ul>
            <li><a href="${tabHref('foresight')}" data-tab="foresight">Foresight Reports</a></li>
            <li><a href="${tabHref('tech-radar')}" data-tab="tech-radar">Tech Radar</a></li>
            <li><a ${ext}>Newsroom ${ic('arrow-up-right')}</a></li></ul></div>
          <div><p class="hl-small-title">The Hub</p><ul>
            <li><a href="#about" data-to="about">Our services</a></li>
            <li><a href="#team" data-to="team">Our team</a></li>
            <li><button type="button" data-act="idea">Share an idea</button></li>
</ul></div>
        </div>
        <div class="hl-footer-base">
          <p>© 2026 Al Ghurair · Tech Incubation Hub</p>
        </div>
      </div>
    </footer>`;

  /* ---------- Build ---------- */
  let tab = TABS.some(t => t.id === params.get('tab')) ? params.get('tab') : 'discover';
  function build() {
    const page = document.createElement('div');
    page.className = 'hl-page';
    page.setAttribute('role', 'region');
    page.setAttribute('aria-label', 'Al Ghurair Tech Incubation Hub');
    page.innerHTML = `
      <header class="hl-bar">
        <div class="hl-bar-inner">
          <a href="#discover" class="hl-brand" data-to="discover" aria-label="Al Ghurair Tech Incubation Hub, top of page">
            <span class="hl-tile"><img src="assets/mark-white.svg?v=2" alt="" width="26" height="26"></span>
            <span class="hl-brand-words"><strong>Al Ghurair<span class="hl-sep" aria-hidden="true"> · </span>Tech Incubation Hub</strong></span>
          </a>
          <nav class="hl-nav" aria-label="Sections">
            ${TABS.map(t => `<a href="${tabHref(t.id)}" data-tab="${t.id}"${t.id === tab ? ' aria-current="page"' : ''}>${t.label}</a>`).join('')}
            <a ${ext}>Newsroom ${ic('arrow-up-right')}</a>
          </nav>
          <div class="hl-bar-end">
            ${window.ATLAS_ARABIC_ON === false ? '' : `            <div class="lang-switch hl-lang" role="group" aria-label="${window.ATLAS_LANG === 'ar' ? 'اللغة' : 'Language'}" data-no-i18n data-active="${window.ATLAS_LANG === 'ar' ? 'ar' : 'en'}">
              <button type="button" class="lang-option is-en" lang="en" aria-label="English" data-tooltip="English" aria-pressed="${window.ATLAS_LANG !== 'ar'}" data-lang="en">EN</button>
              <button type="button" class="lang-option is-ar" lang="ar" aria-label="العربية" data-tooltip="العربية" aria-pressed="${window.ATLAS_LANG === 'ar'}" data-lang="ar">ع</button>
            </div>`}
            <div class="hl-view-wide" data-slot="view">${viewSwitch()}</div>
            <button type="button" class="lp-primary hl-btn hl-radar-cta" data-act="hub-dissolve">Open Tech Radar ${ic('arrow-up-right')}</button>
            <button type="button" class="hl-square hl-menu-btn" aria-label="Open menu" data-tooltip="Menu" aria-expanded="false" aria-controls="hl-menu" data-act="menu">${ic('menu')}</button>
          </div>
        </div>
        <div id="hl-menu" class="hl-menu" hidden>
          <nav aria-label="Sections, mobile">
            ${TABS.map(t => `<a href="${tabHref(t.id)}" data-tab="${t.id}"${t.id === tab ? ' aria-current="page"' : ''}>${t.label}</a>`).join('')}
            <a ${ext}>Newsroom ${ic('arrow-up-right')}</a>
          </nav>
          <div class="hl-view-narrow" data-slot="view">${viewSwitch()}</div>
        </div>
      </header>
      <div class="hl-side">
        <div class="hl-view-side" data-slot="view">${viewSwitch()}</div>
      </div>
      <main>
        <div class="hl-panel" data-panel="discover">
          ${hero()}
          <section id="about" class="hl-section hl-about" aria-labelledby="hl-about-title" data-slot="about">${about()}</section>
          <section id="team" class="hl-section hl-team-section" aria-labelledby="hl-team-title">${team()}</section>
        </div>
        <div class="hl-panel" data-panel="foresight">${foresightPage()}</div>
        <div class="hl-panel" data-panel="tech-radar">${radarPage()}</div>
        <div class="hl-panel" data-panel="contact">
          <section id="contact" class="hl-section hl-tab-first" aria-labelledby="hl-contact-title" data-slot="contact">${contact()}</section>
        </div>
      </main>
      ${footer()}`;

    const back = document.createElement('button');
    back.type = 'button'; back.className = 'hl-return'; back.hidden = true;
    back.textContent = '↺ Back to the Tech Incubation Hub';
    const say = document.createElement('p'); say.className = 'sr-only'; say.setAttribute('role', 'status');
    document.body.append(page, back, say);
    paintIcons(page);

    const $ = s => page.querySelector(s), $$ = s => [...page.querySelectorAll(s)];
    const slots = name => $$(`[data-slot="${name}"]`);
    /* One scrolling page: the nav scrolls to each part, and the part in view is the one selected in the nav
       (and in the address, as ?tab=, so a shared link opens at the same place). */
    const markTab = t => {
      if (t === tab) return; tab = t;
      $$('.hl-nav [data-tab], .hl-menu [data-tab]').forEach(a => { if (a.dataset.tab === t) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      history.replaceState(history.state, '', tabHref(t));
    };
    function setTab(t, { focus = false, instant = false } = {}) {
      const panel = $(`[data-panel="${t}"]`); if (!panel) return;
      if (t === 'discover') page.scrollTo({ top: 0, behavior: reduced() || instant ? 'auto' : 'smooth' });
      else panel.scrollIntoView({ behavior: reduced() || instant ? 'auto' : 'smooth' });
      markTab(t);
      const title = panel.querySelector('h1, h2');
      if (focus && title) { title.tabIndex = -1; title.focus({ preventScroll: true }); }
    }
    const tabIO = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) markTab(e.target.dataset.panel); }),
      { root: page, rootMargin: '-40% 0px -55% 0px' });
    addEventListener('popstate', () => { const t = new URLSearchParams(location.search).get('tab') || 'discover'; if (!page.hidden) setTab(t); });
    const scrollTo = id => page.querySelector(`#${id}`)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });

    /* Count up the mission clock when it comes into view. */
    const countIO = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return; countIO.unobserve(e.target);
      const n = e.target, to = +n.dataset.to;
      if (reduced()) { n.textContent = String(to).padStart(2, '0'); return; }
      const dur = Math.min(1200, 400 + to / 80 * 1000), t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / dur), eased = 1 - (1 - k) ** 4;
        n.textContent = String(Math.round(to * eased)).padStart(2, '0'); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { root: page, rootMargin: '-40px' });
    const watchCounts = () => $$('.hl-count').forEach(n => countIO.observe(n));
    requestAnimationFrame(() => restoreDraft());

    /* Use case highlights: curved lines sweep out from the section title to each story's planet, ending in a node.
       They draw themselves in when the section comes into view, then a light pulse runs along each. */
    const ulWrap = page.querySelector('.hl-ul');
    if (ulWrap) {
      const NS = 'http://www.w3.org/2000/svg';
      const markClamped = () => ulWrap.querySelectorAll('.hl-ul-text').forEach(t => { const inner = t.firstElementChild; t.classList.toggle('is-clamped', !!inner && inner.scrollHeight > inner.clientHeight + 1); });
      markClamped(); addEventListener('resize', markClamped);
      const drawLinks = () => {
        ulWrap.querySelector('.hl-ul-links')?.remove();
        if (innerWidth <= 1000) return;
        const box = ulWrap.getBoundingClientRect(), title = ulWrap.querySelector('.hl-ul-head .hl-h2');
        if (!title) return;
        // the title's text width (not its box), so the lines leave right where the words end
        // the curves branch from a point just right of the heading's text block, level with the middle of the description
        const head = ulWrap.querySelector('.hl-ul-head'), sub = head.querySelector('.hl-sub'), count = head.querySelector('.hl-ul-count');
        const hb = head.getBoundingClientRect(), sb = sub.getBoundingClientRect(), cb = (count || sub).getBoundingClientRect();
        // Branch point: level with the middle story's planet, so its line runs perfectly straight.
        const rows = [...ulWrap.querySelectorAll('.hl-ul-row')];
        const targets = rows.map(row => { const pb = row.querySelector('.hl-ul-planet .hl-pl').getBoundingClientRect();
          return { x: pb.left - box.left - 10, y: pb.top - box.top + pb.height / 2, tone: row.classList.contains('is-discovery') ? '#3fd6c4' : '#f5b54a' }; });
        const mid = targets[Math.floor(targets.length / 2)] || { y: (sb.top + cb.bottom) / 2 - box.top };
        const o = { x: hb.right - box.left + 16, y: mid.y };
        const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'hl-ul-links'); svg.setAttribute('aria-hidden', 'true');
        const make = (tag, attrs) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
        // One shared stem in a soft neutral tone, then each branch in its story's colour: a wide, smooth curve up or down,
        // straight along, and a second wide curve that settles level into the planet.
        const bx = o.x + ((targets[0]?.x ?? o.x) - o.x) * .38, r = 56;
        const grad = make('linearGradient', { id: 'hl-ul-stem', x1: '0', x2: '1', y1: '0', y2: '0' });
        [['0', '#ffffff', '.35'], ['1', '#ffd89a', '.9']].forEach(([offset, col, op]) => grad.append(make('stop', { offset, 'stop-color': col, 'stop-opacity': op })));
        const defs = make('defs', {}); defs.append(grad); svg.append(defs);
        const stemEnd = bx - r;
        const stem = make('g', {}); stem.style.setProperty('--c', '#ffd89a'); stem.style.setProperty('--k', 0);
        stem.append(make('path', { class: 'hl-ul-line is-stem', d: `M${o.x} ${o.y} H${stemEnd}`, pathLength: '1000' }));
        svg.append(stem);
        targets.forEach((t, k) => {
          const dy = t.y - o.y, sgn = Math.sign(dy), rr = Math.min(r, Math.abs(dy) / 2);
          const d = Math.abs(dy) < 2 ? `M${stemEnd} ${o.y} H${t.x}`
            : `M${stemEnd} ${o.y} C${stemEnd + rr * .55} ${o.y} ${bx} ${o.y + sgn * rr * .45} ${bx} ${o.y + sgn * rr} V${t.y - sgn * rr} C${bx} ${t.y - sgn * rr * .45} ${bx + rr * .45} ${t.y} ${bx + rr} ${t.y} H${t.x}`;
          const g = make('g', {}); g.style.setProperty('--c', t.tone); g.style.setProperty('--k', k + 1); // via CSSOM: the page's CSP blocks style attributes
          g.append(make('path', { class: 'hl-ul-line', d, pathLength: '1000' }), make('path', { class: 'hl-ul-pulse', d, pathLength: '1000' }),
            make('circle', { class: 'hl-ul-node', cx: t.x, cy: t.y, r: 4 }));
          svg.append(g);
        });
        svg.append(make('circle', { class: 'hl-ul-origin', cx: o.x, cy: o.y, r: 5 }));
        [0, 1, 2].forEach(k => { const c = make('circle', { class: 'hl-ul-ripple', cx: o.x, cy: o.y, r: 6 }); c.style.animationDelay = `${k * .8}s`; svg.append(c); });
        ulWrap.prepend(svg);
        if (ulWrap.classList.contains('is-in')) svg.classList.add('is-live');
      };
      new ResizeObserver(drawLinks).observe(ulWrap);
      new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; ulWrap.classList.add('is-in'); ulWrap.querySelector('.hl-ul-links')?.classList.add('is-live'); },
        { root: page, threshold: .35 }).observe(ulWrap);
    }

    /* A moving deep-space sky behind Use case highlights and Contact us, like a slow NASA fly-through. Two canvases, painted once
       (and again only on resize) with a fixed seed: the far sky (glows, a diagonal Milky Way band of fine specks, faint stars) and
       a near layer of brighter stars. CSS drifts them slowly in opposite directions for depth; they only move while on screen. */
    const paintSkyFor = (section, seed0, bandFlip) => {
      const far = document.createElement('canvas'), near = document.createElement('canvas');
      far.className = 'hl-galaxy'; near.className = 'hl-galaxy is-near';
      [far, near].forEach(cv => { cv.setAttribute('aria-hidden', 'true'); section.prepend(cv); });
      const paint = () => {
        const W = Math.round(far.clientWidth), H = Math.round(far.clientHeight); if (!W || !H) return;
        const dpr = Math.min(devicePixelRatio || 1, 2);
        let seed = seed0; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
        const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) / 2;
        const prep = cv => { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); return c; };
        // far sky
        let c = prep(far);
        c.fillStyle = '#07090b'; c.fillRect(0, 0, W, H);
        [[.28, .42, .65, 'rgba(46, 82, 70, .34)'], [.82, .78, .55, 'rgba(78, 56, 104, .28)'], [.52, .5, .35, 'rgba(60, 96, 92, .18)'], [.1, .9, .4, 'rgba(40, 40, 70, .22)']].forEach(([x, y, r, col]) => {
          const g = c.createRadialGradient(x * W, y * H, 0, x * W, y * H, r * Math.max(W, H)); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); });
        const ax = -.05 * W, ay = (bandFlip ? .92 : .08) * H, bx = 1.05 * W, by = (bandFlip ? .1 : .96) * H, len = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / len, ny = (bx - ax) / len, bw = .085 * Math.max(H, W * .5);
        c.save(); c.filter = 'blur(38px)'; c.strokeStyle = 'rgba(170, 182, 200, .07)'; c.lineWidth = bw * 2.2; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); c.restore();
        for (let i = 0, n = Math.round(W * H / 70); i < n; i++) {
          const t = rnd(), o = gauss() * bw * (rnd() < .15 ? 2.2 : 1), x = ax + (bx - ax) * t + nx * o, y = ay + (by - ay) * t + ny * o;
          c.fillStyle = `rgba(${215 + rnd() * 40 | 0}, ${220 + rnd() * 35 | 0}, 255, ${(.15 + rnd() * .55) * (1 - Math.min(1, Math.abs(o) / (bw * 2.4)))})`;
          c.fillRect(x, y, .5 + rnd() * .7, .5 + rnd() * .7);
        }
        for (let i = 0, n = Math.round(W * H / 2600); i < n; i++) { c.fillStyle = `rgba(255,255,255,${.25 + rnd() * .45})`; c.beginPath(); c.arc(rnd() * W, rnd() * H, .3 + rnd() * .6, 0, 7); c.fill(); }
        // near stars: fewer, brighter, a few with halos and soft out-of-focus glows
        c = prep(near);
        for (let i = 0, n = Math.round(W * H / 9000); i < n; i++) {
          const x = rnd() * W, y = rnd() * H, big = rnd() < .22, r = big ? 1.1 + rnd() * 1.2 : .6 + rnd() * .6;
          if (big) { const g = c.createRadialGradient(x, y, 0, x, y, r * 6); g.addColorStop(0, 'rgba(220, 235, 255, .24)'); g.addColorStop(1, 'rgba(220,235,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 6, 0, 7); c.fill(); }
          c.fillStyle = `rgba(255, 255, 255, ${big ? .9 : .55 + rnd() * .3})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
        }
        for (let i = 0; i < 8; i++) { const x = rnd() * W, y = rnd() * H, r = 5 + rnd() * 8, g = c.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, 'rgba(190, 220, 230, .14)'); g.addColorStop(1, 'rgba(190,220,230,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
      };
      let w = 0, h = 0;
      new ResizeObserver(() => { if (far.clientWidth !== w || far.clientHeight !== h) { w = far.clientWidth; h = far.clientHeight; paint(); } }).observe(section);
      new IntersectionObserver(([e]) => section.classList.toggle('sky-on', e.isIntersecting), { root: page }).observe(section);
    };
    const skySection = page.querySelector('#highlights'), contactSky = page.querySelector('#contact');
    if (skySection) paintSkyFor(skySection, 20261205, false);
    if (contactSky) paintSkyFor(contactSky, 20261206, true);

    /* Live radar in the Tech Radar section: drawn at full size inside the frame, then scaled down to fit the card */
    const shot = page.querySelector('.hl-rd2-shot'), live = shot?.querySelector('.hl-rd2-live');
    // The radar is laid out for a normal 1440 × 900 screen, then scaled to cover the card and centred in it.
    if (shot && live) new ResizeObserver(() => {
      const w = shot.clientWidth, h = shot.clientHeight, k = Math.max(w / 1440, h / 900) * 1.02; // just enough to fill the area, so the full orbits around the globe stay in view
      live.style.scale = String(k); live.style.left = `${(w - 1440 * k) / 2}px`; live.style.top = `${(h - 900 * k) / 2}px`;
    }).observe(shot);

    /* Bring the corner planet in each time the team section scrolls into view. */
    const teamSec = page.querySelector('#team');
    if (teamSec) new IntersectionObserver(([e]) => teamSec.classList.toggle('is-in', e.isIntersecting),
      { root: page, threshold: 0.25 }).observe(teamSec);

    /* Re-render the parts that depend on the audience view. */
    function setView(v, focusSeg) {
      if (v === view) return;
      view = v; intent = defaultIntent();
      try { localStorage.setItem(VIEW_KEY, v); } catch {}
      slots('view').forEach(s => { s.innerHTML = viewSwitch(); });
      slots('kpis').forEach(s => { s.innerHTML = kpis(); });
      slots('about').forEach(s => { s.innerHTML = about(); });
      slots('idea-cta').forEach(s => { s.innerHTML = ideaCta(); });
      slots('contact').forEach(s => { s.innerHTML = contact(); });
      paintIcons(page); watchCounts();
      if (focusSeg) focusSeg.closest('[data-slot]')?.querySelector('[aria-checked="true"]')?.focus();
    }
    function setIntent(i) {
      if (i === intent) return;
      const card = $('[data-slot="form"]'), keep = {};
      // keep what was typed in the shared fields
      card.querySelectorAll('input:not([type=checkbox]):not([type=file]), textarea').forEach(f => { keep[f.name] = f.value; });
      intent = i; card.innerHTML = form(); paintIcons(card);
      card.querySelectorAll('input:not([type=checkbox]):not([type=file]), textarea').forEach(f => { if (keep[f.name]) f.value = keep[f.name]; });
      updateCounter(); restoreDraft();
    }
    const updateCounter = () => { const m = $('#hl-msg'), c = $('[data-counter]'); if (m && c) c.textContent = `${m.value.length} / 500`; };
    const goToIdea = () => { setIntent('idea'); scrollTo('contact'); };
    /* Idea form helpers: a live "x of 5 answered" line, and the draft kept on this computer so a half-written idea isn't lost */
    const DRAFT_KEY = 'tih-idea-draft', DRAFT_FIELDS = ['problem', 'customer', 'idea', 'value', 'title', 'affects'];
    const ideaForm = () => $('[data-slot="form"] .hl-form');
    function updateProgress() {
      const f = ideaForm(), out = f?.querySelector('[data-progress]'); if (!out) return;
      const req = [...f.querySelectorAll('[data-required]')], done = req.filter(c => c.value.trim()).length;
      out.classList.toggle('is-done', done === req.length);
      // Submit stays off until every required answer is in
      const btn = f.querySelector('button[type="submit"]'); if (btn) { btn.disabled = done < req.length; btn.title = done < req.length ? 'Answer the questions marked * to submit' : ''; }
      out.textContent = done === req.length ? 'All set. Ready to submit.' : `${done} of ${req.length} answered`;
    }
    function saveDraft() {
      const f = ideaForm(); if (!f || !f.querySelector('[data-progress]')) return;
      const d = {}; DRAFT_FIELDS.forEach(n => { const c = f.elements[n]; if (c && c.value) d[n] = c.value; });
      try { Object.keys(d).length ? localStorage.setItem(DRAFT_KEY, JSON.stringify(d)) : localStorage.removeItem(DRAFT_KEY); } catch {}
    }
    function restoreDraft() {
      // the form's dropdowns use the site's own styled dropdown (select.js), like the radar's filters, not the system menu
      $$('[data-slot="form"] select').forEach(sel => window.enhanceSelect?.(sel));
      const f = ideaForm(); if (!f || !f.querySelector('[data-progress]')) return;
      let d = null; try { d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch {}
      if (d) DRAFT_FIELDS.forEach(n => { const c = f.elements[n]; if (c && d[n] && !c.value) c.value = d[n]; });
      updateProgress();
    }

    /* Clicks */
    page.addEventListener('click', e => {
      const tb = e.target.closest('[data-tab]');
      if (tb) { e.preventDefault(); closeMenu(); setTab(tb.dataset.tab, { focus: true }); return; }
      const to = e.target.closest('[data-to]');
      if (to) { e.preventDefault(); closeMenu(); scrollTo(to.dataset.to); return; }
      const seg = e.target.closest('[data-seg] [role="radio"]');
      if (seg) { const kind = seg.parentElement.dataset.seg; kind === 'view' ? setView(seg.dataset.value) : setIntent(seg.dataset.value);
        if (kind === 'intent') $('[data-seg="intent"] [aria-checked="true"]')?.focus(); return; }
      const langBtn = e.target.closest('[data-lang]');
      if (langBtn) { const code = langBtn.dataset.lang; if (code === (window.ATLAS_LANG || 'en')) return;
        try { localStorage.setItem('atlas-lang', code); } catch {}
        langBtn.parentElement.dataset.switching = code; setTimeout(() => location.reload(), 180); return; }
      const acc = e.target.closest('[data-acc]');
      if (acc) { toggleCap(+acc.dataset.acc); return; }
      const svcT = e.target.closest('[data-svc-stage]'), svcS = e.target.closest('[data-svc-step]');
      if (svcT || svcS) { setSvc(svcT ? +svcT.dataset.svcStage : svcStage + +svcS.dataset.svcStep, !!svcS); return; }
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'build') { view === 'teams' ? goToIdea() : scrollTo('contact'); }
      else if (act === 'hub') launchToHub(e.target.closest('[data-act]'));
      else if (act === 'hub-dissolve') dissolveToHub();
      else if (act === 'idea') goToIdea();
      else if (act === 'menu') toggleMenu();
      else if (act === 'report') openBook(e.target.closest('[data-act]'));
      else if (act === 'again') { $('[data-slot="form"]').innerHTML = form(); paintIcons(page); restoreDraft(); $('[data-slot="form"] textarea, [data-slot="form"] input')?.focus(); }
    });
    /* Keyboard: arrows move within radio groups; up and down move between accordion headers */
    page.addEventListener('keydown', e => {
      const radio = e.target.closest('[data-seg] [role="radio"]'), head = e.target.closest('[data-acc]');
      if (radio && ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault(); const group = radio.parentElement, items = [...group.children], rtl = getComputedStyle(group).direction === 'rtl';
        const next = items[(items.indexOf(radio) + (e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : (e.key === 'ArrowRight') !== rtl ? 1 : -1) + items.length) % items.length];
        group.dataset.seg === 'view' ? setView(next.dataset.value, group) : (setIntent(next.dataset.value), $('[data-seg="intent"] [aria-checked="true"]')?.focus());
      }
      if (head && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
        e.preventDefault(); const heads = $$('[data-acc]'), k = heads.indexOf(head), n = heads.length;
        heads[e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : (k + (e.key === 'ArrowDown' ? 1 : -1) + n) % n].focus();
      }
      if (e.key === 'Escape' && !$('#hl-menu').hidden) { closeMenu(); $('.hl-menu-btn').focus(); }
    });
    function setSvc(k, fromNav) {
      k = Math.max(0, Math.min(STAGES.length - 1, k)); svcStage = k;
      capIndex = CAPABILITIES.findIndex(c => c[1] === STAGES[k].name);
      page.querySelectorAll('[data-svc-stage]').forEach((b, i) => { b.setAttribute('aria-pressed', i === k); b.setAttribute('aria-selected', i === k); b.classList.toggle('is-done', i < k); });
      const steps = page.querySelector('.hl-svc-tabs');
      const panel = page.querySelector('#hl-svc-panel'); if (!panel) return;
      panel.innerHTML = svcPanel(k); paintIcons(panel);
      if (fromNav) steps?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'nearest' });
    }
    function toggleCap(i) {
      capIndex = capIndex === i ? -1 : i;
      $$('[data-acc]').forEach(b => { const on = +b.dataset.acc === capIndex;
        b.setAttribute('aria-expanded', on); b.closest('.hl-acc-item').classList.toggle('is-open', on); });
    }

    /* Form */
    page.addEventListener('input', e => {
      if (e.target.id === 'hl-msg') updateCounter();
      if (e.target.closest('[data-slot="form"]')) { updateProgress(); saveDraft(); }
      if (e.target.matches('[data-intent]')) setIntent(e.target.value === 'idea' ? 'idea' : 'question');
    });
    page.addEventListener('change', e => {
      if (e.target.matches('[data-intent]')) setIntent(e.target.value === 'idea' ? 'idea' : 'question');
      if (e.target.name === 'affects') saveDraft();
      if (e.target.id === 'hl-file') { const f = e.target.files?.[0], l = $('[data-file-label]');
        if (l) l.textContent = f ? (f.size > 10 * 1024 * 1024 ? `${f.name} is over 10 MB. Choose a smaller file.` : f.name) : 'Add a file, up to 10 MB'; }
    });
    page.addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target, missing = [];
      f.querySelectorAll('[data-required]').forEach(c => {
        const empty = c.type === 'checkbox' ? !c.checked : !c.value.trim();
        const bad = empty || (c.type === 'email' && !/^\S+@\S+\.\S+$/.test(c.value.trim()));
        const err = f.querySelector(`#${c.id}-error`);
        c.toggleAttribute('aria-invalid', bad);
        if (bad) c.setAttribute('aria-describedby', `${c.id}-error`); else c.removeAttribute('aria-describedby');
        c.closest('.hl-field')?.classList.toggle('is-invalid', bad);
        if (err) err.hidden = !bad;
        if (bad) missing.push(c);
      });
      f.querySelector('.hl-alert').hidden = !missing.length;
      if (missing.length) { missing[0].focus(); return; }
      // PROTOTYPE: no enquiry service is connected yet, so nothing is sent.
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      const card = $('[data-slot="form"]'); card.innerHTML = thanks(); paintIcons(card); card.querySelector('.hl-thanks').focus();
    });

    /* Mobile menu */
    function toggleMenu(force) {
      const menu = $('#hl-menu'), btn = $('.hl-menu-btn'), open = force ?? menu.hidden;
      menu.hidden = !open; btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      btn.innerHTML = ic(open ? 'x' : 'menu'); paintIcons(btn); page.classList.toggle('is-menu', open);
    }
    const closeMenu = () => { if (!$('#hl-menu').hidden) toggleMenu(false); };

    /* Scroll: solid top bar once scrolled; the rocket climbs faster than the sky behind it while the hero leaves */
    const heroEl = $('.hl-hero');
    let ticking = false;
    page.addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        page.classList.toggle('is-scrolled', page.scrollTop > 24);
        const h = heroEl.offsetHeight; if (!h) return;
        const p = Math.min(1, page.scrollTop / h);
        if (p < 1 || heroEl.style.getPropertyValue('--p') !== '1') heroEl.style.setProperty('--p', reduced() ? 0 : p.toFixed(3));
      });
    }, { passive: true });

    /* Into the Innovation Hub, and back */
    /* Lift-off: the hero rocket shakes, then climbs out of view with its flame flaring; the small rocket then
       rises into the Hub from below the screen, in the same column, and flies onto the AGI planet. */
    let launching = false;
    function launchToHub(from) {
      if (!window.LaunchPad) { hide(); return; }
      if (launching) return;
      closeMenu();
      const landed = () => {
        launching = false; heroEl.classList.remove('is-lifting');
        document.title = hubTitle;
        say.textContent = 'Landed on Al Ghurair Investment in the Emerging Tech Radar.';
        back.hidden = false;
      };
      const rocketBox = $('.hl-rocket');
      if (reduced() || !rocketBox || page.scrollTop > heroEl.offsetHeight * .6 || !rocketBox.getClientRects().length) {
        window.LaunchPad.toHub(page, from, landed); return;
      }
      launching = true; from.disabled = true;
      const b = rocketBox.getBoundingClientRect(), x = b.left + b.width / 2, y = innerHeight + 70; // the small rocket rises into the Hub from below the screen
      heroEl.classList.add('is-lifting');
      setTimeout(() => {
        from.disabled = false;
        const handoff = { disabled: false, getBoundingClientRect: () => ({ left: x - 10, top: y - 10, width: 20, height: 20 }) };
        window.LaunchPad.toHub(page, handoff, landed);
      }, 1250);
    }
    const hubTitle = document.title;
    /* Dissolve (smart-animate style): the page fades out and eases slightly towards you while the Hub fades in
       from just behind, both on the same sky. */
    function dissolveToHub() {
      closeMenu();
      const done = () => {
        page.hidden = true; page.classList.remove('is-dissolving');
        document.body.classList.remove('lp-on', 'hl-hub-in');
        document.title = hubTitle; say.textContent = 'Opened the Emerging Tech Radar.'; back.hidden = false;
      };
      if (reduced()) { document.body.classList.remove('lp-reading'); done(); return; }
      page.classList.add('is-dissolving');
      document.body.classList.add('hl-hub-in');
      document.body.classList.remove('lp-reading');
      setTimeout(done, 750);
    }
    /* Back to the launch page: always a dissolve (the page fades in, settling from slightly forward, while the Hub
       fades out), whichever way we left. */
    function show() {
      back.hidden = true; heroEl.classList.remove('is-lifting');
      page.style.transition = 'none';
      page.classList.remove('is-gone'); page.classList.add('is-dissolving'); page.hidden = false;
      void page.offsetWidth; page.style.transition = '';
      document.body.classList.add('lp-on', 'lp-reading', 'hl-hub-out');
      document.title = 'Al Ghurair | Tech Incubation Hub';
      requestAnimationFrame(() => page.classList.remove('is-dissolving'));
      setTimeout(() => document.body.classList.remove('hl-hub-out'), 900);
      page.focus({ preventScroll: true });
    }
    function hide() { page.classList.add('is-gone'); setTimeout(() => { page.hidden = true; }, 600); document.body.classList.remove('lp-on', 'lp-reading'); back.hidden = false; }
    back.addEventListener('click', show);
    page.tabIndex = -1;
    window.HubLanding = { show };

    /* "How we evaluate ideas" pop-up: grows out of its link and folds back into it on close */
    const evd = document.createElement('dialog');
    evd.className = 'hl-evd hl-sv is-story'; evd.setAttribute('aria-labelledby', 'hl-evd-title');
    evd.innerHTML = evalDialog(); document.body.append(evd); paintIcons(evd);
    // the word "idea" (and "ideas") in pink across this view
    { const walker = document.createTreeWalker(evd, NodeFilter.SHOW_TEXT, { acceptNode: n => /\bideas?\b/i.test(n.nodeValue) && !n.parentElement.closest('svg, script, style, .hl-idea-w, button[data-evd-step]') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
      const hits = []; while (walker.nextNode()) hits.push(walker.currentNode);
      hits.forEach(tn => { const frag = document.createDocumentFragment();
        tn.nodeValue.split(/(\bideas?\b)/i).forEach(part => { if (!part) return;
          if (/^ideas?$/i.test(part)) { const sp = document.createElement('span'); sp.className = 'hl-idea-w'; sp.textContent = part; frag.append(sp); } else frag.append(part); });
        tn.replaceWith(frag); }); }
    const EVD_TABS = ['path', 'score', 'out'], EVD_NEXT = { path: 'Next: How it’s scored', score: 'Next: Outcomes', out: 'Got it' };
    let evdTab = 'path', evdStage = 2, journeyTimer = null;
    // The path: one stage at a time; stages already passed are marked, and the line fills up to the current one
    function setStage(k) {
      evdStage = k;
      evd.querySelectorAll('[data-evd-stage]').forEach((b, i) => { b.setAttribute('aria-pressed', i === k); b.classList.toggle('is-done', i < k); });
      evd.querySelector('.hl-evd-steps')?.style.setProperty('--prog', `${k / 4 * 80}%`);
      const d = evd.querySelector('.hl-evd-detail'); d.innerHTML = stageCard(k); paintIcons(d);
    }
    function stopJourney() {
      clearInterval(journeyTimer); journeyTimer = null;
      const btn = evd.querySelector('[data-evd-play]'); if (!btn) return;
      btn.setAttribute('aria-pressed', 'false'); btn.innerHTML = `${ic('play')}<span>Play journey</span>`; paintIcons(btn);
    }
    function playJourney() {
      const btn = evd.querySelector('[data-evd-play]');
      btn.setAttribute('aria-pressed', 'true'); btn.innerHTML = `${ic('pause')}<span>Pause</span>`; paintIcons(btn);
      setStage(0);
      journeyTimer = setInterval(() => { if (evdStage >= 4) { stopJourney(); return; } setStage(evdStage + 1); }, reduced() ? 3200 : 2400);
    }
    const drawFunnelLinks = () => {
      const flow = evd.querySelector('.hl-evd-flow'); if (!flow) return;
      flow.querySelector('.hl-ul-links')?.remove();
      const out = flow.querySelector('.hl-gf-mouth'), nodes = [...flow.querySelectorAll('.hl-evd-node')];
      if (!out || !nodes.length || !flow.offsetParent || innerWidth <= 900) return;
      const NS = 'http://www.w3.org/2000/svg', fb = flow.getBoundingClientRect(), ob = out.getBoundingClientRect();
      const make = (tag, attrs) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
      const ox = ob.left + ob.width / 2 - fb.left, oy = ob.bottom - fb.top + 2;
      const svg = make('svg', { class: 'hl-ul-links hl-evd-links', 'aria-hidden': 'true' });
      // the stream leaves the spout, swoops down and back up, then runs straight through every stage; "ideas" travel along it
      const nbs = nodes.map(n => n.getBoundingClientRect());
      const ny = nbs[0].top + nbs[0].height / 2 - fb.top, x1 = nbs[0].left - fb.left - 34, xe = nbs[nbs.length - 1].left + nbs[nbs.length - 1].width / 2 - fb.left;
      const low = oy + 46, my = (low + ny) / 2;
      const cx0 = nbs[0].left + nbs[0].width / 2 - fb.left;
      // first stage right under the spout: the stream drops into it and turns right; otherwise it swoops across
      const feed = cx0 > ox + 80 ? `M${ox} ${oy} C${ox} ${ny + 18} ${ox + 70} ${ny} ${Math.min(cx0 - 60, ox + 150)} ${ny} L${cx0 - 30} ${ny}`
        : `M${ox} ${oy} C${ox} ${oy + 90} ${cx0} ${ny - 140} ${cx0} ${ny - 30}`;
      const sd = `${feed} L${cx0} ${ny} H${xe}`;
      const sg = make('g', {}); sg.style.setProperty('--c', '#ff7ccf'); sg.style.setProperty('--k', 1);
      sg.append(make('path', { class: 'hl-evd-dots is-stream', d: sd, id: 'hl-evd-stream' }));
      // one idea at a time: it travels the whole stream (85% of the cycle), then a short pause before the next sets off
      [0].forEach(b => { const orb = make('circle', { class: 'hl-evd-orb', r: 5 });
        const am = make('animateMotion', { dur: '10s', begin: `${b}s`, repeatCount: 'indefinite', keyPoints: '0;1;1', keyTimes: '0;.85;1', calcMode: 'linear' });
        const mp = make('mpath', { href: '#hl-evd-stream' }); am.append(mp); orb.append(am);
        const fade = make('animate', { attributeName: 'opacity', dur: '10s', begin: `${b}s`, repeatCount: 'indefinite', values: '0;1;1;0;0', keyTimes: '0;.05;.8;.85;1' }); orb.append(fade);
        sg.append(orb); });
      svg.append(sg); flow.prepend(svg);
      const sat = evd.querySelector('.hl-evd-saturn.is-p1 .hl-sat-globe');
      if (sat && sat.offsetParent) {
        const sb = sat.getBoundingClientRect(), tx = sb.left + sb.width * .2 - fb.left, ty = sb.top + sb.height * .62 - fb.top, sx = cx0 + 70;
        const rd = `M${sx} ${ny} C${sx + 70} ${ny} ${sx + 10} ${ty + 150} ${sx + 120} ${ty + 70} S${tx - 60} ${ty} ${tx} ${ty}`;
        const rg = make('g', { class: 'hl-evd-rocketg' });
        rg.append(make('path', { class: 'hl-evd-trail', d: rd, id: 'hl-evd-trail' }));
        const rocket = make('g', { class: 'hl-evd-rocket' });
        rocket.append(make('ellipse', { class: 'hl-evd-flame', cx: -11, cy: 0, rx: 6, ry: 2.6 }),
          make('path', { class: 'hl-evd-hull', d: 'M10 0 C5 -4.5 -4 -4.5 -7 -3.2 L-7 3.2 C-4 4.5 5 4.5 10 0 Z' }),
          make('path', { class: 'hl-evd-fin', d: 'M-5 -3 L-9 -7 L-2 -3.6 Z M-5 3 L-9 7 L-2 3.6 Z' }),
          make('circle', { class: 'hl-evd-window', cx: 3, cy: 0, r: 1.6 }));
        const am = make('animateMotion', { dur: '7s', repeatCount: 'indefinite', rotate: 'auto', keyPoints: '0;1;1', keyTimes: '0;.75;1', calcMode: 'linear' });
        am.append(make('mpath', { href: '#hl-evd-trail' })); rocket.append(am);
        rocket.append(make('animate', { attributeName: 'opacity', dur: '7s', repeatCount: 'indefinite', values: '0;1;1;0;0', keyTimes: '0;.08;.7;.76;1' }));
        rg.append(rocket); svg.append(rg);
      }
      const mk = flow.querySelector('.hl-evd-pmark');
      if (mk) { const tmp = make('path', { d: feed }); svg.append(tmp); const pt = tmp.getPointAtLength(tmp.getTotalLength() * .62); tmp.remove();
        mk.style.setProperty('left', `${pt.x}px`); mk.style.setProperty('top', `${pt.y}px`); }
      const pm = null, ig = null;
      if (pm && ig) { const pb = pm.getBoundingClientRect(), gb = ig.getBoundingClientRect();
        const px = pb.left + pb.width / 2 - fb.left, py = pb.bottom - fb.top + 2, tx = gb.left + gb.width * .8 - fb.left, ty = gb.top + gb.height * .42 - fb.top;
        const pg = make('g', {}); pg.style.setProperty('--c', '#c4b5fd'); pg.style.setProperty('--k', 1);
        pg.append(make('path', { class: 'hl-evd-dots is-feed', d: `M${px} ${py} C${px} ${py + 60} ${tx + 90} ${ty + 10} ${tx} ${ty}` }));
        svg.append(pg); }
      // light up each stage icon as an idea orb passes it
      const stream = sg.querySelector('#hl-evd-stream'), L = stream.getTotalLength();
      const fracs = nbs.map(nb => { const cx = nb.left + nb.width / 2 - fb.left; let lo = 0, hi = L;
        for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; { const pt = stream.getPointAtLength(m); (Math.abs(pt.y - ny) > 2 || pt.x < cx - 1 ? lo = m : hi = m); } } return hi / L; });
      const DUR = 10, BEGINS = [0], TRAVEL = .85;
      const mkEl = flow.querySelector('.hl-evd-pmark'), targets = nodes.map((n, k) => [n, fracs[k]]);
      if (mkEl && mkEl.offsetParent) { const tmp = make('path', { d: feed }); svg.append(tmp); const fl = tmp.getTotalLength(); tmp.remove(); targets.unshift([mkEl.querySelector('.hl-evd-pmark-chip'), fl * .62 / L]); }
      const tick = () => {
        if (!svg.isConnected || !evd.open) return;
        const t = svg.getCurrentTime();
        // each stop (the 7 perspectives pill, then every stage) lights up and pulses as the idea reaches it
        targets.forEach(([n, f]) => { const lit = BEGINS.some(b => { if (t < b) return false; const ph = ((t - b) % DUR) / DUR; return ph < TRAVEL && Math.abs(ph / TRAVEL - f) < .035; });
          if (lit && !n.classList.contains('is-lit')) { n.classList.remove('is-hit'); void n.offsetWidth; n.classList.add('is-hit'); }
          n.classList.toggle('is-lit', lit); });
        requestAnimationFrame(tick);
      };
      if (!evdMotion || evdMotion()) requestAnimationFrame(tick);
      svg.append(make('circle', { class: 'hl-ul-origin', cx: ox, cy: oy, r: 5 }));
      requestAnimationFrame(() => svg.classList.add('is-live'));
    };
    const evdShowTab = id => {
      if (id !== 'path') stopJourney();
      evdTab = id;
      evd.querySelectorAll('[data-evd-tab]').forEach(t => { const on = t.dataset.evdTab === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      evd.querySelectorAll('.hl-evd-panel').forEach(p => { p.hidden = p.id !== `hl-evd-p-${id}`; });
      if (id === 'path') requestAnimationFrame(drawFunnelLinks);
      const fn = evd.querySelector('.hl-evd-footnote'); if (fn) fn.hidden = id === 'path';
      const pc = evd.querySelector('.hl-evd-persp'); if (pc) pc.hidden = id !== 'path';
      // How it's scored plays in order: value, ×, feasibility, then the four places an idea can land
      const sp = evd.querySelector('#hl-evd-p-score');
      if (id === 'score' && sp) { sp.classList.remove('is-playing'); void sp.offsetWidth; sp.classList.add('is-playing'); }
      const k = EVD_TABS.indexOf(id), pos = evd.querySelector('[data-evd-pos]'); if (pos) pos.textContent = `${k + 1} / 3 · ${EVD_SECTIONS[k][1]}`;
      evd.querySelector('.hl-sv-scroll')?.scrollTo(0, 0);
    };
    const evdScore = () => {
      if (!evd.querySelector('[data-row]')) return;
      const avg = g => { const vals = [...evd.querySelectorAll(`[data-row^="${g}-"]`)].map(r => +r.dataset.val); return vals.reduce((a, b) => a + b, 0) / vals.length; };
      const v = avg('v'), f = avg('f');
      evd.querySelectorAll('[data-sc-avg="v"], [data-sc-avg2="v"]').forEach(n => { n.textContent = v.toFixed(1); });
      evd.querySelectorAll('[data-sc-avg="f"], [data-sc-avg2="f"]').forEach(n => { n.textContent = f.toFixed(1); });
      const cat = v >= CUT_V && f >= CUT_F ? 'Quick win' : v >= CUT_V ? 'Long-term invest' : f >= CUT_F ? 'Consider for pilot' : 'Deprioritise';
      evd.querySelector('[data-sc-out]').textContent = cat; evd.querySelector('[data-sc-desc]').textContent = CATEGORIES[cat];
      const dot = evd.querySelector('[data-sc-dot]'); dot.style.left = `${(f - 1) / 3 * 100}%`; dot.style.bottom = `${(v - 1) / 3 * 100}%`;
      evd.querySelectorAll('.hl-sc-q').forEach(q => q.classList.toggle('is-on', q.dataset.q === cat));
    };
    let valueSet = 'internal';
    // Worked example: averages, High / Lower, the square it lands in, and a dot placed by its scores (the cut-offs sit on the middle lines)
    const updateEval = () => {
      const avg = g => { const rows = [...evd.querySelectorAll(`[data-mrow^="${g}-"]`)]; return rows.reduce((t, r) => t + +r.dataset.val, 0) / rows.length; };
      const v = avg('v'), f = avg('f'), hv = v >= CUT_V, hf = f >= CUT_F;
      [['v', v, hv], ['f', f, hf]].forEach(([g, n, hi]) => { const b = evd.querySelector(`[data-avg="${g}"]`), t = evd.querySelector(`[data-tag="${g}"]`);
        if (b) b.textContent = fmt(n); if (t) { t.textContent = hi ? 'High' : 'Lower'; t.classList.toggle('is-hi', hi); } });
      const cat = hv && hf ? 'Quick win' : hv ? 'Long-term invest' : hf ? 'Consider for pilot' : 'Deprioritise';
      evd.querySelectorAll('[data-cat]').forEach(c => c.classList.toggle('is-example', c.dataset.cat === cat));
      const x = f < CUT_F ? (f - 1) / (CUT_F - 1) * 50 : 50 + (f - CUT_F) / (4 - CUT_F) * 50, y = v < CUT_V ? (v - 1) / (CUT_V - 1) * 50 : 50 + (v - CUT_V) / (4 - CUT_V) * 50;
      const dot = evd.querySelector('[data-qdot]'); if (dot) { dot.style.left = `${Math.min(96, Math.max(4, x))}%`; dot.style.bottom = `${Math.min(96, Math.max(4, y))}%`; }
      const quad = evd.querySelector('.hl-evd-quad');
      if (quad && updateEval.ready) { quad.classList.add('is-moving'); clearTimeout(updateEval.t); updateEval.t = setTimeout(() => quad.classList.remove('is-moving'), 900); }
      updateEval.ready = true;
    };
    updateEval();
    // which real use case the scores come from (cleared once someone changes a score)
    const showExample = (title, rank, cat) => { const n = evd.querySelector('[data-sc-example]'); if (!n) return;
      n.innerHTML = title ? `<small>Real use case</small>${esc(title)}<span>Top-ranked ${cat.toLowerCase()} · #${rank} of ${(window.RADAR_DATA?.useCases || []).filter(x => x.collection === 'internal' && x.prioritisation).length} internal use cases</span>` : '<small>Your own scores</small>'; };
    showExample(EXAMPLES[0][3], EXAMPLES[0][4], EXAMPLES[0][0]);
    const renderValues = vals => { const g = evd.querySelector('[data-sc-value]'); g.innerHTML = valueGroup(valueSet, vals); paintIcons(g); };
    const setRow = (row, val) => { row.dataset.val = val; row.querySelectorAll('button').forEach(b => { const n = +b.dataset.v; b.classList.toggle('is-on', n <= val); b.setAttribute('aria-checked', n === val); });
      row.parentElement.querySelector('.hl-sc-num').textContent = val; };
    evdScore();
    evd.addEventListener('click', e => {
      const mv = e.target.closest('[data-evd-move]'); if (mv) { const i = (EVD_TABS.indexOf(evdTab) + +mv.dataset.evdMove + 3) % 3; evdShowTab(EVD_TABS[i]); return; }
      const tab = e.target.closest('[data-evd-tab]'); if (tab) { evdShowTab(tab.dataset.evdTab); return; }
      const stage = e.target.closest('[data-evd-stage]');
      if (stage) { stopJourney(); setStage(+stage.dataset.evdStage); return; }
      const step = e.target.closest('[data-evd-step]');
      if (step) { stopJourney(); setStage(Math.max(0, Math.min(4, evdStage + +step.dataset.evdStep))); return; }
      if (e.target.closest('[data-evd-play]')) { journeyTimer ? stopJourney() : playJourney(); return; }
      const mb = e.target.closest('[data-m]');
      if (mb) { const row = mb.parentElement, val = +mb.dataset.v; row.dataset.val = val;
        row.querySelectorAll('button').forEach(b => { const n = +b.dataset.v; b.classList.toggle('is-on', n <= val); b.setAttribute('aria-checked', n === val); });
        row.querySelector('b').textContent = val;
        const ex = evd.querySelector('[data-evd-ex]'); if (ex) { const t = 'Each line is scored 1 (low) to 4 (very high) and averaged. These are your own scores; click the blocks to change them.'; ex.dataset.tip = t; ex.setAttribute('aria-label', t); }
        updateEval(); return; }
      const pick = e.target.closest('[data-score]');
      if (pick) { setRow(pick.parentElement, +pick.dataset.v); evd.querySelectorAll('[data-sc-ex]').forEach(b => b.setAttribute('aria-pressed', 'false')); showExample(); evdScore(); return; }
      const ex = e.target.closest('[data-sc-ex]');
      if (ex) { const [cat, vs, fs, title, rank] = EXAMPLES[+ex.dataset.scEx]; showExample(title, rank, cat);
        evd.querySelectorAll('[data-sc-ex]').forEach(b => b.setAttribute('aria-pressed', b === ex));
        vs.forEach((n, i) => setRow(evd.querySelector(`[data-row="v-${i}"]`), n)); fs.forEach((n, i) => setRow(evd.querySelector(`[data-row="f-${i}"]`), n)); evdScore(); return; }
      const setBtn = e.target.closest('[data-sc-set]');
      if (setBtn && setBtn.dataset.scSet !== valueSet) { const vals = [0, 1, 2, 3].map(i => +evd.querySelector(`[data-row="v-${i}"]`).dataset.val); valueSet = setBtn.dataset.scSet; renderValues(vals); evdScore(); return; }
      if (e.target.closest('[data-evd-goto="out"]')) { evdShowTab('out'); return; }
      if (e.target.closest('[data-evd-next]')) { const i = EVD_TABS.indexOf(evdTab); if (i === EVD_TABS.length - 1) closeEval(); else evdShowTab(EVD_TABS[i + 1]); }
    });
    evd.addEventListener('keydown', e => {
      if (['ArrowLeft', 'ArrowRight'].includes(e.key) && !e.target.closest('input, textarea, [data-evd-stage], .hl-sc-bars')) { const i = (EVD_TABS.indexOf(evdTab) + (e.key === 'ArrowRight' ? 1 : -1) + 3) % 3; evdShowTab(EVD_TABS[i]); return; }
      const tab = e.target.closest('[data-evd-tab]'); if (!tab || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const i = (EVD_TABS.indexOf(tab.dataset.evdTab) + (e.key === 'ArrowRight' ? 1 : -1) + 3) % 3; evdShowTab(EVD_TABS[i]); evd.querySelector(`[data-evd-tab="${EVD_TABS[i]}"]`).focus();
    });
    let evdAnim = null, evdFrom = null;
    const evdMotion = () => !reduced() && innerWidth > 760;
    const evdFold = () => {
      const b = evdFrom?.isConnected ? evdFrom.getBoundingClientRect() : null, r = evd.getBoundingClientRect();
      if (!b) return 'inset(50% 50% 50% 50% round 14px)';
      const cl = v => Math.max(0, Math.min(v, r.width - 1)), ct = v => Math.max(0, Math.min(v, r.height - 1));
      return `inset(${ct(b.top - r.top)}px ${cl(r.right - b.right)}px ${ct(r.bottom - b.bottom)}px ${cl(b.left - r.left)}px round 12px)`;
    };
    function openEval(from) {
      evdFrom = from; evdAnim?.cancel(); stopJourney(); evdShowTab('path'); setStage(1); evd.showModal(); evd.scrollTop = 0;
      setTimeout(() => { drawCurveIn(evd); drawFunnelLinks(); }, evdMotion() ? 560 : 0);
      if (!evdMotion()) return;
      evdAnim = evd.animate([{ clipPath: evdFold(), opacity: .5 }, { clipPath: 'inset(0 0 0 0 round 22px)', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
      try { evd.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, pseudoElement: '::backdrop' }); } catch { /* no ::backdrop animation */ }
      evd.querySelectorAll(':scope > *').forEach((c, k) => c.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }],
        { duration: 360, delay: 120 + Math.min(k, 5) * 40, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
      evdAnim.finished.then(() => { evdAnim = null; }, () => {});
    }
    function closeEval() {
      if (!evd.open) return;
      const back = () => { evd.close(); evd.getAnimations().forEach(a => a.cancel()); evdAnim = null; if (evdFrom?.isConnected) evdFrom.focus(); };
      if (!evdMotion()) { back(); return; }
      evdAnim?.cancel();
      evdAnim = evd.animate([{ clipPath: 'inset(0 0 0 0 round 22px)', opacity: 1 }, { clipPath: evdFold(), opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      try { evd.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 340, pseudoElement: '::backdrop', fill: 'forwards' }); } catch { /* no ::backdrop animation */ }
      evdAnim.finished.then(back, () => {});
    }
    evd.addEventListener('cancel', e => { e.preventDefault(); closeEval(); });
    evd.addEventListener('click', e => { if (e.target === evd || e.target.closest('[data-evd-close]')) closeEval(); });
    page.addEventListener('click', e => { const t = e.target.closest('[data-act="eval-open"]'); if (t) openEval(t); });

    /* Use case highlight stories open like a use case in the radar: the story's planet large on the left, its card on the right */
    const story = document.createElement('dialog');
    story.className = 'hl-sv'; story.setAttribute('aria-labelledby', 'hl-story-title'); document.body.append(story);
    let storyFrom = null, storyAt = 0;
    /* The radar's connector, reused as is (its classes and animations live in styles.css): from the glowing dot on the
       planet's orbit ring, a level line runs to the content's edge, splits into two curves, and lines run up and down that
       edge and fade out. It draws itself in, then a pulse of light travels along it and ripples keep pulsing from the dot. */
    const SVG = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs) => { const n = document.createElementNS(SVG, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    function drawStoryCurve() { if (!storyFlying) drawCurveIn(story); }
    function drawCurveIn(dlg) {
      if (!dlg.open) return;
      dlg.querySelector('.hl-sv-curve')?.remove();
      const ring = dlg.querySelector('.hl-sv-ring'), main = dlg.querySelector('.hl-sv-main');
      if (!ring || !main || innerWidth <= 900) return;
      // Layout positions (not the on-screen boxes), so the opening animations of the ring and the content don't throw them off.
      const pos = n => { let x = 0, y = 0; for (let o = n; o && o !== dlg; o = o.offsetParent) { x += o.offsetLeft; y += o.offsetTop; } return { x, y }; };
      const rp = pos(ring), mp = pos(main);
      const mb = { left: mp.x, top: mp.y, bottom: mp.y + main.offsetHeight };
      const a = { x: rp.x + ring.offsetWidth, y: rp.y + ring.offsetHeight / 2 }, bx = mb.left + 4, r = 46;
      const link = svgEl('svg', { class: 'curve-link card-curve hl-sv-curve', 'aria-hidden': 'true' });
      const defs = svgEl('defs', {});
      [['up', a.y - r, mb.top + 34], ['down', a.y + r, mb.bottom - 34]].forEach(([dir, from, to]) => {
        const grad = svgEl('linearGradient', { id: `hl-tail-${dir}`, gradientUnits: 'userSpaceOnUse', x1: bx, x2: bx, y1: from, y2: to });
        [['0', '1'], ['1', '0']].forEach(([offset, opacity]) => { const stop = svgEl('stop', { offset, 'stop-opacity': opacity }); stop.style.stopColor = 'var(--page-primary-button)'; grad.append(stop); });
        defs.append(grad);
      });
      link.append(defs);
      const d = `M${a.x} ${a.y} L${bx - r} ${a.y} Q${bx} ${a.y} ${bx} ${a.y - r} M${bx - r} ${a.y} Q${bx} ${a.y} ${bx} ${a.y + r}`;
      ['curve-base', 'curve-pulse', 'curve-pulse-head'].forEach(cls => link.append(svgEl('path', { class: cls, pathLength: '1000', d })));
      link.append(svgEl('circle', { class: 'curve-dot is-start', cx: a.x, cy: a.y, r: 7 }), svgEl('circle', { class: 'curve-dot is-end', cx: bx - r, cy: a.y, r: 4 }));
      [['up', a.y - r, mb.top + 34], ['down', a.y + r, mb.bottom - 34]].forEach(([dir, from, to]) =>
        link.append(svgEl('path', { class: `curve-tail is-${dir}`, pathLength: '1000', stroke: `url(#hl-tail-${dir})`, d: `M${bx} ${from} L${bx} ${to}` })));
      [0, 1, 2].forEach(k => { const ring = svgEl('circle', { class: 'curve-ripple', cx: a.x, cy: a.y, r: 7 }); ring.style.animationDelay = `${k * .8}s`; link.append(ring); });
      dlg.append(link);
      void link.getBoundingClientRect(); link.classList.add('is-live');
    }
    addEventListener('resize', () => { if (story.open) drawStoryCurve(); if (evd?.open) { drawCurveIn(evd); drawFunnelLinks(); } });
    const showStory = i => { storyAt = (i + STORIES.length) % STORIES.length; story.innerHTML = storyPage(STORIES[storyAt], storyAt); story.classList.toggle('is-discovery', STORIES[storyAt].status === 'In discovery'); paintIcons(story); requestAnimationFrame(drawStoryCurve); };
    // The planet flies between its row in the list and the story, like a use case in the radar.
    const rowPlanet = () => page.querySelector(`.hl-ul-row[data-story="${STORIES[storyAt].id}"] .hl-pl`);
    const visible = r => r && r.width && r.bottom > 0 && r.top < innerHeight;
    let storyFlying = false;
    const fly = (ring, fromRect, out) => {
      const to = ring.getBoundingClientRect(), dx = fromRect.left + fromRect.width / 2 - (to.left + to.width / 2), dy = fromRect.top + fromRect.height / 2 - (to.top + to.height / 2);
      const away = { transform: `translate(${dx}px, ${dy}px) scale(${fromRect.width / to.width})` }, home = { transform: 'none' };
      return ring.animate(out ? [home, away] : [away, home], out ? { duration: 680, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' } : { duration: 820, easing: 'cubic-bezier(.22,1,.36,1)' });
    };
    const fade = (node, show, opts) => node?.animate(show ? [{ opacity: 0, translate: '24px 0' }, { opacity: 1, translate: '0 0' }] : [{ opacity: 1 }, { opacity: 0 }], { fill: 'both', ...opts });
    const backdrop = (show, duration) => { try { story.animate(show ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], { duration, pseudoElement: '::backdrop', fill: 'forwards' }); } catch { /* no ::backdrop animation */ } };
    function openStoryFlight() {
      const src = rowPlanet(), ring = story.querySelector('.hl-sv-ring'), from = src?.getBoundingClientRect();
      backdrop(true, 360);
      if (reduced() || !ring || !visible(from)) return;
      storyFlying = true; src.style.visibility = 'hidden';
      story.querySelector('.hl-sv-curve')?.remove();
      fade(story.querySelector('.hl-sv-main'), true, { duration: 520, delay: 260, easing: 'cubic-bezier(.22,1,.36,1)' });
      fade(story.querySelector('.hl-sv-side-title'), true, { duration: 420, delay: 520, easing: 'ease-out' });
      fade(story.querySelector('.hl-sv-side-tag'), true, { duration: 420, delay: 580, easing: 'ease-out' });
      fly(ring, from, false).finished.then(() => { storyFlying = false; drawStoryCurve(); }, () => { storyFlying = false; });
    }
    const closeStory = () => {
      if (!story.open || story.classList.contains('is-closing')) return;
      story.classList.add('is-closing');
      const src = rowPlanet(), ring = story.querySelector('.hl-sv-ring'), to = src?.getBoundingClientRect();
      const done = () => { story.classList.remove('is-closing'); story.getAnimations({ subtree: true }).forEach(a => a.cancel()); story.close();
        page.querySelectorAll('.hl-ul-row .hl-pl').forEach(n => { n.style.visibility = ''; }); if (storyFrom?.isConnected) storyFrom.focus({ preventScroll: true }); };
      if (reduced() || !ring || !visible(to)) { done(); return; }
      src.style.visibility = 'hidden';
      story.querySelector('.hl-sv-curve')?.remove();
      story.querySelectorAll('.hl-sv-main, .hl-sv-side-title, .hl-sv-side-tag, .hl-sv-close').forEach(n => fade(n, false, { duration: 220, easing: 'ease-in' }));
      backdrop(false, 680);
      fly(ring, to, true).finished.then(done, done);
    };
    story.addEventListener('cancel', e => { e.preventDefault(); closeStory(); });
    story.addEventListener('click', e => {
      const step = e.target.closest('[data-story-step]');
      if (step) { const d = step.dataset.storyStep; showStory(storyAt + +d); story.querySelector(`[data-story-step="${d}"]`)?.focus(); return; }
      if (e.target === story || e.target.closest('[data-story-close]')) closeStory(); });
    story.addEventListener('keydown', e => { if (e.key === 'ArrowRight') showStory(storyAt + 1); else if (e.key === 'ArrowLeft') showStory(storyAt - 1); });
    page.addEventListener('click', e => {
      const t = e.target.closest('[data-act="story"]'); if (!t) return;
      const i = STORIES.findIndex(x => x.id === t.dataset.story); if (i < 0) return;
      storyFrom = t; showStory(i); story.showModal(); story.querySelector('[data-story-close]')?.focus({ preventScroll: true }); openStoryFlight();
    });
    story.addEventListener('click', e => {
      const tb = e.target.closest('[data-story-tab]'); if (!tb) return;
      story.querySelectorAll('[data-story-tab]').forEach(b => b.toggleAttribute('aria-current', b === tb));
      story.querySelector(`#${tb.dataset.storyTab}`)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    });

    /* Foresight Report flipbook: a two-page spread on wide screens, one page on phones. The right-hand page turns over
       onto the next spread like paper; the buttons and the arrow keys turn pages. */
    const book = document.createElement('dialog');
    book.className = 'hl-fb'; book.setAttribute('aria-labelledby', 'hl-fb-title');
    book.innerHTML = `
      <div class="hl-fb-top">
        <p id="hl-fb-title" class="hl-fb-name">${REPORTS[0].title}<span class="hl-fb-count" aria-live="polite"></span></p>
        <button type="button" class="hl-fb-btn" data-fb="close" aria-label="Close the report">${ic('x')}</button>
      </div>
      <div class="hl-fb-stage">
        <button type="button" class="hl-fb-arrow is-prev" data-fb="prev" aria-label="Previous page">${ic('chevron-left')}</button>
        <div class="hl-fb-spread"></div>
        <button type="button" class="hl-fb-arrow is-next" data-fb="next" aria-label="Next page">${ic('chevron-right')}</button>
      </div>
      <div class="hl-fb-thumbs" id="hl-fb-thumbs" hidden></div>
      <div class="hl-fb-bar" role="toolbar" aria-label="Report tools">
        <button type="button" class="hl-fb-tool" data-fb="first" aria-label="First page" data-tip="First page">${ic('chevrons-left')}</button>
        <button type="button" class="hl-fb-tool" data-fb="toc" aria-label="Contents" data-tip="Contents">${ic('list')}</button>
        <button type="button" class="hl-fb-tool" data-fb="thumbs" aria-label="All pages" data-tip="All pages" aria-expanded="false" aria-controls="hl-fb-thumbs">${ic('layout-grid')}</button>
        <i aria-hidden="true"></i>
        <button type="button" class="hl-fb-tool" data-fb="zoom" aria-label="Zoom in" data-tip="Zoom" aria-pressed="false">${ic('zoom-in')}</button>
        <button type="button" class="hl-fb-tool" data-fb="full" aria-label="Full screen" data-tip="Full screen">${ic('maximize')}</button>
        <a class="hl-fb-tool" href="assets/reports/foresight-facility-management-edition-01.pdf" download aria-label="Download PDF" data-tip="Download PDF">${ic('download')}</a>
        <i aria-hidden="true"></i>
        <button type="button" class="hl-fb-tool" data-fb="last" aria-label="Last page" data-tip="Last page">${ic('chevrons-right')}</button>
      </div>`;
    document.body.append(book); paintIcons(book);
    let pages = [], at = 0, turning = false, bookFrom = null, shownFirst = 0, swipeX = null, swiped = 0;
    const wideBook = () => innerWidth > 860;
    const spreads = () => {
      if (!wideBook()) return pages.map((_, i) => [i]);
      const out = [[0]]; let i = 1;
      for (; i < pages.length - 1; i += 2) out.push([i, i + 1]);
      if (i === pages.length - 1) out.push([i]);
      return out;
    };
    // where each page of a spread sits: the cover alone on the right, the back page alone on the left
    const sidesOf = sp => !wideBook() ? [sp[0]] : sp.length === 2 ? sp : sp[0] === 0 ? [null, 0] : [sp[0], null];
    // the page is the size container; its content box (hl-fb-in) is laid out in page widths (cqw)
    const pageHtml = i => i == null ? '' : `<div class="hl-fb-page${i === 0 ? ' is-cover' : ''}${i % 2 ? ' is-odd' : ''}"><div class="hl-fb-in">${pages[i]}</div>${i ? `<span class="hl-fb-folio"><b>${String(i).padStart(2, '0')}</b>Tech Incubation Hub</span>` : ''}</div>`;
    const fbSlots = sides => sides.map((i, k) => `<div class="hl-fb-slot ${sides.length === 1 ? 'is-single' : k ? 'is-right' : 'is-left'}">${pageHtml(i)}</div>`).join('');
    const spreadEl = book.querySelector('.hl-fb-spread');
    // cover alone sits on the right half, the back page on the left: shift the book so a closed book is centred
    const shiftFor = sides => !wideBook() || sides.length < 2 ? '' : sides[0] == null ? 'is-shut-front' : sides[1] == null ? 'is-shut-back' : '';
    const setShift = sides => { spreadEl.classList.remove('is-shut-front', 'is-shut-back'); const c = shiftFor(sides); if (c) spreadEl.classList.add(c); };
    function renderBook() {
      const all = spreads(), sides = sidesOf(all[at]);
      spreadEl.classList.toggle('is-wide', wideBook());
      spreadEl.innerHTML = fbSlots(sides); paintIcons(spreadEl); setShift(sides);
      book.querySelector('[data-fb="prev"]').disabled = at === 0;
      book.querySelector('[data-fb="next"]').disabled = at === all.length - 1;
      const real = sides.filter(i => i != null); shownFirst = real[0];
      book.querySelectorAll('[data-fb-go]').forEach(t => { const on = real.includes(+t.dataset.fbGo); t.toggleAttribute('aria-current', on); if (on && !t.closest('[hidden]')) t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
      book.querySelector('.hl-fb-count').textContent = real[0] === 0 ? 'Cover' : `${real.length > 1 ? "Pages" : "Page"} ${real.join("–")} of ${pages.length - 1}`;
    }
    function turn(d) {
      const all = spreads(), to = at + d;
      if (turning || to < 0 || to >= all.length) return;
      if (reduced()) { at = to; renderBook(); return; }
      turning = true;
      if (!wideBook()) {
        spreadEl.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-d * 28}px)` }], { duration: 150, easing: 'ease-in' }).finished.then(() => {
          at = to; renderBook();
          spreadEl.animate([{ opacity: 0, transform: `translateX(${d * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' }).finished.then(() => { turning = false; });
        });
        return;
      }
      const cur = sidesOf(all[at]), nxt = sidesOf(all[to]);
      // underneath: the page that stays put and the page being uncovered; on top: the leaf that turns
      const under = d > 0 ? [cur[0], nxt[1]] : [nxt[0], cur[1]];
      const front = d > 0 ? cur[1] : cur[0], back = d > 0 ? nxt[0] : nxt[1];
      spreadEl.innerHTML = fbSlots(under) + `<div class="hl-fb-leaf ${d > 0 ? 'is-right' : 'is-left'}"><div class="hl-fb-face is-front">${pageHtml(front)}</div><div class="hl-fb-face is-back">${pageHtml(back)}</div></div>`;
      paintIcons(spreadEl);
      const leaf = spreadEl.querySelector('.hl-fb-leaf');
      setShift(nxt);
      leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${d > 0 ? -180 : 180}deg)` }], { duration: 820, easing: 'cubic-bezier(.45,.05,.2,1)' })
        .finished.then(() => { at = to; renderBook(); turning = false; });
      leaf.querySelectorAll('.hl-fb-face').forEach(f => f.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(.78)', offset: .5 }, { filter: 'brightness(1)' }], { duration: 820 }));
    }
    // jump straight to a page from the thumbnails
    function goTo(i) {
      const to = Math.max(0, spreads().findIndex(sp => sp.includes(i)));
      if (to === at || turning) return;  // already there
      if (reduced()) { at = to; renderBook(); return; }
      spreadEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140 }).finished.then(() => { at = to; renderBook(); spreadEl.animate([{ opacity: 0, transform: 'scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' }); });
    }
    const thumbsEl = book.querySelector('.hl-fb-thumbs');
    function toggleThumbs(force) {
      const open = force ?? thumbsEl.hidden, btn = book.querySelector('[data-fb="thumbs"]');
      thumbsEl.hidden = !open; btn.setAttribute('aria-expanded', open); book.classList.toggle('is-thumbs', open);
      if (open) { book.querySelector('[data-fb-go][aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    }
    function openBook(from) {
      bookFrom = from; pages = reportPages(); at = 0; turning = false;
      thumbsEl.innerHTML = pages.map((pg, i) => `<button type="button" class="hl-fb-thumb" data-fb-go="${i}" aria-label="${i ? `Page ${i}` : 'Cover'}"><span class="hl-fb-mini${i === 0 ? ' is-cover' : ''}" aria-hidden="true"><span class="hl-fb-in">${pg.replace(/<(\/?)(?:button|a)\b[^>]*>/g, '<$1span>')}</span></span><span class="hl-fb-thumb-n">${i || 'Cover'}</span></button>`).join('');
      paintIcons(thumbsEl); toggleThumbs(false); renderBook();
      book.showModal();
      if (!reduced()) {
        book.animate([{ opacity: 0, transform: 'translateY(18px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' });
        try { book.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, pseudoElement: '::backdrop' }); } catch { /* no ::backdrop animation */ }
      }
      book.querySelector('[data-fb="next"]').focus();
    }
    function closeBook() {
      if (!book.open) return;
      const done = () => { book.classList.remove('is-zoom'); if (document.fullscreenElement) document.exitFullscreen?.(); book.close(); if (bookFrom?.isConnected) bookFrom.focus(); };
      if (reduced()) { done(); return; }
      book.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(12px) scale(.98)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).finished.then(() => { done(); book.getAnimations().forEach(a => a.cancel()); });
    }
    book.addEventListener('cancel', e => { e.preventDefault(); closeBook(); });
    book.addEventListener('click', e => {
      if (e.target === book) { closeBook(); return; }
      const go = e.target.closest('[data-fb-go]'); if (go) { goTo(+go.dataset.fbGo); return; }
      const b = e.target.closest('[data-fb]')?.dataset.fb;
      if (b === 'radar' || b === 'contact') { const to = b; book.close(); book.getAnimations().forEach(a => a.cancel()); if (to === 'radar') setTab('tech-radar', { focus: true }); else scrollTo('contact'); return; }
      if (b === 'close') closeBook(); else if (b === 'next') turn(1); else if (b === 'prev') turn(-1); else if (b === 'thumbs') toggleThumbs();
      else if (b === 'first') goTo(0); else if (b === 'last') goTo(pages.length - 1); else if (b === 'toc') goTo(2);
      else if (b === 'zoom') { const on = !book.classList.contains('is-zoom'); book.classList.toggle('is-zoom', on); const t = book.querySelector('[data-fb="zoom"]'); t.setAttribute('aria-pressed', on); t.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in'); t.innerHTML = ic(on ? 'zoom-out' : 'zoom-in'); paintIcons(t); }
      else if (b === 'full') { if (document.fullscreenElement) document.exitFullscreen?.(); else book.requestFullscreen?.().catch(() => {}); }
      else if (!b && e.target.closest('.hl-fb-spread') && Date.now() - swiped > 400) {
        // tap a page to turn it: the right-hand side goes forward, the left-hand side goes back
        const r = spreadEl.getBoundingClientRect(); turn(e.clientX > r.left + r.width / 2 ? 1 : -1);
      }
    });
    spreadEl.addEventListener('pointerdown', e => { swipeX = e.pointerType === 'mouse' ? null : e.clientX; });
    spreadEl.addEventListener('pointerup', e => { if (swipeX == null) return; const dx = e.clientX - swipeX; swipeX = null; if (Math.abs(dx) > 40) { swiped = Date.now(); turn(dx < 0 ? 1 : -1); } });
    book.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); } });
    /* Print / PDF: every page on its own sheet, same design. Used to make the downloadable PDF. */
    window.HubLanding.printReport = () => {
      document.querySelector('.hl-fb-print')?.remove();
      pages = reportPages();
      const el = document.createElement('div'); el.className = 'hl-fb hl-fb-print';
      el.innerHTML = pages.map((_, i) => `<section class="hl-fb-print-page is-${i % 2 ? 'odd' : 'even'}">${pageHtml(i)}</section>`).join('');
      document.body.append(el); paintIcons(el); return el.querySelectorAll('img').length;
    };
    addEventListener('resize', () => { if (!book.open || turning) return;
      if (spreadEl.classList.contains('is-wide') === wideBook()) return;
      at = Math.max(0, spreads().findIndex(sp => sp.includes(shownFirst))); renderBook(); });

    $$('[data-panel]').forEach(p => tabIO.observe(p));
    if (tab !== 'discover') { const start = tab; tab = 'discover'; requestAnimationFrame(() => setTab(start, { instant: true })); }
    heroStars(page.querySelector('.hl-stars'), page);
    watchCounts();
    document.body.classList.add('lp-on', 'lp-reading');
    document.documentElement.classList.remove('atlas-landing-boot');
    document.title = window.ATLAS_LANG === 'ar' ? 'الغرير | مركز احتضان التقنيات' : 'Al Ghurair | Tech Incubation Hub';
  }

  /* Hero sky: twinkling stars in three depths that drift against the pointer, and a shooting star every few seconds.
     Drawn above the blue tint and under the earth and moon; it rests while the hero is off screen or the page is hidden. */
  function heroStars(canvas, page) {
    if (!canvas) return;
    const g = canvas.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
    let W = 0, H = 0, stars = [], meteors = [], next = performance.now() + 1500, last = 0, aimX = 0, aimY = 0, px = 0, py = 0, visible = true;
    const rnd = Math.random;
    function size() {
      const r = canvas.getBoundingClientRect(); W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(W * H / 5200);
      stars = Array.from({ length: n }, () => { const d = rnd(); return { x: rnd() * W, y: rnd() * H, d, r: .4 + d * 1.3, f: .6 + rnd() * 2.2, p: rnd() * 6.3,
        c: rnd() < .12 ? '255,226,190' : rnd() < .3 ? '205,220,255' : '255,255,255' }; });
    }
    function meteor() {
      const a = 2.55 + rnd() * .5;
      meteors.push({ x: (.35 + rnd() * .6) * W, y: rnd() * .4 * H, dx: Math.cos(a), dy: Math.sin(a), dist: 260 + rnd() * 320, len: 90 + rnd() * 120, t0: performance.now(), dur: 900 + rnd() * 600 });
    }
    addEventListener('pointermove', e => { aimX = e.clientX / innerWidth * 2 - 1; aimY = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    addEventListener('resize', size);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { root: page }).observe(canvas);
    size();
    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible || document.hidden || page.hidden || now - last < 31) return;
      const dt = Math.min(.05, (now - last) / 1000), t = now / 1000, calm = reduced(); last = now;
      if (!calm) { px += (aimX - px) * (1 - Math.exp(-dt * 3)); py += (aimY - py) * (1 - Math.exp(-dt * 3)); }
      g.clearRect(0, 0, W, H);
      stars.forEach(s => {
        const o = calm ? .7 : .35 + .65 * Math.sin(t * s.f + s.p) ** 2;
        const x = s.x - px * (10 + 40 * s.d), y = s.y - py * (6 + 26 * s.d);
        g.globalAlpha = o * (.45 + .55 * s.d); g.fillStyle = `rgb(${s.c})`; g.beginPath(); g.arc(x, y, s.r, 0, 6.283); g.fill();
      });
      g.globalAlpha = 1;
      if (!calm && now > next) { meteor(); if (rnd() < .2) setTimeout(meteor, 260); next = now + 2800 + rnd() * 3500; }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i], q = (now - m.t0) / m.dur;
        if (q >= 1 || calm) { meteors.splice(i, 1); continue; }
        const e = 1 - (1 - q) ** 2, hx = m.x + m.dx * e * m.dist, hy = m.y + m.dy * e * m.dist, l = m.len * Math.min(1, q * 3) * (1 - q * .4), f = Math.sin(Math.min(1, q * 1.15) * Math.PI);
        const tx = hx - m.dx * l, ty = hy - m.dy * l, lg = g.createLinearGradient(tx, ty, hx, hy);
        lg.addColorStop(0, 'rgba(235,242,255,0)'); lg.addColorStop(1, `rgba(235,242,255,${f.toFixed(3)})`);
        g.strokeStyle = lg; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx, ty); g.lineTo(hx, hy); g.stroke();
        const hg = g.createRadialGradient(hx, hy, 0, hx, hy, 7); hg.addColorStop(0, `rgba(255,255,255,${f.toFixed(3)})`); hg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = hg; g.fillRect(hx - 7, hy - 7, 14, 14);
      }
    }
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(build, 300)); else setTimeout(build, 300);
})();
