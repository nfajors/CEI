/* ============================================================
   WHAT'S NEW + NEW BADGES — read by assets/js/features.js.
   EDITING: add a line at the top of CHANGELOG whenever the guidebook
   changes. Newest first. Dates are ISO (YYYY-MM-DD). The footer
   "Updated …" stamp and the What's New strip both read from it.
   ============================================================ */
const CHANGELOG = [
  { date: '2026-12-18', text: 'The <a href="#spotlight">America\'s Seed Fund spotlight</a> now shows NSF\'s next full-proposal deadline, March 4, 2027. New since November 30: a Project Pitch needs your company\'s Unique Entity ID (UEI) from SAM.gov, and the person submitting it must certify that they are a company officer.' },
  { date: '2026-12-17', text: 'Applications for the spring 2027 <a href="#ea">Leslie Flegel Entrepreneurship Alliance</a> are closed; the next round opens in fall 2027. The workshop decks are up as PDFs for <a href="#ea-week-1">Week 1</a>, <a href="#ea-week-3">Week 3</a>, <a href="#ea-week-4">Week 4</a>, <a href="#ea-week-5">Week 5</a>, and <a href="#ea-week-6">Week 6</a>. The break-even calculator moves to Week 4, where the pricing work session uses it, and the customer-interview handout in Week 2 now comes in Word too.' },
  { date: '2026-11-25', text: 'Every EA workshop now has slides. <a href="#ea-week-7">Week 7</a> covers the test pitch: scoring with the judge sheet, giving and taking feedback, and the 18 days to the final. <a href="#ea-week-8">Week 8</a> covers the run-through, the Wednesday deadline, the morning of the final, and getting paid.' },
  { date: '2026-11-25', text: '<a href="#ea-week-5">Week 5</a> of the EA now has slides: B.A.I.L.L. and what a banker looks for, accounting basics, break-even with the two worked examples, cash flow and runway, LLC or C-Corp, and projections built on assumptions a judge can test.' },
  { date: '2026-11-25', text: 'New on the EA tab: <a href="#ea-week-4">Week 4, Pricing and scaling</a>, the workshop that is new in 2027, with a slide deck on value-based pricing, tiers, price tests, unit economics, and what breaks at ten times the customers.' },
  { date: '2026-11-25', text: 'Four more EA workshop decks are up: <a href="#ea-week-1">Week 1, Start with the problem</a>; two for <a href="#ea-week-2">Week 2</a>, Find your beachhead and Go talk to customers; and <a href="#ea-week-3">Week 3, Test the riskiest assumption first</a>. <a href="#ea-misc">Miscellaneous</a> adds Find a Problem Worth Solving, with a Problem Gallery slide to fill in before you apply.' },
  { date: '2026-11-24', text: 'The EA tab is updated for spring 2027: <a href="#ea-awards">awards and judging</a> (the top five businesses share $40,000, scored on seven criteria out of 100, with a scoring sheet you can use on practice pitches), who can apply, the 2027 workshop schedule with Pricing and Scaling as the new Week 4, and the new pitch format of 10 minutes plus 4 of judge Q&amp;A.' },
  { date: '2026-11-24', text: 'The first EA workshop slides are up: <a href="#ea-week-6">Week 6, Learning to pitch</a>, walks through the Sequoia template every final pitch follows, slide by slide, with the murder board, judge Q&amp;A, and the rules for the final. A new <a href="#ea-misc">Miscellaneous</a> block at the end of the EA tab adds four Trulaske talks: Ben Horowitz on great entrepreneurs, the one-person services-as-software company, AI as a superpower, and David Deming on picking leaders.' },
  { date: '2026-11-16', text: 'All eight <a href="#ea-weeks">EA workshops</a> are now on the EA tab, from the Business Model Canvas to the final run-through: how each night runs, what it covers, and four files to download: a printable canvas, a customer-interview guide, a break-even calculator, and a profit-and-loss template.' },
  { date: '2026-10-30', text: 'Nineteen new finance terms in <a href="#glossary">the glossary</a>, from cash flow and break-even to valuation caps, preferred stock, revenue-based financing, and the power law that drives venture capital.' },
  { date: '2026-10-22', text: 'A simpler menu: fifteen links became four dropdowns (Start here, Programs, Learn, People) plus the EA tab, each link with a line on what you will find. The page now runs in the same order.' },
  { date: '2026-10-22', text: 'New: <a href="#ea">the EA tab</a>. The Leslie Flegel Entrepreneurship Alliance in one place: spring 2027 dates, what the application asks, and the eight workshops week by week, each linked to the Playbook questions, glossary terms, and calculators that go deeper.' },
  { date: '2026-10-06', text: 'In the spotlight: <a href="#spotlight">America\'s Seed Fund</a>, NSF\'s SBIR/STTR program. Up to $305,000 in equity-free funding for deep-tech startups, with the November 4 deadline on the board.' },
  { date: '2026-10-06', text: 'Corrected prize amounts: Entrepreneurship Quest has a $30,000 prize pool, and the Leslie Flegel Entrepreneurship Alliance awards $40,000.' },
  { date: '2026-10-06', text: 'The Entrepreneurship Alliance is now the Leslie Flegel Entrepreneurship Alliance, honoring S. Leslie Flegel (AB 1959), who grew Source Interlink from $2 million to $2 billion in sales and has long backed entrepreneurship at Trulaske. He now appears among <a href="#alumni">the alumni founders</a>.' },
  { date: '2026-09-14', text: 'A front door for the curious: Phase 0, a semester-math calculator, three first-year Playbook questions, who-to-talk-to doors, mentor booking, courses for credit, a wins feed, an outcomes dashboard, a calendar feed for deadlines, and eligibility, cost, and time on every resource.' },
  { date: '2026-07-30', text: 'Anandhi Upendran (BETA Program Director, School of Medicine) joined the support network.' },
  { date: '2026-07-28', text: 'New: a deadline board, a saved founder path, three founder calculators, and a student venture board.' },
  { date: '2026-06-17', text: 'Added national accelerators, startup job boards, and twelve student pitch competitions to Beyond the Guidebook.' },
  { date: '2026-06-01', text: 'The Playbook expanded to ten questions, and the AI section was reviewed against the current model landscape.' },
  { date: '2026-04-03', text: 'AODO MedTech won $7,000 at the Entrepreneurship Alliance Final.' }
];

/* Resources added recently, by exact card title -> ISO date.
   Anything dated within the last 45 days gets a NEW badge automatically.
   EDITING: add an entry here when you add a resource card. */
const RESOURCE_ADDED = {
  "America's Seed Fund (NSF SBIR/STTR)": '2026-10-06'
};
