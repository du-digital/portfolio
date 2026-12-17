const PROJECTS = [
  {
    id: 'visit-prep',
    name: 'Visit-Prep',
    color: '#4f6b55',
    tint: '#e3e8e2',
    type: 'Mobile-first app',
    field: 'Healthcare',
    desc: 'Helps immigrants and international visitors prepare for U.S. doctor visits in their own language.',
    cover: 'visit-prep-mobile-home.webp',
    shots: [
      { src: 'visit-prep-mobile-home.webp', w: 915, h: 1866, alt: 'Visit-Prep mobile home screen: greeting, next visit card with prep kit progress 4 of 5, and links to learn how U.S. healthcare works' },
      { src: 'visit-prep-web-start.webp', w: 1188, h: 769, alt: 'Visit-Prep web version on a laptop: chat preview on the left and language and visit-type choices on the right' },
      { src: 'visit-prep-reviewer-dashboard.webp', w: 1188, h: 769, alt: 'Visit-Prep reviewer dashboard on a laptop: review queue with counts, language filters and flagged AI answers' }
    ],
    protos: [
      { label: 'Mobile', url: 'https://www.figma.com/proto/85Km9KWh4wCLwdgJfkvm2R/ai-health-prep?node-id=7-372&p=f&viewport=77%2C143%2C0.17&t=jRspkSpsY7wKfGDF-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=7%3A372&show-proto-sidebar=1&page-id=0%3A1' },
      { label: 'Web', url: 'https://www.figma.com/proto/85Km9KWh4wCLwdgJfkvm2R/ai-health-prep?node-id=102-383&p=f&viewport=117%2C311%2C0.07&t=q5K6wLDblVYwPNHw-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=102%3A383&page-id=102%3A381' },
      { label: 'Reviewer', url: 'https://www.figma.com/proto/85Km9KWh4wCLwdgJfkvm2R/ai-health-prep?node-id=11-197&p=f&viewport=126%2C496%2C0.31&t=d4zf8LY4fjg1vYVk-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=11%3A197&page-id=4%3A3' }
    ],
    figma: 'https://www.figma.com/design/85Km9KWh4wCLwdgJfkvm2R',
    oneLiner: 'People describe symptoms in Russian, Kyrgyz or Spanish and walk into a U.S. clinic with an English prep kit, every line shown next to its translation.',
    meta: ['Research + UX/UI', 'Concept, 2026', '4 languages'],
    platforms: ['Mobile', 'Web', 'Dashboard'],
    problem: 'Many immigrants know exactly what is wrong but lose the details at the front desk: when the fever started, which medicine they gave and when, what they wanted to ask. AI chat could help, but its health answers are not equally good in every language.',
    questions: [
      'Does AI give equally complete health answers in English, Russian and Kyrgyz?',
      'What do people need to have ready before a visit, and what do they forget?',
      "How do you show an AI answer is safe to trust when someone can't check the English source?"
    ],
    decisions: [
      ['Every line in two languages', "The prep kit shows the user's language and the English line together, so the clinician and the patient read the same thing."],
      ['A reviewer dashboard behind the chat', 'Clinicians compare each answer across languages. The app flags missing key points, so a gap in Kyrgyz is caught before anyone reads it.'],
      ['Hard stop on red-flag symptoms', "The app never diagnoses or suggests doses. Red-flag symptoms stop the chat and show 911 steps in the user's language."],
      ['Fonts that carry Kyrgyz letters', 'Noto Sans and Noto Serif cover Cyrillic, ң, ө, ү and Spanish accents. Body text is large, and all 696 text layers pass WCAG AA.']
    ],
    stats: [['17', 'participant screens'], ['3', 'reviewer pages'], ['4', 'languages'], ['696', 'text layers pass AA']]
  },
  {
    id: 'fleetwise',
    name: 'Fleetwise',
    color: '#45506e',
    tint: '#e3e5ec',
    type: 'SaaS',
    field: 'Logistics',
    desc: "Runs a small trucking company's back office: trucks, driver documents, inspections, pay and profit.",
    cover: 'fleetwise-admin-truck-page.webp',
    shots: [
      { src: 'fleetwise-driver-app-home.webp', w: 915, h: 1866, alt: 'Fleetwise driver app home on a phone: assigned truck Unit 108, a medical certificate expiry warning, quick actions for pre-trip inspection, reporting a problem and uploads, and a task list' },
      { src: 'fleetwise-admin-truck-page.webp', w: 1188, h: 769, alt: 'Fleetwise admin web app on a laptop: Unit 108 truck page with vehicle passport, November performance showing a $2,140 loss explained by a repair invoice, and recent activity' }
    ],
    protos: [
      { label: 'Driver app', url: 'https://www.figma.com/proto/0Fd662bHL0xqYzGpEGJyGr/truck?node-id=9-750&p=f&viewport=188%2C411%2C0.32&t=QHMsqUoazuDM4BeI-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=9%3A750&page-id=55%3A4980' },
      { label: 'Admin web', url: 'https://www.figma.com/proto/0Fd662bHL0xqYzGpEGJyGr/truck?node-id=4-2&p=f&viewport=271%2C334%2C0.08&t=IKoRNrjUJYDCkVDu-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=4%3A2&show-proto-sidebar=1&page-id=0%3A1' }
    ],
    figma: 'https://www.figma.com/design/0Fd662bHL0xqYzGpEGJyGr',
    oneLiner: 'An admin web app for fleet owners and a phone app for drivers: trucks, documents, inspections, pay and profit in one place, with AI that reads paperwork but never saves anything on its own.',
    meta: ['UX/UI', 'Prototype, 2026', 'Formerly Fancy SH'],
    platforms: ['Web', 'Mobile'],
    problem: "Small fleets run on spreadsheets, paper receipts and phone calls. Owners can't see which truck loses money, and expired driver documents surface only when an inspector finds them.",
    questions: [
      'Which question does an owner ask most often, and how many clicks does it take today?',
      'What does a driver actually do on the phone during a shift, with gloves on and bad signal?',
      'Where would an AI mistake cost real money, and how do we keep a human in the loop?'
    ],
    decisions: [
      ['AI proposes, people approve', 'Fields read from a scanned CDL stay marked "unverified". Nothing is saved to a driver\'s profile until someone confirms.'],
      ['Explain the number, not just show it', '"Unit 108 lost $2,140" comes with the reason: one $6,420 repair invoice. Profit figures are calculated by the finance engine, not estimated by AI.'],
      ['"Missing" is not "none"', "When the AI can't read an endorsement, it says so and asks for a check, instead of leaving a confident blank."],
      ['A driver app with big targets', 'Home, tasks, pre-trip inspection with signature, documents and pay, built for one-handed use at 390 px.']
    ],
    stats: [['2', 'apps, admin + driver'], ['11', 'driver screens'], ['20+', 'forms, menus, panels'], ['15', 'auto-dismiss messages']]
  },
  {
    id: 'nova-kitchen',
    name: 'Nova Kitchen',
    color: '#8a4b36',
    tint: '#efe4de',
    type: 'SaaS',
    field: 'Hospitality',
    desc: 'Tracks stock, supplier receipts, recipe costs and guest loyalty for a restaurant group.',
    cover: 'nova-kitchen-admin-dashboard.webp',
    shots: [
      { src: 'nova-kitchen-admin-dashboard.webp', w: 1188, h: 769, alt: 'Nova Kitchen admin dashboard on a laptop: revenue, food cost, inventory value and loyalty members, alerts for low stock, receipts waiting for review and dishes above the food cost target, a 14-day revenue chart and a low stock list' }
    ],
    protos: [
      { label: 'Web app', url: 'https://www.figma.com/proto/D9dHDbu8CvwvflEbzVU2TQ/Restaurant-Saas-Dashboard?node-id=6-3&p=f&viewport=132%2C143%2C0.23&t=cI7722TYz5FRUrIP-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=6%3A3&show-proto-sidebar=1&page-id=0%3A1' }
    ],
    figma: 'https://www.figma.com/design/D9dHDbu8CvwvflEbzVU2TQ',
    oneLiner: 'Stock, supplier receipts, recipe costs and guest loyalty in one tool for a restaurant group with several locations. Built from scratch.',
    meta: ['UX/UI', 'From scratch, 2026', 'Geist + Tailwind tokens'],
    platforms: ['Web', 'Mobile'],
    problem: 'Managers type supplier receipts in by hand, so stock and recipe costs are always a few days behind. When the price of salmon goes up, nobody knows which dishes stopped making money.',
    questions: [
      'Who touches a receipt, from the delivery door to the books?',
      'What does each role (admin, operations, marketing, finance, staff) need to see first thing in the morning?',
      'How much should the system read automatically before a person must check it?'
    ],
    decisions: [
      ['Upload, check, approve', 'A manager uploads a receipt, sees what was read line by line, and approves. Approving updates stock and recipe costs in one step.'],
      ['Tell people what will change', 'Before approving, the screen says "adds 6 lines to Downtown stock and updates the cost of 7 dishes".'],
      ['One dashboard per role', 'A role menu in the top bar switches between five team views, so each sidebar only shows what that team uses.'],
      ['Numbers that match everywhere', 'The same figure on a dashboard, a drawer and a report is the same number. All 6,134 text layers pass WCAG AA.']
    ],
    stats: [['5', 'role dashboards'], ['30+', 'screens, drawers, modals'], ['3', 'mobile views'], ['6,134', 'text layers pass AA']]
  },
  {
    id: 'mira',
    name: 'MIRA',
    color: '#665a7e',
    tint: '#e8e4ee',
    type: 'Mobile-first app',
    field: 'Beauty e-commerce',
    desc: 'Recommends skincare based on how your skin feels, and explains every suggestion.',
    cover: 'mira-mobile-welcome.webp',
    shots: [
      { src: 'mira-mobile-welcome.webp', w: 915, h: 1866, alt: 'MIRA mobile welcome screen on a phone: a skincare jar on a lavender background, the headline Beauty begins with you, and Get started and sign-in buttons' },
      { src: 'mira-web-home.webp', w: 1188, h: 769, alt: 'MIRA web home on a laptop: a greeting with an Ask Mira input and quick prompts, a daily edit banner, and products picked for the user' }
    ],
    protos: [
      { label: 'Mobile', url: 'https://www.figma.com/proto/yV7uMOkyexlCysamUqNB3O/ecommerse?node-id=6-90&p=f&viewport=-2569%2C1056%2C1.08&t=zjqwVLbQWTzIq7JC-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=6%3A90&show-proto-sidebar=1&page-id=0%3A1' },
      { label: 'Web', url: 'https://www.figma.com/proto/yV7uMOkyexlCysamUqNB3O/ecommerse?node-id=22-1708&p=f&viewport=123%2C112%2C0.34&t=AXYbddvoC4BOoTsm-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=22%3A1708&show-proto-sidebar=1&page-id=29%3A2618' }
    ],
    figma: 'https://www.figma.com/design/yV7uMOkyexlCysamUqNB3O',
    oneLiner: "Most people don't know which product they need. MIRA lets them describe their skin and goals instead, then explains every suggestion.",
    meta: ['UX/UI', 'Case study, 2026', 'Manrope + Playfair'],
    platforms: ['Mobile', 'Web'],
    problem: "Beauty shopping asks people to pick from ingredient lists they can't read. AI recommendations sound confident, but shoppers can't tell what the brand verified and what the AI made up.",
    questions: [
      "How do people describe their skin when they don't know the terms?",
      'Which claims do shoppers trust, and which make them leave?',
      'What has to stay true for someone with sensitive skin or allergies?'
    ],
    decisions: [
      ['Talk first, filters later', 'Onboarding asks about skin type, concerns, sensitivities and budget in plain words. Chat chips like "Tight and dry" or "Oily by midday" save typing.'],
      ['Three kinds of information, labeled', "Each product separates what came from your profile, what the brand verified, and what is Mira's own reading."],
      ['No promises', 'The app never promises results or diagnoses, and suggests a patch test for new products.'],
      ['Mobile and web together', '24 mobile screens, including a routine builder and an ingredient scanner, plus 11 web pages with a side-by-side Ask Mira workspace.']
    ],
    stats: [['24', 'mobile screens'], ['11', 'web pages'], ['5', 'prototype starting points'], ['642', 'text layers pass AA']]
  },
  {
    id: 'nest',
    name: 'NEST',
    color: '#5d6249',
    tint: '#e7e8e0',
    type: 'Web + mobile app',
    field: 'Interior design',
    desc: 'Turns a photo of your room into design ideas with real furniture that fits your budget.',
    cover: 'nest-desktop-home.webp',
    shots: [
      { src: 'nest-mobile-welcome.webp', w: 915, h: 1866, alt: 'NEST mobile welcome screen on a phone: a warm living room photo marked AI concept, the headline Design the room you will actually live in, and sign-up buttons' },
      { src: 'nest-desktop-home.webp', w: 1188, h: 769, alt: 'NEST desktop home on a laptop: a greeting, an organic modern living room concept to continue, a living room budget of $2,340 of $2,500, an AI design tip and quick actions' }
    ],
    protos: [
      { label: 'Mobile', url: 'https://www.figma.com/proto/9f0OZoZJzchBbEmD16GSb8/ai-interrior?node-id=9-3&p=f&viewport=59%2C-294%2C0.76&t=8d9JxTXs9ZMEDgAG-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=9%3A3&show-proto-sidebar=1&page-id=3%3A3' },
      { label: 'Desktop', url: 'https://www.figma.com/proto/9f0OZoZJzchBbEmD16GSb8/ai-interrior?node-id=14-2&p=f&viewport=221%2C168%2C0.35&t=CwczpPVrE8zUVUBu-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=14%3A2&page-id=3%3A4' }
    ],
    figma: 'https://www.figma.com/design/9f0OZoZJzchBbEmD16GSb8',
    oneLiner: 'Upload a photo of your room, set a budget and get design concepts filled with real furniture, without the AI ever quietly going over budget.',
    meta: ['UX/UI', 'Prototype, 2026', 'Clean and minimal'],
    platforms: ['Mobile', 'Web'],
    problem: "AI room makeovers look great and are useless: the sofa doesn't exist, it wouldn't fit, and the total is triple what you have. Renters also can't paint or drill.",
    questions: [
      'What do renters and owners need differently from a redesign?',
      'How do we show an AI picture is an estimate, not a measurement?',
      'What keeps a budget honest across concepts, swaps and add-ons?'
    ],
    decisions: [
      ['The budget is a rule', 'NEST never suggests a design that silently goes over budget. Over-budget items are labeled with how much more they cost.'],
      ['Real products or a clear label', 'Objects in AI concepts may not exist. NEST shows the closest verified items and labels anything that is only visually similar.'],
      ['Respect the lease', 'A rental restriction like "No painting" removes paint from the plan and says so.'],
      ['Keep what you own', 'Concepts can keep your sofa, coffee table and floor, and build around them.']
    ],
    stats: [['13', 'mobile screens'], ['20', 'desktop screens'], ['3', 'price points per item'], ['8', 'confirmation toasts']]
  },
  {
    id: 'ours',
    name: 'OURS',
    color: '#2f5f5c',
    tint: '#e0e8e7',
    type: 'Mobile-first app',
    field: 'Personal finance',
    desc: 'Helps couples manage personal and shared money and plan goals together.',
    cover: 'ours-mobile-mine.webp',
    shots: [
      { src: 'ours-mobile-mine.webp', w: 915, h: 1866, alt: 'OURS mobile Mine screen on a phone: a private personal workspace with net worth of $48,320, a growth chart, assets and liabilities, and where the money went in December' },
      { src: 'ours-desktop-home.webp', w: 1188, h: 769, alt: 'OURS desktop home on a laptop: personal balance, income, expenses and savings, an income versus expenses chart, the household budget, upcoming bills, a home-buying goal and an insight of the day' },
      { src: 'ours-watch-household.webp', w: 558, h: 950, alt: 'OURS on a smartwatch: household spending of $1,340 of $4,200 for December in a ring, with an Add expense button' }
    ],
    protos: [
      { label: 'Mobile', url: 'https://www.figma.com/proto/lhAfi9p5kvtR9XdYptNnRz/OURS?node-id=5-167&p=f&viewport=122%2C-303%2C0.46&t=2BXA5kD5FIPf6ToI-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=5%3A167&show-proto-sidebar=1&page-id=3%3A2' },
      { label: 'Desktop', url: 'https://www.figma.com/proto/lhAfi9p5kvtR9XdYptNnRz/OURS?node-id=12-167&p=f&viewport=227%2C330%2C0.39&t=y2TdnAwKcU2ueqCm-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=12%3A167&page-id=3%3A5' },
      { label: 'Watch', url: 'https://www.figma.com/proto/lhAfi9p5kvtR9XdYptNnRz/OURS?node-id=26-194&p=f&viewport=132%2C3%2C0.5&t=8Xiz4vXyFXxyYsFK-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=26%3A194&show-proto-sidebar=1&page-id=26%3A190' }
    ],
    figma: 'https://www.figma.com/design/lhAfi9p5kvtR9XdYptNnRz',
    oneLiner: 'Couples keep personal money private and still plan shared goals together, with a fair way to split shared costs that both partners pick.',
    meta: ['UX/UI', 'Prototype, 2026', '25 mobile + 5 desktop'],
    platforms: ['Mobile', 'Web'],
    problem: 'Budget apps assume one person or one shared pot. Real couples sit in between: separate accounts, some shared bills, different incomes, and strong feelings about privacy.',
    questions: [
      'What do couples keep private from each other, and what do they want to share?',
      'What does "fair" mean when two people earn different amounts?',
      'How do you start a money conversation without starting a fight?'
    ],
    decisions: [
      ['Mine, Ours, Goals', "Three tabs keep personal and shared money apart, so the shared view never exposes a partner's private spending."],
      ['Pick your split', 'A contribution calculator compares models (50/50, by income, custom) before both partners agree.'],
      ['Privacy set during onboarding', 'Each partner chooses what the other can see, and can change it later in privacy settings.'],
      ['A monthly check-in', 'A short guided review replaces the awkward "we need to talk about money".']
    ],
    stats: [['25', 'mobile screens'], ['5', 'desktop screens'], ['10', 'onboarding steps'], ['10', 'bottom sheets']]
  },
  {
    id: 'twinmind',
    name: 'TwinMind',
    color: '#7a4f62',
    tint: '#efe5e9',
    type: 'Mobile-first app',
    field: 'AI productivity',
    desc: 'Records meetings, turns them into searchable notes and answers questions about what was said.',
    cover: 'twinmind-mobile-recording.webp',
    shots: [
      { src: 'twinmind-mobile-recording.webp', w: 915, h: 1866, alt: 'TwinMind live recording on a phone: a Design review meeting at 12:48 with a waveform, transcript with a marked key moment, an action item detected by AI with Add to to-do and Dismiss buttons, and pause, mark moment and stop controls' },
      { src: 'twinmind-desktop-home.webp', w: 1188, h: 769, alt: 'TwinMind desktop home on a laptop: upcoming meetings with Join and record, recent notes filtered by type, a to-do list built from meetings, and an Ask TwinMind panel' },
      { src: 'twinmind-watch-record.webp', w: 558, h: 950, alt: 'TwinMind on a smartwatch: a large tap to record button and the next meeting, Design review at 10:15' }
    ],
    protos: [
      { label: 'Mobile', url: 'https://www.figma.com/proto/ZUBtHmv8yVnRjeTGJfLM9X/TwinMind-assignment_Darika?node-id=230-2059&p=f&viewport=177%2C221%2C0.1&t=V9eH7mlQIlpEX1nR-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=236%3A1873&page-id=0%3A1' },
      { label: 'Desktop', url: 'https://www.figma.com/proto/ZUBtHmv8yVnRjeTGJfLM9X/TwinMind-assignment_Darika?node-id=270-494&p=f&viewport=-380%2C281%2C0.43&t=Dkfz224hiy4mxxyL-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=270%3A494&page-id=269%3A482' },
      { label: 'Watch', url: 'https://www.figma.com/proto/ZUBtHmv8yVnRjeTGJfLM9X/TwinMind-assignment_Darika?node-id=273-869&p=f&viewport=53%2C195%2C0.56&t=sGmjcG11KZW9HvK5-1&scaling=scale-down&content-scaling=fixed&page-id=273%3A1022' }
    ],
    figma: 'https://www.figma.com/design/ZUBtHmv8yVnRjeTGJfLM9X',
    oneLiner: 'A redesign of an AI note-taking app across onboarding, live recording and the notebook, on mobile, desktop and Apple Watch.',
    meta: ['UX/UI redesign', '2025', 'Design assignment'],
    platforms: ['Mobile', 'Web', 'Watch'],
    problem: 'TwinMind listens to meetings and writes the notes. A recorder like this only helps if people can start it fast, trust it while it runs, and find things later. The assignment was to redesign the three flows that decide that: onboarding, recording and the notebook.',
    questions: [
      'What does someone need to see in the first seconds of a meeting to trust the recording?',
      'How do people look for something that was said weeks ago?',
      'When should AI suggest something during a meeting, and when should it stay quiet?'
    ],
    decisions: [
      ['A home that plans the day', 'Tabs for suggestions, to-dos, a digest and insights, plus a week strip that changes the "Up next" meeting.'],
      ['Recording you can see and steer', 'A live timer and waveform, pause and stop, and a "mark moment" button to flag what matters as it happens.'],
      ['AI that asks first', 'Live suggestions can be added or dismissed. Nothing changes your notes without a tap.'],
      ['Notes you can work with', 'Transcript, summary and questions tabs, checkable action items, and pen and highlighter tools for your own notes.']
    ],
    stats: [['3', 'core flows'], ['5', 'bottom-bar sections'], ['32', 'icons'], ['3', 'platforms']]
  },
  {
    id: 'kumush',
    name: 'Kumush',
    color: '#5a6470',
    tint: '#e6e8eb',
    type: 'Mobile-first app',
    field: 'Banking',
    desc: 'A redesign of a banking app that makes everyday money tasks calm, clear and readable for everyone.',
    cover: 'kumush-mobile-home.webp',
    shots: [
      { src: 'kumush-mobile-home.webp', w: 915, h: 1866, alt: 'Kumush mobile home on a phone: total balance of $107,742.60, quick actions to send, receive, exchange currencies and find ATMs, a Premium debit card and a Gold credit payment reminder' },
      { src: 'kumush-desktop-home.webp', w: 1188, h: 769, alt: 'Kumush desktop home on a laptop: total balance with send, receive, exchange and pay bills actions, two bank cards, recent transactions, earnings and spending statistics and savings goals' },
      { src: 'kumush-watch-balance.webp', w: 558, h: 950, alt: 'Kumush on a smartwatch: total balance of $107,742.60, up $2,340 this month, with Send and Pay with card buttons' }
    ],
    protos: [
      { label: 'Mobile', url: 'https://www.figma.com/proto/Jbw0aH1RFw7B65FLWMrpRX/Bank?node-id=77-5&p=f&viewport=50%2C117%2C0.47&t=TLKHsCJqYuTkkxM1-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=77%3A5&page-id=0%3A1' },
      { label: 'Desktop', url: 'https://www.figma.com/proto/Jbw0aH1RFw7B65FLWMrpRX/Bank?node-id=3559-591&p=f&viewport=287%2C204%2C0.19&t=XlCnmLxl7gH6fuDu-1&scaling=scale-down&content-scaling=fixed&page-id=3555%3A259' },
      { label: 'Watch', url: 'https://www.figma.com/proto/Jbw0aH1RFw7B65FLWMrpRX/Bank?node-id=3561-260&p=f&viewport=65%2C197%2C1.12&t=ksBCc1Y9JcMAeBh0-1&scaling=scale-down&content-scaling=fixed&page-id=3555%3A260' }
    ],
    figma: 'https://www.figma.com/design/Jbw0aH1RFw7B65FLWMrpRX',
    oneLiner: 'A redesign of the NovaBank app with a new name, one typeface, and colors and charts that every customer can read.',
    meta: ['UX/UI redesign', '2025', 'Formerly NovaBank'],
    platforms: ['Mobile', 'Web', 'Watch'],
    problem: 'The original NovaBank app looked busy and was hard to read. It used five typefaces, white text on light teal at a 2.4:1 contrast ratio, charts that relied on red versus green, mixed number formats and space-photo backgrounds. Many buttons and PIN keys led nowhere.',
    questions: [
      'What do people check first when they open a banking app?',
      'Which screens fail people with low vision or color blindness?',
      'How can money feel calm instead of stressful on a small screen?'
    ],
    decisions: [
      ['A calmer identity', 'A new name, Kumush (Kyrgyz for "silver"), a coin-and-K mark, and one typeface, Inter, instead of five.'],
      ['Contrast that passes', 'Light teal with white text (2.4:1) became deep green (7.4:1). Every text pair passes WCAG AA.'],
      ["Charts that don't rely on color", "Earnings use rounded bars and spending uses square bars, with a legend and totals, so color blindness doesn't hide the story."],
      ['A prototype that really works', 'PIN entry, card freeze, send money with a receipt, and history filters. 125 buttons and tabs link to real screens.']
    ],
    stats: [['4', 'main tabs'], ['125', 'linked buttons and tabs'], ['58', 'icons'], ['3', 'platforms']]
  },
  {
    id: 'salesdash',
    name: 'SalesDash',
    color: '#4a5785',
    tint: '#e4e6ef',
    type: 'SaaS',
    field: 'Sales',
    desc: "Keeps a small sales team's products, customers, invoices and schedule in one dashboard.",
    cover: 'salesdash-dashboard.webp',
    shots: [
      { src: 'salesdash-dashboard.webp', w: 1188, h: 769, alt: 'SalesDash dashboard on a laptop: product counts, a transactions analytics ring at 80%, a sales report line chart, recent orders and top selling products' }
    ],
    protos: [
      { label: 'Web app', url: 'https://www.figma.com/proto/GyMCevbptKJS5Ezf2MghZF/salesdash?node-id=1-2316&p=f&viewport=239%2C-131%2C0.19&t=4EbCE39x0HYC633d-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A6880&show-proto-sidebar=1&page-id=0%3A1' }
    ],
    figma: 'https://www.figma.com/design/GyMCevbptKJS5Ezf2MghZF',
    oneLiner: 'Products, customers, invoices, schedule, calendar and messages for a small sales team, with a full design system behind it.',
    meta: ['UX/UI', 'Prototype, 2025', 'Design system'],
    platforms: ['Web'],
    problem: "A small sales team juggles a spreadsheet of products, an inbox of customer threads and a separate invoicing tool. Deadlines live in someone's head.",
    questions: [
      'What does a salesperson check first each morning?',
      'Which tasks need a board, which need a list, and which need a timeline?',
      'Where do invoices get stuck between draft and paid?'
    ],
    decisions: [
      ['One schedule, four views', 'Board, list, timeline and "my schedule" show the same tasks, so people can work the way they think.'],
      ['Invoices in three steps', 'List, create, detail. Downloading an invoice confirms with a short message.'],
      ['Every small state designed', 'Filter menus, date menus, product menus, task detail overlays and toasts all live in the prototype.'],
      ['A design system first', 'Colors, type, components and a cover page, so the 25 screens stay consistent.']
    ],
    stats: [['25', 'screens and pop-ups'], ['4', 'schedule views'], ['6', 'sign-in screens'], ['1', 'design system']]
  }
];

/* Folder that holds every project screen */
const IMAGE_FOLDER = 'media/images/';

/* Respect the visitor's "reduce motion" system setting */
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* -
   2. HELPERS
   - */

/**
 * Escapes text before it goes into HTML, so quotes and < > in project
 * text can never break the page.
 */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Tells whether a screen file is a phone screen (taller than wide),
 * so the book cover can show it at half width.
 */
function isPhoneShot(shot) {
  return shot.h > shot.w * 1.5;
}


/* -
   3. BOOK COVERS (Selected work)
   - */

/**
 * Builds the HTML for one book cover.
 */
function bookTemplate(project) {
  const coverShot = project.shots.find(s => s.src === project.cover) || project.shots[0];
  const imgClass = isPhoneShot(coverShot) ? ' class="is-phone"' : '';

  return `
    <li>
      <a class="book" href="#${project.id}" data-project="${project.id}"
         style="--c:${project.color};--tint:${project.tint}"
         aria-label="${escapeHtml(project.name)}: open case study">
        <span class="book__top"><span>${escapeHtml(project.type)} · ${escapeHtml(project.field)}</span></span>
        <span class="book__name">${escapeHtml(project.name)}</span>
        <span class="book__desc">${escapeHtml(project.desc)}</span>
        <span class="book__shot" aria-hidden="true">
          <img${imgClass} src="${IMAGE_FOLDER}${coverShot.src}" width="${coverShot.w}" height="${coverShot.h}" alt="" loading="lazy" decoding="async">
        </span>
      </a>
    </li>`;
}

/**
 * Puts all book covers on the page and makes each one open its case study.
 */
function renderBooks() {
  const list = document.getElementById('bookList');
  if (!list) return;

  list.innerHTML = PROJECTS.map(bookTemplate).join('');

  list.querySelectorAll('.book').forEach(book => {
    book.addEventListener('click', event => {
      event.preventDefault();
      openCase(book.dataset.project, book);
    });
  });
}


/* -
   4. CASE STUDY POPUP
   - */

const caseDialog = document.getElementById('caseDialog');
const caseBody = document.getElementById('caseBody');
let lastFocusedBook = null;   // focus returns here when the popup closes

/**
 * Builds the HTML for one full case study.
 */
function caseTemplate(project) {
  const chips = [...project.meta, ...project.platforms]
    .map(label => `<li class="chip">${escapeHtml(label)}</li>`).join('');

  const questions = project.questions
    .map(q => `<li>${escapeHtml(q)}</li>`).join('');

  const decisions = project.decisions
    .map(([title, text]) => `<li><b>${escapeHtml(title)}</b>${escapeHtml(text)}</li>`).join('');

  const stats = project.stats
    .map(([num, label]) => `<div><dt>${escapeHtml(num)}</dt><dd>${escapeHtml(label)}</dd></div>`).join('');

  const slides = project.shots
    .map(s => `<figure class="slider__slide"><img src="${IMAGE_FOLDER}${s.src}" width="${s.w}" height="${s.h}" alt="${escapeHtml(s.alt)}" decoding="async"></figure>`)
    .join('');

  const sliderNav = project.shots.length > 1 ? `
    <div class="slider__nav">
      <button type="button" data-slide="-1" aria-label="Previous screen">←</button>
      <output aria-live="polite">1 / ${project.shots.length}</output>
      <button type="button" data-slide="1" aria-label="Next screen">→</button>
    </div>` : '';

  const protos = project.protos
    .map(p => `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener">${escapeHtml(p.label)} <span aria-hidden="true">↗</span><span class="visually-hidden">prototype (opens in a new tab)</span></a>`)
    .join('');

  return `
    <article class="case" style="--c:${project.color};--tint:${project.tint}">
      <div class="case__band">
        <div class="wrap">
          <div>
            <h2 class="case__title" id="caseTitle">${escapeHtml(project.name)}</h2>
            <p class="case__one">${escapeHtml(project.oneLiner)}</p>
            <ul class="case__meta">${chips}</ul>
          </div>
          <a class="case__figma" href="${project.figma}" target="_blank" rel="noopener">Open in Figma <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="wrap case__grid">
        <div>
          <div class="case__block"><h3>The problem</h3><p>${escapeHtml(project.problem)}</p></div>
          <div class="case__block"><h3>Research questions</h3><ul class="case__questions">${questions}</ul></div>
          <div class="case__block"><h3>Design decisions</h3><ol class="case__decisions">${decisions}</ol></div>
          <dl class="case__stats">${stats}</dl>
        </div>

        <div class="slider">
          <div class="slider__track" tabindex="0" aria-label="${escapeHtml(project.name)} screens, use left and right arrow keys">${slides}</div>
          ${sliderNav}
          <div class="case__protos">${protos}</div>
        </div>
      </div>
    </article>`;
}

/**
 * Opens the popup for one project. Also used by the previous / next buttons.
 * "opener" is the book that was clicked, so focus can go back to it later.
 */
function openCase(projectId, opener) {
  const index = PROJECTS.findIndex(p => p.id === projectId);
  if (index < 0 || !caseDialog) return;

  if (opener) lastFocusedBook = opener;

  const project = PROJECTS[index];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  caseBody.innerHTML = caseTemplate(project) + `
    <div class="case-pager wrap" style="--c:${project.color}">
      <button type="button" data-go="${prev.id}">← ${escapeHtml(prev.name)}</button>
      <button type="button" data-go="${next.id}">${escapeHtml(next.name)} →</button>
    </div>`;

  if (!caseDialog.open) {
    if (typeof caseDialog.showModal === 'function') caseDialog.showModal();
    else caseDialog.setAttribute('open', '');
  }
  caseDialog.scrollTop = 0;
}

/**
 * Closes the popup and puts keyboard focus back on the book that opened it.
 */
function closeCase() {
  if (!caseDialog) return;
  if (typeof caseDialog.close === 'function') caseDialog.close();
  else caseDialog.removeAttribute('open');
}

/**
 * Connects the close button, backdrop click, previous / next buttons and
 * opens a case straight away if the address ends with #project-id.
 */
function setupCaseDialog() {
  if (!caseDialog) return;

  caseDialog.querySelector('.case-dialog__close').addEventListener('click', closeCase);

  // A click on the dark backdrop (the dialog element itself) closes it
  caseDialog.addEventListener('click', event => {
    if (event.target === caseDialog) closeCase();
  });

  // Focus goes back to the book after closing (Esc closes the dialog by itself)
  caseDialog.addEventListener('close', () => {
    if (lastFocusedBook) lastFocusedBook.focus({ preventScroll: true });
  });

  // Previous / next case study
  caseBody.addEventListener('click', event => {
    const pagerButton = event.target.closest('[data-go]');
    if (pagerButton) openCase(pagerButton.dataset.go);
  });

  // Direct link to a case study, e.g. index.html#nest
  const hashId = location.hash.slice(1);
  if (PROJECTS.some(p => p.id === hashId)) {
    const book = document.querySelector(`.book[data-project="${hashId}"]`);
    setTimeout(() => openCase(hashId, book), 0);
  }
}


/* -
   5. SCREEN SLIDER inside the popup
   - */

/**
 * Moves a slider track one screen left (-1) or right (+1).
 */
function moveSlider(track, direction) {
  const step = track.clientWidth + 16;   // slide width + gap
  const count = track.children.length;
  const current = Math.round(track.scrollLeft / step);
  const target = Math.max(0, Math.min(count - 1, current + direction));
  track.scrollTo({ left: target * step, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
}

/**
 * Updates the "1 / 3" counter after the track scrolls (by button, swipe or keys).
 */
function updateSliderCounter(track) {
  const counter = track.closest('.slider').querySelector('output');
  if (!counter) return;
  const step = track.clientWidth + 16;
  counter.textContent = `${Math.round(track.scrollLeft / step) + 1} / ${track.children.length}`;
}

/**
 * Connects arrow buttons, arrow keys and swipe scrolling for every slider.
 * The listeners sit on the popup body, so they work for each new case study.
 */
function setupSliders() {
  if (!caseBody) return;

  caseBody.addEventListener('click', event => {
    const button = event.target.closest('[data-slide]');
    if (!button) return;
    const track = button.closest('.slider').querySelector('.slider__track');
    moveSlider(track, Number(button.dataset.slide));
  });

  caseBody.addEventListener('keydown', event => {
    const track = event.target.closest && event.target.closest('.slider__track');
    if (!track || (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft')) return;
    event.preventDefault();
    moveSlider(track, event.key === 'ArrowRight' ? 1 : -1);
  });

  // "scroll" does not bubble, so listen in the capture phase
  caseBody.addEventListener('scroll', event => {
    const track = event.target;
    if (track.classList && track.classList.contains('slider__track')) updateSliderCounter(track);
  }, true);
}


/* -
   6. HERO SKETCH / FINAL COMPARISON
   - */

/**
 * Lets the visitor drag between the paper sketch and the final screen.
 * Until they touch it, the divider sways gently by itself.
 */
function setupCompare() {
  const compare = document.getElementById('compare');
  const range = document.getElementById('compareRange');
  if (!compare || !range) return;

  const setSplit = value => compare.style.setProperty('--x', value + '%');
  setSplit(range.value);

  range.addEventListener('input', () => setSplit(range.value));

  // Stop the automatic sway once the visitor takes over
  let touched = false;
  range.addEventListener('pointerdown', () => { touched = true; });
  range.addEventListener('keydown', () => { touched = true; });

  if (REDUCED_MOTION) return;

  let t = 0;
  function sway() {
    if (touched) return;
    t += 0.012;
    const value = 50 + 28 * Math.sin(t);
    range.value = value;
    setSplit(value);
    requestAnimationFrame(sway);
  }
  setTimeout(() => requestAnimationFrame(sway), 800);
}


/* -
   7. HERO MOUSE AND SCROLL MOTION
   - */

/**
 * Adds depth to the hero: the colour blobs follow the mouse, the grid lights
 * up around the pointer, the comparison picture tilts, and the content
 * drifts and fades as the visitor scrolls down.
 */
function setupHeroMotion() {
  const hero = document.querySelector('.hero');
  if (!hero || REDUCED_MOTION) return;

  const text = hero.querySelector('.hero__text');
  const compareWrap = document.getElementById('compareWrap');
  const compare = document.getElementById('compare');
  const canTilt = window.matchMedia('(hover: hover)').matches;   // mouse, not touch

  let targetX = 0, targetY = 0, currentX = 0, currentY = 0, frame = 0;

  // Eases the current position toward the pointer position each frame
  function animate() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    hero.style.setProperty('--mx', (currentX * 90) + 'px');
    hero.style.setProperty('--my', (currentY * 70) + 'px');
    if (canTilt && compare) {
      compare.style.transform = `perspective(1000px) rotateY(${currentX * 12}deg) rotateX(${-currentY * 9}deg)`;
    }
    if (text) text.style.translate = `${-currentX * 14}px ${-currentY * 10}px`;

    const stillMoving = Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001;
    frame = stillMoving ? requestAnimationFrame(animate) : 0;
  }

  hero.addEventListener('pointermove', event => {
    const box = hero.getBoundingClientRect();
    targetX = (event.clientX - box.left) / box.width - 0.5;
    targetY = (event.clientY - box.top) / box.height - 0.5;
    hero.style.setProperty('--px', (event.clientX - box.left) + 'px');
    hero.style.setProperty('--py', (event.clientY - box.top) + 'px');
    if (!frame) frame = requestAnimationFrame(animate);
  });

  hero.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    if (!frame) frame = requestAnimationFrame(animate);
  });

  // Scroll: text drifts down and fades, picture rises and shrinks a little
  function onScroll() {
    const height = hero.offsetHeight || 1;
    const y = Math.min(Math.max(window.scrollY, 0), height);
    const progress = y / height;

    if (text) {
      text.style.transform = `translateY(${y * 0.22}px)`;
      text.style.opacity = String(Math.max(0, 1 - progress * 1.2));
    }
    if (compareWrap) {
      compareWrap.style.transform = `translateY(${-y * 0.08}px) scale(${1 - progress * 0.06})`;
    }
    hero.style.setProperty('--sy', (y * 0.35) + 'px');
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}


/* -
   8. "HOW I WORK" CARDS REVEAL
   - */

/**
 * Hides the six cards until the section scrolls into view, then lets
 * them rise in one after another.
 */
function setupHowReveal() {
  const steps = document.getElementById('howSteps');
  if (!steps || REDUCED_MOTION || !('IntersectionObserver' in window)) return;

  steps.classList.add('is-waiting');

  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    steps.classList.remove('is-waiting');
    steps.classList.add('is-revealing');
    // Remove the class after the last card so hover effects work normally
    steps.lastElementChild.addEventListener('animationend', () => {
      steps.classList.remove('is-revealing');
    }, { once: true });
    observer.disconnect();
  }, { threshold: 0.25 });

  observer.observe(steps);
}


/* -
   9. START EVERYTHING
   - */
renderBooks();
setupCaseDialog();
setupSliders();
setupCompare();
setupHeroMotion();
setupHowReveal();
