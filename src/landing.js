// Shared by the offline CRM and the sign-in service. All sample records stay on this page.
function renderLanding(
  root,
  { home, choose, login, request, web, demo, arrow, appearance },
) {
  document.title = 'AIVI CRM · Sales workspace'
  const mark =
    '<svg viewBox="0 0 32 30" width="32" height="30" aria-hidden="true"><path fill="currentColor" d="M0 27 12 3h7L7 27zM15 17l4-8 11 18h-8l-3-6-3 6h-6z"/></svg>'
  const brand = `<a class="aiviMark" href="${home}">${mark}AIVI</a>`
  const cta = `<a class="inside" href="${choose}">Get started</a>`
  const workspace = (name) =>
    web ? '?product=' + name + '#login' : '/login?product=' + name
  const stories = [
    [
      'Call logs',
      'Every conversation in context',
      'Log the outcome while the call is fresh. The next person who opens the lead can see what you discussed and when to call back.',
    ],
    [
      'Meetings',
      'From a call to a demo',
      'Pick a time on the team calendar, attach a Google Meet link and open it from the meeting.',
    ],
    [
      'CampusOS',
      'College partnerships',
      'Keep placement contacts, pilot decisions and signed agreements together for each campus.',
    ],
    [
      'Revenue',
      'Progress against targets',
      'Compare booked revenue with targets for each team or sales rep.',
    ],
    [
      'Follow-ups',
      'Calls due today',
      'Choose a callback date when a prospect asks for more time. Return to the lead with your last call notes.',
    ],
    [
      'HMW',
      'Startups and agencies',
      'Track HackMyWebsite customers from their first scan through a trial, proposal and sale.',
    ],
    [
      'Pipeline',
      'Every deal by stage',
      'Move leads between stages as the conversation progresses. Each product has its own sales process.',
    ],
  ]
  const photo = [1, 4, 5, 6, 0, 2, 3]
  const links = (items) =>
    items
      .map(([label, target]) =>
        target.startsWith('@')
          ? `<button data-jump="${target.slice(1)}">${label}</button>`
          : `<a href="${target}">${label}</a>`,
      )
      .join('')
  const platform = [
    ['Explore features', '@gallery'],
    ['Desktop & mobile', '@devices'],
    ['Open CRM', choose],
  ]
  const workspaces = [
    ['CampusOS', workspace('CampusOS')],
    ['HackMyWebsite', workspace('HMW')],
  ]
  const menu = (label, items) =>
    `<details><summary>${label}</summary><div>${links(items)}</div></details>`
  const deviceAction = demo
    ? '<a href="#demo-0">Try sample dashboard</a>'
    : `<a href="${login}">Sign in to AIVI</a>`
  root.innerHTML = `<div class="crmEntry front">
    <div class="entryHead">
      ${brand}
      <nav aria-label="Main">${menu('Platform', platform)}${menu('Workspaces', workspaces)}
        <button data-jump="workflow">How it works</button><button data-jump="devices">Live preview</button>
      </nav>
      <div class="headActions">${appearance}<a href="${login}">Sign in</a>${cta}
        <details class="compactNav"><summary aria-label="Menu"></summary><div>${links([...platform, ...workspaces, ['How it works', '@workflow'], ['Request access', request]])}</div></details>
      </div>
    </div>
    <div class="stage">
      <div class="opening">
        <h1>AIVI for sales teams</h1>
        <p>Track leads, book demos and manage follow-ups in one CRM. See how calls turn into revenue across CampusOS and HackMyWebsite.</p>
        <button class="filmLink" data-jump="workflow"><span></span>Take a tour of AIVI CRM <i>3 steps</i></button>
        <div class="workspaceBar">
          <select aria-label="Choose a workspace"><option value="">Select workspace</option><option value="CampusOS">CampusOS</option><option value="HMW">HackMyWebsite</option></select>
          <a href="${choose}">Open workspace ${arrow}</a>
        </div>
      </div>
      <div class="gallery" id="gallery" role="region" aria-label="Explore AIVI CRM" aria-roledescription="carousel">
        <svg width="0" height="0" aria-hidden="true"><defs>
          <clipPath id="wing" clipPathUnits="objectBoundingBox">
            <path d="M0 .145 Q0 .012 .127 .045 L.84 .17 Q1 .195 1 .295 L1 .705 Q1 .805 .84 .83 L.127 .955 Q0 .988 0 .855 Z"/>
          </clipPath>
        </defs></svg>
        <div class="rack">${stories
          .map(
            ([name, caption], i) =>
              `<button class="cover photo${photo[i]}" data-story="${i}" aria-label="${name}" data-slot="${((i + 3) % 7) - 3}">
            <span class="face"><b>${name}</b><span class="caption">${caption}</span><span class="openIcon">Open</span></span>
          </button>`,
          )
          .join('')}</div>
        <div class="rackTools"><button aria-label="Previous feature">${arrow}</button><div class="indices">${stories
          .map(
            ([name], i) =>
              `<button data-index="${i}" aria-label="Show ${name}"></button>`,
          )
          .join(
            '',
          )}</div><button aria-label="Next feature">${arrow}</button></div>
      </div>
      <div class="connections" aria-label="Workspaces and integrations">
        <span><svg viewBox="0 0 24 24"><path d="m2 9 10-6 10 6zm2 11h16M6 11v6m4-6v6m4-6v6m4-6v6"/></svg>CampusOS</span>
        <span><svg viewBox="0 0 24 24"><path d="M12 2 3 6v6q1 6 9 10 8-4 9-10V6zM8 12l3 3 5-6"/></svg>HackMyWebsite</span>
        <span><svg viewBox="0 0 24 24"><rect x="2" y="5" width="13" height="14" rx="3"/><path d="m15 10 7-4v12l-7-4z"/></svg>Google Meet</span>
        <span><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M7 2v5m10-5v5M3 10h18m-13 5h3m3 0h2"/></svg>Google Calendar</span>
      </div>
    </div>
    <section id="workflow" aria-label="How it works">
      <div class="sceneCopy">
        <div class="overline">How it works</div>
        <div class="sceneSteps">${['Call', 'Follow-up', 'Demo'].map((name, i) => `<button data-step="${i}">0${i + 1} &nbsp;${name}</button>`).join('')}</div>
        <div aria-live="polite"><h2></h2><p></p></div>
        <button class="sceneNext"></button>
      </div>
      <div class="tourCard" aria-hidden="true">
        <div class="tourIdentity">${mark} CampusOS <span>Sample lead</span></div>
        <h3>Northstar College</h3>
        <p>Meera Kapoor · Placement head</p>
        <div class="tourTrack"><i></i><i></i><i></i></div>
        <strong></strong><small></small>
      </div>
    </section>
    <section id="devices">
      <div class="overline">Workspace preview</div>
      <h2>Your pipeline, wherever you work.</h2>
      <p>Choose a lead to see the same conversation on desktop and mobile.</p>
      <div class="deviceActions">${deviceAction}<a href="${request}">Request access ${arrow}</a></div>
      ${crmDevices(mark)}
    </section>
    <div class="endLine">${brand}<div>${links([
      ['Workspaces', choose],
      ['Sign in', login],
      ['Request access', request],
    ])}</div><button data-jump="top">Back to top ↑</button></div>
    <dialog class="storyDialog"><button aria-label="Close feature">×</button><div></div></dialog>
  </div>`
  const front = root.querySelector('.front')
  const bar = front.querySelector('.workspaceBar')
  bar.querySelector('select').onchange = (e) => {
    bar.querySelector('a').href = e.target.value
      ? workspace(e.target.value)
      : choose
  }
  const menus = front.querySelectorAll('.entryHead details')
  front.addEventListener('click', (e) => {
    for (const d of menus)
      if (!d.querySelector('summary').contains(e.target)) d.open = false
  })
  front.onkeydown = (e) => {
    if (e.key === 'Escape')
      for (const d of menus)
        if (d.open) {
          d.open = false
          d.querySelector('summary').focus()
        }
  }
  const head = front.querySelector('.entryHead')
  const observer = new IntersectionObserver(([entry]) => {
    if (!front.isConnected) return observer.disconnect()
    head.classList.toggle('filled', !entry.isIntersecting)
  })
  observer.observe(front.querySelector('.opening'))
  const tour = front.querySelector('#workflow')
  const steps = [
    [
      'Pick up where you left off.',
      'Before you call, review the last conversation. Save the outcome and any questions on the same lead.',
      'Schedule a follow-up',
    ],
    [
      'Call back at the right time.',
      'When a college asks you to check in next month, move it to Follow up later and choose the date. It’ll appear in your callback list.',
      'Book a demo',
    ],
    [
      'Bring the team to the demo.',
      'Find an open slot, schedule the meeting and add a Meet link. The team can see the booking on the calendar.',
      'Explore the workspace',
    ],
  ]
  const next = tour.querySelector('.sceneNext')
  const tabs = tour.querySelectorAll('[data-step]')
  function step(n) {
    tabs.forEach((el, i) => el.setAttribute('aria-pressed', String(i === n)))
    const [heading, body, label] = steps[n]
    tour.querySelector('h2').textContent = heading
    tour.querySelector('p').textContent = body
    const card = tour.querySelector('.tourCard')
    card.querySelector('strong').textContent = [
      'Call logged',
      'Follow up later',
      'Demo scheduled',
    ][n]
    card.querySelector('small').textContent = [
      'Asked to reconnect after placement week.',
      'Callback · 18 Feb, 2:30 PM',
      'Faculty walkthrough · 20 Feb, 11:00 AM',
    ][n]
    card
      .querySelectorAll('i')
      .forEach((dot, i) => dot.classList.toggle('done', i <= n))
    next.innerHTML = label + arrow
    next.onclick = () =>
      n < steps.length - 1
        ? step(n + 1)
        : head.querySelector('[data-jump="devices"]').click()
  }
  tabs.forEach((el, i) => (el.onclick = () => step(i)))
  step(0)
  setupGallery(front, stories, photo, cta)
  bindCrmDevices(front)
}

function setupGallery(root, stories, photo, cta) {
  const rack = root.querySelector('.gallery')
  const cards = [...rack.querySelectorAll('.cover')]
  const dots = [...root.querySelectorAll('[data-index]')]
  const modal = root.querySelector('.storyDialog')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let focus = 0,
    origin = null,
    dragged = false
  function show(n) {
    focus = (n + cards.length) % cards.length
    cards.forEach((el, i) => {
      const slot = ((i - focus + 10) % 7) - 3
      el.dataset.slot = slot
      el.tabIndex = slot ? -1 : 0
      dots[i].setAttribute('aria-pressed', String(!slot))
    })
  }
  show(0)
  root
    .querySelectorAll('.rackTools>button')
    .forEach((el, i) => (el.onclick = () => show(focus + (i ? 1 : -1))))
  dots.forEach((el, i) => (el.onclick = () => show(i)))
  rack.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
    e.preventDefault()
    show(focus + (e.key === 'ArrowLeft' ? -1 : 1))
    cards[focus].focus({ preventScroll: true })
  }
  rack.onpointerdown = (e) => {
    origin = e.clientX
    dragged = false
  }
  rack.onpointerup = (e) => {
    if (origin === null) return
    const dx = e.clientX - origin
    if (Math.abs(dx) > 34) {
      show(focus + (dx > 0 ? -1 : 1))
      dragged = true
    }
    origin = null
  }
  rack.onpointercancel = () => {
    origin = null
  }
  cards.forEach(
    (el, i) =>
      (el.onclick = (e) => {
        if (dragged && e.detail) return
        if (focus !== i) return show(i)
        const [category, caption, body] = stories[i]
        modal.setAttribute('aria-label', category)
        modal.querySelector('div').innerHTML =
          `<div class="storyPhoto photo${photo[i]}"></div><section><small>${category}</small><h2>${caption}</h2><p>${body}</p>${cta}</section>`
        modal.showModal()
      }),
  )
  modal.querySelector('button').onclick = () => modal.close()
  modal.onclick = (e) => {
    if (e.target === modal) modal.close()
  }
  for (const btn of root.querySelectorAll('[data-jump]'))
    btn.onclick = () =>
      root
        .querySelector(
          btn.dataset.jump === 'top' ? '.stage' : '#' + btn.dataset.jump,
        )
        .scrollIntoView({
          behavior: reduced.matches ? 'instant' : 'smooth',
          block: btn.dataset.jump === 'gallery' ? 'center' : 'start',
        })
}

function crmDevices(mark) {
  return `<div class="deviceStage">
    <div class="desktopShell">
      <div class="screen">
        <div class="rail">
          <div class="lights"><i></i><i></i><i></i></div>
          <strong>${mark} AIVI CRM</strong>
          <span>CampusOS</span>
          <div class="railLabel">My leads</div>
          <div class="leadList"></div>
          <div class="rep"><b>RS</b> Riya Sharma</div>
        </div>
        <div class="deskView" aria-live="polite"></div>
        <div class="deskSide"></div>
      </div>
    </div>
    <div class="phoneShell">
      <div class="handset">
        <div class="statusBar">9:41 <span></span><svg viewBox="0 0 34 11" fill="currentColor"><path d="M0 7h2v3H0zm3-2h2v5H3zm3-2h2v7H6zm3-2h2v9H9zM15 2h16v8H15zm17 2h1v4h-1z"/></svg></div>
        <div class="phoneView"></div>
        <button class="nextRecord">Next lead &nbsp; →</button>
      </div>
    </div>
  </div>`
}

function bindCrmDevices(front) {
  const leads = [
    [
      'Northstar College',
      'Meera Kapoor',
      'MK',
      'Placement head',
      'Follow-up call',
      'Today, 2:30 PM',
      'Asked for a walkthrough of the placement dashboard with the faculty team.',
      'Confirm a time for the faculty demo.',
      'Yesterday, 4:15 PM',
    ],
    [
      'Oakridge Institute',
      'Aditya Verma',
      'AV',
      'Director',
      'Demo scheduled',
      'Tomorrow, 11 AM',
      'The director confirmed a demo for the placement team. They want to see student reports.',
      'Present the reporting dashboard.',
      'Today, 9:30 AM',
    ],
    [
      'Meridian University',
      'Sana Ali',
      'SA',
      'Campus coordinator',
      'MOU sent',
      'Fri, 10:15 AM',
      'Shared the revised agreement. The principal will review it with the department heads.',
      'Check in on the agreement.',
      'Today, 11:00 AM',
    ],
  ]
  const find = (name) => front.querySelector('.' + name)
  const list = find('leadList')
  list.innerHTML = leads
    .map(
      ([org, name, initials], i) =>
        `<button data-lead="${i}"><b>${initials}</b><span>${org}<small>${name}</small></span></button>`,
    )
    .join('')
  const buttons = list.querySelectorAll('button')
  function display(i) {
    const [org, name, initials, role, stage, time, note, task, last] = leads[i]
    buttons.forEach((el, k) => el.setAttribute('aria-pressed', String(k === i)))
    const contact = `<div class="person"><b>${initials}</b><div>${name}<small>${role}</small></div></div>`
    const item = `<div class="nextItem"><small>Next activity</small><strong>${time}</strong>${task}</div>`
    const status = `<span class="dealStatus">${stage}</span>`
    find('deskView').innerHTML = `
      <div class="deskTitle">Pipeline &nbsp; / &nbsp; <strong>${org}</strong></div>
      <div class="dealBody"><h3>${org}</h3>${contact}
      <div class="recordTabs">Activity <span>Notes</span><span>Meetings</span></div>
      <div class="recordEvent"><strong>Call logged</strong><small>${last}</small><p>${note}</p></div>
      <div class="recordEvent"><strong>Lead assigned</strong><p>Riya Sharma · CampusOS</p></div></div>`
    find('deskSide').innerHTML =
      `<div class="deskTitle"><strong>Lead details</strong></div>
      <div class="dealBody"><small>Stage</small>${status}<small>Owner</small><strong>Riya Sharma</strong>${item}</div>`
    find('phoneView').innerHTML =
      `<small>CampusOS &nbsp; / &nbsp; My leads</small>
      <h3>${org}</h3>${status}${contact}${item}<small>Last call</small><p>${note}</p>`
    find('nextRecord').onclick = () => display((i + 1) % leads.length)
  }
  buttons.forEach((el, i) => (el.onclick = () => display(i)))
  display(0)
}
