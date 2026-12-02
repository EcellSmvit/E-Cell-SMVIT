/**
 * SINGLE SOURCE OF TRUTH for every piece of event copy on the site.
 * Edit here; Hero, Navbar, Footer, About, StarPitch, MarketMayhem, Timeline, FAQ and the
 * <head> tags in index.html (filled by the event-data-html plugin in vite.config.js) all read from this file.
 *
 * Facts that appear in several places (date, halls, team counts, awards...) are defined ONCE in the
 * "Shared facts" block below and reused, so changing one value updates the whole site.
 *
 * Fields marked  // TODO-CONFIRM  are placeholders waiting on the organisers.
 *
 * NOTE: 9 Dec 2026 is a joint flagship day — StarPitch and Market Mayhem run in parallel,
 * sharing inauguration, lunch and closing. See `timeline` below: `kind: 'joint'` = shared beat
 * (both halls), `kind: 'split'` = simultaneous but different per hall.
 */

// ---- Shared facts: typed ONCE, reused everywhere below ---------------------
const EVENT_ISO = '2026-12-09';
const START_TIME = '09:00'; // 24h, IST
const END_TIME = '16:00';
const INSTITUTE_SHORT = 'Sir MVIT';
const INSTITUTE_FULL = 'Sir M. Visvesvaraya Institute of Technology';
const CITY = 'Bengaluru';
const SP_HALL = 'CSE Seminar Hall'; // StarPitch
const MM_HALL = 'Marconi Seminar Hall'; // Market Mayhem
const TEAM_SIZE = '2–4 participants';
const TEAMS_PER_EVENT = 20;
const SP_AWARDS = ['Winner', 'Runner-up', 'Second Runner-up'];
const MM_AWARDS = ['Winner', 'Runner-up'];
const MM_FUNNEL = [20, 15, 8, 4]; // Market Mayhem: teams entering rounds 1..4
// From the official Unstop listing (one listing covers both events):
const SP_R1_TIME = '10:00 AM – 12:15 PM'; // StarPitch Round 1 (same slot as Market Mayhem Round 1 in the flyer's schedule)
const SP_R2_TIME = '12:45 – 2:15 PM';     // StarPitch Round 2
const REG_DEADLINE_ISO = '2026-12-08';
const REG_DEADLINE_TIME = '23:59'; // IST
const SP_PRIZES = [6000, 4000, 2000]; // INR, aligned with SP_AWARDS
const MM_PRIZES = [4000, 2000]; // INR, aligned with MM_AWARDS

const fmt12 = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
const dateIn = (opts) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', ...opts }).format(new Date(`${EVENT_ISO}T00:00:00+05:30`));
const andJoin = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);

const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
const REG_DEADLINE_DATE = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' })
  .format(new Date(`${REG_DEADLINE_ISO}T00:00:00+05:30`)); // 8 December 2026
const REG_DEADLINE_LABEL = `${REG_DEADLINE_DATE}, ${fmt12(REG_DEADLINE_TIME)} IST`;
const REG_CLOSED = Date.now() > new Date(`${REG_DEADLINE_ISO}T${REG_DEADLINE_TIME}:00+05:30`).getTime();
const prizeRows = (awards, amounts) => awards.map((award, i) => ({ award, amount: inr(amounts[i]) }));

const EVENT_DISPLAY = dateIn({ day: '2-digit', month: 'long', year: 'numeric' }).toUpperCase(); // 09 DECEMBER 2026
const EVENT_LONG = dateIn({ day: 'numeric', month: 'long', year: 'numeric' }); // 9 December 2026
const EVENT_HOURS = `${fmt12(START_TIME)} to ${fmt12(END_TIME)}`; // 9:00 AM to 4:00 PM
const SP_ONLY_AWARDS = SP_AWARDS.filter((a) => !MM_AWARDS.includes(a));
const funnel = (i) => `${MM_FUNNEL[i]} teams enter; the top ${MM_FUNNEL[i + 1]} advance.`;

const base = {
  // ---- Identity ---------------------------------------------------------
  name: 'StarPitch 4.0',
  wordmark: 'STARPITCH',          // big hero title
  edition: '4.0',                 // ghost "4.0" behind the wordmark
  editionNumber: '04',
  tagline: 'The Stage Where Ideas Meet Opportunity.',
  subtitle: 'A full-day entrepreneurial event by E-Cell SMVIT featuring StarPitch and Market Mayhem.',
  heroKicker: 'THE STARTUP PITCHING ARENA',
  heroPillars: ['THINK FAST', 'PITCH SMART', 'BUILD BOLD'],

  organizer: {
    name: 'E-Cell SMVIT',
    short: `E-Cell • ${INSTITUTE_SHORT}`,
    presents: ['E-CELL', 'SMVIT', 'PRESENTS'],   // spaced eyebrow words
    stamp: 'E-CELL SMVIT',
    logo: '/ecell-logo.svg',
  },

  // ---- Registration -----------------------------------------------------
  // One Unstop listing covers BOTH events ("STARPITCH × MARKET MAYHEM"). The utm_/lb params are E-Cell's own
  // share-tracking, so registrations stay attributed to them.
  unstopUrl: 'https://unstop.com/p/starpitch-40-e-cell-smvit-1840319?lb=SeUxZoSQ&utm_medium=Share&utm_source=ecellsmv55142&utm_campaign=General_competition',
  status: 'Registrations Opening Soon',
  cta: {
    primary: 'REGISTER NOW →',
    secondary: 'KNOW MORE',
    navbar: 'Register',
    footer: 'Unstop portal',
    secondaryHref: '#about',
  },

  // ---- Registration rules (from the official Unstop listing) --------------
  registration: {
    deadlineAt: `${REG_DEADLINE_ISO}T${REG_DEADLINE_TIME}:00+05:30`,
    deadlineLabel: REG_DEADLINE_LABEL,
    closed: REG_CLOSED,
    oneEventRule: 'Register for only one of the two events. You choose your event during registration.',
    note: REG_CLOSED
      ? 'Registration has closed.'
      : `Registration closes ${REG_DEADLINE_LABEL}. Choose one event only.`,
  },

  // ---- Cash prizes (from the official Unstop listing) ----------------------
  prizes: {
    starpitch: prizeRows(SP_AWARDS, SP_PRIZES),
    marketMayhem: prizeRows(MM_AWARDS, MM_PRIZES),
    participation: 'Every participant receives a participation certificate.',
  },

  // ---- When / where -----------------------------------------------------
  eventDate: {
    iso: EVENT_ISO,
    display: EVENT_DISPLAY,
    time: `${fmt12(START_TIME)} IST`,
    startsAt: `${EVENT_ISO}T${START_TIME}:00+05:30`, // drives the countdown
    timezone: 'Asia/Kolkata',
  },
  venue: {
    short: INSTITUTE_SHORT.toUpperCase(),
    city: CITY.toUpperCase(),
    coordinates: '13.1517° N • 77.6186° E', // TODO-CONFIRM: not stated in the flyer
    hall: SP_HALL, // StarPitch's hall. Market Mayhem's is marketMayhem.venueHall.
  },

  contact: {
    email: '',      // TODO-CONFIRM
    phone: '',      // TODO-CONFIRM
    instagram: '',  // TODO-CONFIRM
  },

  // ---- SEO / social (read by index.html + Open Graph) -------------------
  seo: {
    siteUrl: 'https://star-pitch-4-0.vercel.app', // swap to https://starpitch.ecellsmvit.in once mapped
    title: 'StarPitch 4.0 | E-Cell SMVIT',
    description: `StarPitch 4.0 × Market Mayhem — a full-day entrepreneurial event by E-Cell SMVIT on ${EVENT_LONG} at ${INSTITUTE_SHORT}, ${CITY}. Two challenges, one big stage.`,
    shareDescription: `The Stage Where Ideas Meet Opportunity. ${EVENT_LONG}, ${INSTITUTE_SHORT}, ${CITY}.`,
    ogImage: '/og.jpg',
  },

  // ---- Section headings --------------------------------------------------
  sections: {
    about:        { kicker: 'THE MANIFESTO // 01' },
    starpitch:    { kicker: 'THE STARTUP ARENA // 02', title: 'StarPitch', subtitle: `Two rounds in the ${SP_HALL}: turn a real-world problem into a business opportunity, then keep it alive when a crisis hits.`, nav: 'StarPitch' },
    marketMayhem: { kicker: 'PARALLEL ARENA // 03', title: 'Market Mayhem', subtitle: `Running alongside StarPitch in the ${MM_HALL} — a business simulation of negotiation, crisis and investor pitching.`, nav: 'Market Mayhem' },
    timeline:     { kicker: 'CHRONOLOGY // 05',   title: 'Mission Flight Log', footLeft: 'End of flight log', footRight: `${INSTITUTE_SHORT} • ${CITY}`, nav: 'Timeline', navFooter: 'Flight log' },
    judging:      { kicker: 'EVALUATION // 04', title: 'Judging and prizes', subtitle: 'Both events are scored by a panel of judges. These are the qualities each one rewards, and what each event pays out.' },
    experience:   { kicker: 'ON THE DAY // 06', title: 'More than just competitions' },
    faq:          { title: 'Questions from the launchpad', subtitle: 'Essential guidance for every founder preparing to enter the arena.' },
  },
  footer: {
    credit: 'Built for student founders',
  },

  // ---- Small UI labels that used to be typed inside components ----------
  // (Accessibility strings such as "Open navigation menu" and the decorative compass
  // labels in the hero stay in the components: they are not event content.)
  ui: {
    events: { starpitch: 'StarPitch', marketMayhem: 'Market Mayhem' },
    nav: { about: 'About', faq: 'FAQ' },
    hero: {
      live: 'MISSION LIVE',
      countdown: { days: 'DAYS', hours: 'HRS', minutes: 'MIN', seconds: 'SEC' },
    },
    starpitch: { register: 'Register for StarPitch', round: 'ROUND', tests: 'Tests', teamSize: 'Team size', teams: 'Teams', parallel: 'Runs parallel to Market Mayhem' },
    marketMayhem: { register: 'Register for Market Mayhem', parallel: 'Runs parallel to StarPitch', teamSize: 'Team size', tests: 'Tests' },
    timeline: { eventArena: 'EVENT ARENA', bothHalls: 'BOTH HALLS' },
    preloader: { label: 'Loading', status: 'Initialising' },
    judging: { criteria: 'Judged on', prizes: 'Cash prizes' },
  },

  about: {
    headline: 'Two challenges. One big stage.',
    narrative: [
      'This December, E-Cell SMVIT brings you StarPitch × Market Mayhem — a full-day entrepreneurial event featuring two competitions that put your creativity, business understanding and decision-making skills to the test.',
      'Whether you enjoy building startup ideas or making strategic business moves, there is a challenge waiting for you. Alongside the competitions, expect student entrepreneurship stalls and food stalls.'
    ],
    // Every value below is stated in the official flyer.
    details: [
      { label: 'VENUE', value: `${INSTITUTE_SHORT} Campus, ${CITY}` },
      { label: 'TEAM SIZE', value: TEAM_SIZE },
      { label: 'TEAMS PER EVENT', value: String(TEAMS_PER_EVENT) },
      { label: 'AWARDS', value: `${MM_AWARDS.join(' & ')} (+ ${SP_ONLY_AWARDS.join(', ')} in StarPitch)` }
    ]
  },

  // ---- StarPitch confirmed details (official flyer). Rounds render in StarPitch.jsx, judging criteria in Judging.jsx. ----
  starpitch: {
    theme: 'Think Fast. Pitch Smart. Build Bold.',
    description: 'Teams identify a real-world problem, develop an innovative solution and pitch their business idea to a panel of judges across two rounds.',
    venueHall: SP_HALL,
    teamSize: TEAM_SIZE,
    numberOfTeams: TEAMS_PER_EVENT,
    awards: SP_AWARDS,
    judging: [
      'Adaptability and practical thinking',
      'Business understanding',
      'Decision-making skills',
      'Creativity in problem-solving',
      'Ability to convince potential investors'
    ],
    rounds: [
      {
        id: 'sp-round-01',
        number: '01',
        title: 'The 3-Minute Startup Pitch',
        time: SP_R1_TIME,
        detail: 'All teams receive a common problem statement and get 30 minutes to develop a solution and prepare their pitch, then 3 minutes each to present: the problem, proposed solution, target audience, uniqueness and business potential.',
        skill: 'Creative & business thinking'
        // TODO-RESOLVE: this flyer says ONE common problem statement for every team.
        // The earlier content brief said each team draws a DIFFERENT statement from a chit.
      },
      {
        id: 'sp-round-02',
        number: '02',
        title: 'The Startup Crisis Challenge',
        time: SP_R2_TIME,
        detail: 'Shortlisted teams receive a random business crisis via chit, then rethink their strategy and present a revised plan as if pitching to investors.',
        skill: 'Adaptability & crisis management'
      }
    ]
  },

  // ---- Market Mayhem: the companion event (MarketMayhem.jsx) ---------------
  marketMayhem: {
    theme: 'Negotiate. Strategise. Survive. Dominate.',
    description: 'A multi-round business simulation in which teams represent companies in a fictional economy. Each team starts with a company profile, business objectives, limited resources and virtual capital, then negotiates with other businesses, forms partnerships, makes financial decisions and responds to market disruptions. Four rounds, with eliminations at every stage.',
    venueHall: MM_HALL,
    teamSize: TEAM_SIZE,
    numberOfTeams: TEAMS_PER_EVENT,
    awards: MM_AWARDS,
    judging: [
      'Strategic decision-making',
      'Financial and resource management',
      'Negotiation and partnerships',
      'Crisis management',
      'Presentation and investor persuasion'
    ],
    unstopUrl: '', // empty = uses the shared listing above (Unstop has one page for both events)
    rounds: [
      {
        id: 'mm-round-01',
        number: '01',
        title: 'Enter the Market',
        time: '10:15 AM – 12:15 PM',
        detail: `Each team receives a fictional company profile covering its industry, products or services, financial position and business objectives, works with its initial virtual capital and answers a short business strategy questionnaire. ${funnel(0)}`,
        skill: 'Understanding the business and building an initial strategy'
      },
      {
        id: 'mm-round-02',
        number: '02',
        title: 'The Negotiation Arena',
        time: '1:15 PM – 2:15 PM',
        detail: `Teams interact with other companies to negotiate contracts, exchange resources and establish business partnerships. ${funnel(1)}`,
        skill: 'Negotiating smartly and fulfilling business objectives'
      },
      {
        id: 'mm-round-03',
        number: '03',
        title: 'Market Mayhem: The Crisis',
        time: '2:30 PM – 3:00 PM',
        detail: `Teams receive surprise crisis cards that may affect their company or the entire market, and must make quick decisions, manage their resources and present a practical strategy to survive. ${funnel(2)}`,
        skill: 'Adaptability and decision-making'
      },
      {
        id: 'mm-round-04',
        number: '04',
        title: 'The Business Showdown',
        time: '3:00 PM – 3:15 PM',
        detail: `The top ${MM_FUNNEL[3]} finalist teams present their company’s journey — business model, major decisions, partnerships, financial position, challenges faced and future strategy — while the judges, in the role of investors, question their decisions.`,
        skill: 'Strategic decision-making and investor persuasion'
      }
    ]
  },

  // ---- Extras (flyer: "More than just competitions!") — rendered by Experience.jsx -----
  extras: {
    tagline: 'Come for the competitions, stay for the experience!',
    intro: 'StarPitch × Market Mayhem is not just about business challenges and competitions. It is also an opportunity to explore creativity, discover new ideas, connect with people and enjoy a lively event atmosphere.',
    items: [
      { title: 'Student Entrepreneurship Stalls', detail: 'Explore stalls set up by student entrepreneurs and get a glimpse of innovative ideas, creative products and budding businesses. Support young entrepreneurs and discover what they have to offer.' },
      { title: 'Food Stalls', detail: 'Take a break from the action and enjoy a variety of food options at the event, a chance for participants and visitors to relax and refresh.' },
      { title: 'More to come', detail: 'Stay tuned for additional activities and experiences that will make StarPitch × Market Mayhem even more exciting.' }
    ]
  },

  // ---- Timeline (Timeline.jsx) ---------------------------------------------
  // The schedule comes from the organiser brief; the flyer only states the 9–4 window.
  // kind: 'joint' -> one beat shared by both halls (full width)
  // kind: 'split' -> same time slot, different per hall (StarPitch left / Market Mayhem right)
  timeline: [
    {
      phase: 'PHASE 01',
      kind: 'joint',
      time: '9:00 – 10:00 AM',
      title: 'Inauguration & Setup',
      detail: `Common inauguration for both arenas, followed by transition and setup in the ${SP_HALL} and ${MM_HALL}.`
    },
    {
      phase: 'PHASE 02',
      kind: 'split',
      time: SP_R1_TIME,
      starpitch: {
        title: 'Round 1 — The 3-Minute Startup Pitch',
        detail: 'Instructions, the common problem statement, 30 minutes of preparation, then 3-minute live pitches.'
      },
      marketMayhem: {
        title: 'Round 1 — Enter the Market',
        detail: 'Round 1 briefing, company-profile strategy building, evaluation and elimination.'
      }
    },
    {
      phase: 'PHASE 03',
      kind: 'joint',
      time: '12:15 – 12:45 PM',
      title: 'Lunch Break',
      detail: 'Shared lunch break before Round 2 briefings begin in both halls.'
    },
    {
      phase: 'PHASE 04',
      kind: 'split',
      time: SP_R2_TIME,
      starpitch: {
        title: 'Round 2 — The Startup Crisis Challenge',
        detail: 'Results and briefing, then shortlisted teams receive a business crisis chit and present how they would navigate it.'
      },
      marketMayhem: {
        title: 'Round 2 — The Negotiation Arena',
        detail: 'Briefing and prep, then teams negotiate deals and partnerships with other companies on the floor.'
      }
    },
    {
      phase: 'PHASE 05',
      kind: 'split',
      time: '2:15 – 3:15 PM',
      starpitch: {
        title: 'Judges’ Scoring & Audience Gathering',
        detail: `Judges finalise Round 2 scores in the ${SP_HALL} while the audience gathers for the joint closing.`
      },
      marketMayhem: {
        title: 'Round 3 Crisis → Round 4 Business Showdown',
        detail: 'A crisis round with surprise crisis cards, then the top 4 teams present their company’s journey to judges acting as investors.'
      }
    },
    {
      phase: 'PHASE 06',
      kind: 'joint',
      time: '3:15 – 3:45 PM',
      title: 'Final Scoring & Guitar Performance',
      detail: 'Final scoring and stage preparation in both halls, followed by a common guitar performance for everyone.'
    },
    {
      phase: 'PHASE 07',
      kind: 'joint',
      time: '3:45 – 4:00 PM',
      title: 'Joint Prize Distribution & Closing',
      detail: 'StarPitch and Market Mayhem winners are announced together to close the day.'
    }
  ],

  // Answers come from the official flyer and the official Unstop listing. Eligibility rules and fees
  // are in neither, so they are deliberately not answered here.
  faqs: [
    {
      q: 'What is the team size?',
      a: `Teams of ${TEAM_SIZE.replace(' participants', '')} participants, for both StarPitch and Market Mayhem.`
    },
    {
      q: 'How does StarPitch work?',
      a: 'There are two rounds. In Round 1, every team gets a common problem statement and 30 minutes to build a solution, then pitches it in 3 minutes. Shortlisted teams move to Round 2, where they draw a random business crisis and present a revised strategy as if pitching to investors.'
    },
    {
      q: 'How does Market Mayhem work?',
      a: `Each team runs a fictional company across four rounds with eliminations: ${MM_FUNNEL[0]} teams enter, the top ${MM_FUNNEL[1]} advance, then the top ${MM_FUNNEL[2]}, then the top ${MM_FUNNEL[3]} present to judges acting as investors in the final round.`
    },
    {
      q: 'When and where is it?',
      a: `${EVENT_LONG}, ${EVENT_HOURS} at ${INSTITUTE_FULL}, ${CITY}. StarPitch is in the ${SP_HALL} and Market Mayhem is in the ${MM_HALL}.`
    },
    {
      q: 'How many teams take part, and what are the awards?',
      a: `Each event has ${TEAMS_PER_EVENT} teams. StarPitch pays ${andJoin(prizeRows(SP_AWARDS, SP_PRIZES).map((r) => `${inr(SP_PRIZES[SP_AWARDS.indexOf(r.award)])} to the ${r.award}`))}. Market Mayhem pays ${andJoin(prizeRows(MM_AWARDS, MM_PRIZES).map((r) => `${inr(MM_PRIZES[MM_AWARDS.indexOf(r.award)])} to the ${r.award}`))}. Every participant gets a participation certificate.`
    },
    {
      q: 'Can a team enter both events?',
      a: 'No. Participants can register for only one of the two events, and you choose your event during registration.'
    },
    {
      q: 'What is the registration deadline?',
      a: `Registration closes on ${REG_DEADLINE_LABEL}, the day before the event.`
    }
  ]
};

// ---- Derived values: computed once so nothing is typed twice ---------------
const [eventDay, eventMonth, eventYear] = base.eventDate.display.split(' ');

export const eventConfig = {
  ...base,
  eventDate: {
    ...base.eventDate,
    day: eventDay,
    month: eventMonth,
    year: eventYear,
    arena: `${base.venue.short} ${base.venue.city}`, // derived: edit venue.* instead
  },
  about: {
    ...base.about,
    coordinates: base.venue.coordinates,
  },
  marketMayhem: {
    ...base.marketMayhem,
    // falls back to the shared registration link until a dedicated listing exists
    unstopUrl: base.marketMayhem.unstopUrl || base.unstopUrl,
  },
  seo: {
    ...base.seo,
    // absolute URLs: crawlers don't resolve relative og:image paths
    ogImageUrl: base.seo.siteUrl + base.seo.ogImage,
  },
};
