/* Mission 3: how contracts end (discharge). */
window.MISSIONS = window.MISSIONS || {};
window.MISSIONS.m3 = {
 id: 'm3',
 title: 'How contracts end',
 quizN: 10,
 doneLine: 'You can now name the primary means of discharge, the six other exits, the three forms of mutual agreement, and tell frustration from “just more expensive”.',
 ch: [
  {
   id: 'c1', t: 'The main way: performance', concepts: ['m7-performance', 'm7-tender-payment', 'm7-tender-act'],
   sum: 'Most contracts end the happy way: everyone does exactly what they promised. Plus the $550,000-cheque tutorial case.',
   steps: [
    { k: 'comic', t: 'The happy ending', take: 'The primary (fundamental) means of discharge is the “P word”: Performance.',
      scene: { bg: 'site', cast: { s: { who: 'sub', x: 18, name: 'Concrete sub' }, r: { who: 'ron', x: 82, name: 'General contractor' } },
       beats: [
        { cap: 'A concrete sub pours the foundation exactly to spec, on time.', say: ['s', 'Foundation’s poured, just like the drawings.'], mood: { s: 'h' } },
        { say: ['r', 'Looks perfect. Here’s your payment.'], prop: { id: 'b', k: 'icon', icon: 'bag', x: 50, y: 40, w: 18, label: 'Paid in full' }, mood: { r: 'h' } },
        { clear: true, cap: 'Both sides did exactly what they promised. Nothing is left to claim: the contract is **discharged by performance**.', stamp: { t: 'DISCHARGED', g: 1, y: 30 } }
       ] } },
    { k: 'build', t: 'Performance, step by step', take: 'Performance must be exact. “Close enough” doesn’t count.',
      fig: { type: 'flow', items: [
       ['The act', 'The work is done or the goods are delivered', 'Tender of performance: doing the work when and where the contract says.'],
       ['The payment', 'The money is handed over', 'Tender of payment: the exact amount, in the agreed method.'],
       ['Discharged', 'Nothing left to claim', 'Discharge = the main obligations end, so the contractual relationship is over.']
      ] } },
    { k: 'comic', t: 'Tutorial case: the $550,000 cheque', take: 'Tender of payment must be exact and in the agreed method. The seller can reject anything else.',
      scene: { bg: 'office', cast: { w: { who: 'buyer', x: 18, name: 'Wilson (buyer)' }, j: { who: 'seller', x: 82, name: 'Jackson (seller)' } },
       beats: [
        { cap: 'Wilson agrees to buy Jackson’s business for $500,000. Closing day arrives.', say: ['w', 'Here’s our certified cheque!'], mood: { w: 'h' } },
        { prop: { id: 'c', k: 'cheque', x: 50, y: 40, w: 32, amt: '$550,000', to: 'Jackson' }, sfx: { t: 'OOPS', x: 50, y: 32 } },
        { say: ['j', 'That’s not the agreed amount. I can refuse it.'], mood: { j: 'a' } },
        { clear: true, cap: 'An **improper tender**: payment must be exact. Jackson can reject it, and may even be able to walk away from the deal.', stamp: { t: 'IMPROPER TENDER', y: 30 } }
       ] } },
    { k: 'comic', t: 'The drywaller’s room', take: 'Who is blocking whom? The party who interferes with the other’s performance may be the one in breach.',
      scene: { bg: 'site', cast: { d: { who: 'sub', x: 18, name: 'Drywall sub' }, r: { who: 'ron', x: 82, name: 'General contractor' } },
       beats: [
        { cap: 'The drywaller shows up on schedule to finish Room 204.', say: ['d', 'Ready to finish Room 204!'], mood: { d: 'h' } },
        { prop: { id: 'b', k: 'icon', icon: 'box', x: 50, y: 38, w: 24, label: 'Stacked to the ceiling' }, say: ['r', 'Oh. We’re storing materials in there.'], mood: { d: 's' } },
        { clear: true, cap: 'The drywaller **tendered performance** and was blocked. Interfering with the other side’s performance can itself be a **breach**.', stamp: { t: 'GC’S PROBLEM', y: 30 } }
       ] } },
    { k: 'idea', c: 'm7-performance' },
    { k: 'check', c: 'm7-performance' },
    { k: 'idea', c: 'm7-tender-payment' },
    { k: 'check', c: 'm7-tender-payment' },
    { k: 'type', q: 'A supply contract says payment is “cash on delivery.” When the lumber arrives, the buyer hands the driver a personal cheque. Has the buyer performed? Why?', a: '**No.** Payment has to follow the **terms of the agreement**. Unless the contract allows a cheque, the seller can reject it. Using the wrong method of payment means the buyer hasn’t performed.', kw: [['no', 'not', 'hasnt', 'fail', 'didnt'], ['terms', 'agreement', 'method', 'cash', 'proper', 'contract says', 'legal tender']], need: 2, h: 'What did the contract itself say about how to pay?' }
   ]
  },
  {
   id: 'c2', t: 'Six other exits', concepts: ['m7-six-methods'],
   sum: 'Performance isn’t the only way out. Learn the six other exits and a memory line to hold them.',
   steps: [
    { k: 'build', t: 'Six other ways out of a contract', take: 'Memory line: “My Friend Sam Prefers Real Lawyers.”',
      fig: { type: 'tree', root: 'Besides performance, a contract can end by…', items: [
       ['Mutual agreement', 'Everyone agrees to walk away (abandonment)', '**M**y: its three forms are waiver, novation and material alteration.'],
       ['Frustration', 'It becomes impossible to perform', '**F**riend: an unforeseen event nobody anticipated.'],
       ['Condition subsequent', 'Something happens AFTER and changes or ends it', '**S**am: SUBsequent = after.'],
       ['Condition precedent', 'Something must happen BEFORE it’s firm', '**P**refers: PREcedent = before. Financing is the classic one.'],
       ['A right', 'A clause or statute lets one side end it', '**R**eal: usually with written notice and a time limit.'],
       ['Operation of law', 'The law itself ends it', '**L**awyers: bankruptcy, a court judgment, war or sanctions, illegality. And breach? Only a “maybe”.']
      ] } },
    { k: 'note', kick: 'Memory line', t: 'My Friend Sam Prefers Real Lawyers', big: 'Mutual agreement · Frustration · Subsequent · Precedent · Right · Law.', pts: ['Performance is the **primary** means. These are the six **other** ways.', 'Breach is only a “maaaybe”: it gives the injured party new rights, and a court **may** then discharge the contract.'], tip: 'P first, then My Friend Sam Prefers Real Lawyers.' },
    { k: 'idea', c: 'm7-six-methods' },
    { k: 'check', c: 'm7-six-methods' }
   ]
  },
  {
   id: 'c3', t: 'Mutual agreement: three forms', concepts: ['m7-mutual-agreement', 'm7-waiver', 'm7-novation', 'm7-material-alteration'],
   sum: 'Walking away together: waiver, novation and material alteration, and how to tell them apart.',
   steps: [
    { k: 'comic', t: '“Let’s just call it off”', take: 'If everyone agrees to end or replace the deal, it’s mutual agreement. Then ask: which form?',
      scene: { bg: 'office', cast: { r: { who: 'ron', x: 18, name: 'General contractor' }, s: { who: 'sub', x: 82, name: 'Sub' } },
       beats: [
        { cap: 'A general contractor and a sub have a contract for next year’s job. Things have gone sour.', say: ['r', 'This isn’t working.'], mood: { r: 'w', s: 'w' } },
        { say: ['s', 'Agreed. Let’s just call it off.'] },
        { clear: true, cap: '**Mutual agreement** (abandonment): everyone agrees to release each other and give up their rights. Three forms: **waiver, novation, material alteration**.', stamp: { t: 'ABANDONED', g: 1, y: 30 } }
       ] } },
    { k: 'comic', t: 'Waiver: the handshake that isn’t enough', take: 'Waiver = everybody agrees + in writing + under seal.',
      scene: { bg: 'office', cast: { o: { who: 'owner', x: 18, name: 'Owner' }, r: { who: 'ron', x: 82, name: 'Contractor' } },
       beats: [
        { cap: 'Over coffee, the owner makes an offer.', say: ['o', 'Forget the rest of the contract. You owe me nothing.'], mood: { o: 'h' } },
        { say: ['r', 'Deal!'], prop: { id: 'h', k: 'icon', icon: 'shake', x: 50, y: 40, w: 24, label: 'Handshake only' }, mood: { r: 'h' } },
        { clear: true, cap: 'Not safe. A **waiver** should be **in writing and under seal**, signed by everyone. Otherwise it’s only a gratuitous promise, and the written contract still stands.', stamp: { t: 'NOT SAFE', y: 30 } }
       ] } },
    { k: 'comic', t: 'Novation: the change order', take: 'Novation = a small change to the terms or parties + everyone consents.',
      scene: { bg: 'office', cast: { o: { who: 'owner', x: 15, name: 'Owner' }, a: { who: 'agent', x: 50, name: 'Architect', flip: false }, r: { who: 'ron', x: 85, name: 'Contractor' } },
       beats: [
        { cap: 'Halfway through the job, the owner wants a different window package.', say: ['o', 'Let’s switch the windows.'] },
        { clear: true, cap: 'The owner, the architect and the contractor all sign a change order with a new price.', prop: { id: 'co', k: 'scroll', x: 50, y: 5, w: 30, title: 'Change order', sub: 'new windows · new price' }, mood: { o: 'h', r: 'h', a: 'h' } },
        { clear: true, cap: 'A **novation**: the terms of the existing agreement change, with everyone’s consent. Your prof’s memory aid: a change order is a novation.', stamp: { t: 'NOVATION', g: 1, y: 52 } }
       ] } },
    { k: 'build', t: 'Novation vs material alteration', take: 'Small change → novation. A change that goes to the root → material alteration.',
      fig: { type: 'vs', a: 'Novation', b: 'Material alteration', rows: [
       ['Size of the change', 'Small: terms or parties', 'Big: it goes to the root', 'Ask: is it still really the same deal?'],
       ['Example', 'A signed change order, or a new firm stepping into the contract', 'Adding a whole new building to a renovation contract', 'The parties can stay the same in a material alteration.'],
       ['What happens', 'The deal is amended and replaced, with everyone’s consent', 'The old contract is discharged and replaced by what’s really a new one', 'Both are forms of mutual agreement.']
      ] } },
    { k: 'idea', c: 'm7-mutual-agreement' },
    { k: 'check', c: 'm7-mutual-agreement' },
    { k: 'idea', c: 'm7-waiver' },
    { k: 'check', c: 'm7-waiver' },
    { k: 'idea', c: 'm7-novation' },
    { k: 'check', c: 'm7-novation' },
    { k: 'idea', c: 'm7-material-alteration' },
    { k: 'check', c: 'm7-material-alteration' },
    { k: 'type', q: 'Name the three forms of discharge by mutual agreement (abandonment).', a: '**Waiver**, **novation** and **material alteration** of terms.', kw: [['waiv'], ['novat'], ['alter']], need: 3, h: 'One gives rights up, one swaps terms or parties, one changes the deal at its root.' },
    { k: 'type', q: 'Your company takes over another contractor’s half-finished contract. The owner, the original contractor and your company all sign off on swapping you in. What is this called?', a: '**Novation**: a mutual agreement to change the parties (or terms) of an existing agreement, with everyone’s consent.', kw: [['novat']], need: 1, h: 'Same deal, new party, everyone consents.' }
   ]
  },
  {
   id: 'c4', t: 'Frustration', concepts: ['m7-frustration', 'm7-force-majeure', 'm7-impossible-vs-costly'],
   sum: 'When performance becomes impossible, and why “more expensive” or “delayed” is not the same thing.',
   steps: [
    { k: 'comic', t: 'The warehouse fire', take: 'Frustration = impossible + unforeseen by everyone. Both sides are released, and nobody breached.',
      scene: { bg: 'site', cast: { p: { who: 'sub', x: 18, name: 'Painter' }, o: { who: 'owner', x: 82, name: 'Owner' } },
       beats: [
        { cap: 'You’re booked to paint a warehouse on Monday.', say: ['p', 'See you Monday with the paint!'], mood: { p: 'h' } },
        { cap: 'Saturday night…', prop: { id: 'f', k: 'icon', icon: 'fire', x: 50, y: 38, w: 18, label: 'Burned down' }, sfx: { t: 'FWOOSH!', x: 50, y: 30 }, mood: { p: 's', o: 's' } },
        { say: ['o', 'It’s gone, and we won’t rebuild.'], mood: { o: 'w' } },
        { clear: true, cap: 'The contract is **frustrated**: an unforeseen event made it impossible. Both are released, and the painter can’t sue for the lost job.', stamp: { t: 'FRUSTRATED', y: 30 } }
       ] } },
    { k: 'comic', t: 'Tutorial case: the leased car', take: 'Frustration isn’t a breach, so nobody can sue for the extra cost.',
      scene: { bg: 'yard', cast: { x: { who: 'seller', x: 18, name: 'X (owner of the car)' }, y: { who: 'buyer', x: 82, name: 'Y' } },
       beats: [
        { cap: 'X agrees to lease her car to Y for July, for $300 paid before the end of June.', prop: { id: 'c', k: 'scroll', x: 50, y: 38, w: 30, title: 'July lease', sub: '$300' }, mood: { x: 'h', y: 'h' } },
        { cap: 'End of June: X is in an accident. The car is badly damaged.', drop: ['c'], sfx: { t: 'CRASH!', x: 50, y: 40 }, mood: { x: 's' } },
        { say: ['y', 'Now I have to rent a pricier van! I’ll sue!'], mood: { y: 'a' } },
        { clear: true, cap: '**Frustration**: the destruction made performance impossible. Both are released, Y doesn’t pay, and Y can’t sue for the extra cost.', stamp: { t: 'FRUSTRATED', y: 30 } }
       ] } },
    { k: 'comic', t: 'Kiewit: the rock layer', take: 'Harder or more expensive is NOT impossible (Peter Kiewit v Eakins).',
      scene: { bg: 'site', cast: { r: { who: 'ron', x: 18, name: 'Piling contractor' }, j: { who: 'judge', x: 82, name: 'Judge' } },
       beats: [
        { cap: 'A contractor driving piles hits ground far harder than expected.', prop: { id: 'k', k: 'icon', icon: 'rock', x: 50, y: 40, w: 22, label: 'Rock layer' }, say: ['r', 'Every pile now costs triple! The contract is frustrated!'], mood: { r: 'a' } },
        { say: ['j', 'Can the piles still be driven?'] },
        { say: ['r', 'Well… yes. It just costs more.'], mood: { r: 'w' } },
        { clear: true, cap: '**Not frustrated.** Harder or more expensive isn’t impossible, so the contractor is held to its price. (Martin Grant: years of delay didn’t count either.)', stamp: { t: 'NOT FRUSTRATED', y: 30 } }
       ] } },
    { k: 'build', t: 'Frustrated or not?', take: 'Ask: is it physically impossible, or just no longer worth it? Only impossible counts.',
      fig: { type: 'calc', items: [
       ['The building burns down before the job', 'Frustrated', 'An unforeseen event made it impossible.', 'tot'],
       ['A new law bans the material the job depends on', 'Frustrated', 'Force majeure: a change in law that makes the contract illegal.', 'tot'],
       ['You hit rock and costs triple', 'Not frustrated', 'Peter Kiewit v Eakins: harder or more expensive isn’t impossible.', 'neg'],
       ['The job is delayed for years and the price no longer pays', 'Not frustrated', 'Martin Grant: the court won’t add a term the parties never wrote.', 'neg'],
       ['You can’t get credit or financing', 'Not frustrated', 'Shortage of money isn’t impossibility.', 'neg'],
       ['You caused the problem yourself', 'Not frustrated', 'Self-induced frustration doesn’t count.', 'neg']
      ] } },
    { k: 'build', t: 'Force majeure: the big outside events', take: 'Force majeure: illness or death · Act of God · change in law.',
      fig: { type: 'chips', items: [
       ['Illness or death', 'The person who must perform can’t', 'Matters most for personal services.'],
       ['Act of God', 'The subject matter is destroyed or unfit', 'Fire, flood, lightning. Insurance and force majeure clauses deal with these.'],
       ['Change in law', 'The contract becomes illegal', 'Example: a new law bans the material the job depends on.']
      ] } },
    { k: 'idea', c: 'm7-frustration' },
    { k: 'check', c: 'm7-frustration' },
    { k: 'idea', c: 'm7-force-majeure' },
    { k: 'check', c: 'm7-force-majeure' },
    { k: 'idea', c: 'm7-impossible-vs-costly' },
    { k: 'check', c: 'm7-impossible-vs-costly' },
    { k: 'type', q: 'A banquet hall you booked for a company event is struck by lightning and burns down the week before. Which method of discharge applies, and what is its other name?', a: '**Frustration**, also called **impossibility of performance**. An unforeseen event (an Act of God, a force majeure) made it impossible, through no one’s fault.', kw: [['frustrat'], ['impossib']], need: 2, h: 'An unforeseen event made it impossible. What’s that called, twice?' },
    { k: 'type', q: 'A contractor hits an unexpected rock layer that doubles the cost of a foundation job and claims the contract is frustrated. Will they succeed? Name the case.', a: '**No.** More difficult and more expensive isn’t impossible. **Peter Kiewit Sons’ Co. v Eakins Construction**.', kw: [['no', 'not', 'wont', 'fail'], ['kiewit', 'eakins', 'difficult', 'expensive', 'cost', 'harder']], need: 2, h: 'Is it impossible, or just more expensive? The case is named after a piling contractor.' }
   ]
  },
  {
   id: 'c5', t: 'Terms and conditions', concepts: ['m7-implied-express', 'm7-condition-precedent', 'm7-condition-subsequent'],
   sum: 'Terms the parties wrote, terms the law assumes, and conditions that work before or after the deal is firm.',
   steps: [
    { k: 'comic', t: 'The unlicensed electrician', take: 'Express = said or written. Implied = assumed by the court (statute, common law, industry practice).',
      scene: { bg: 'site', cast: { r: { who: 'ron', x: 18, name: 'You' }, e: { who: 'sub', x: 82, name: 'Electrician' } },
       beats: [
        { cap: 'Your electrical contract never mentions a licence.', prop: { id: 'c', k: 'scroll', x: 50, y: 38, w: 30, title: 'Contract', sub: '(no licence clause)' } },
        { say: ['e', 'A licence? It’s not in the contract!'], mood: { e: 'h' } },
        { say: ['r', 'You still need one to do this work in Ontario.'], mood: { r: 'a' } },
        { clear: true, cap: 'Being licensed is an **implied term**: nobody wrote it, but the law treats it as part of the deal. So he’s in breach.', stamp: { t: 'IMPLIED TERM', y: 30 } }
       ] } },
    { k: 'build', t: 'Express vs implied terms', take: 'Express terms (like a force majeure clause) can end a contract too.',
      fig: { type: 'vs', a: 'Express terms', b: 'Implied terms', rows: [
       ['Where they come from', 'The parties said or wrote them', 'The court assumes them', 'Implied terms come from statute, common law or industry practice.'],
       ['Example', 'A force majeure clause; “paid within 30 days”', 'The subject matter exists; you’re legally able to perform (licensed)', 'Your prof’s Kahoot asked about this pair.'],
       ['Can the court add one?', 'Already there', 'Only if the express terms leave room for it', 'Martin Grant: no implied term the written terms don’t allow.']
      ] } },
    { k: 'comic', t: 'Condition precedent: subject to financing', take: 'PREcedent = before. If it fails, the contract never becomes firm.',
      scene: { bg: 'yard', cast: { b: { who: 'buyer', x: 18, name: 'Buyer' }, s: { who: 'seller', x: 82, name: 'Seller' } },
       beats: [
        { cap: 'A buyer offers $500,000 for a house, “subject to financing within 30 days.” The seller accepts.', prop: { id: 'h', k: 'icon', icon: 'house', x: 50, y: 38, w: 22, label: '$500,000' }, mood: { b: 'h', s: 'h' } },
        { cap: 'Day 25: the bank says no.', say: ['b', 'The bank turned me down!'], mood: { b: 's' } },
        { clear: true, cap: 'The **condition precedent** wasn’t met, so the contract never became firm. Everyone is released.', stamp: { t: 'NEVER FIRM', g: 1, y: 30 } }
       ] } },
    { k: 'comic', t: 'Condition subsequent: the walkthrough surprise', take: 'SUBsequent = after. The deal is already on, and the event changes or ends it.',
      scene: { bg: 'yard', cast: { b: { who: 'buyer', x: 18, name: 'Buyer' }, s: { who: 'seller', x: 82, name: 'Seller' } },
       beats: [
        { cap: 'The house deal is firm. The agreement says there’s no UFFI insulation.', prop: { id: 'c', k: 'scroll', x: 50, y: 38, w: 30, title: 'Firm deal', sub: '“no UFFI”' }, mood: { b: 'h' } },
        { cap: 'On the walkthrough before closing…', drop: ['c'], prop: { id: 'u', k: 'sign', x: 50, y: 38, w: 30, title: 'FOUND', lines: ['UFFI insulation'] }, say: ['b', 'That’s UFFI!'], mood: { b: 's' } },
        { clear: true, cap: 'A **condition subsequent**: an event after the contract is formed that changes the parties’ rights, or can end the deal.', stamp: { t: 'CAN END IT', y: 30 } }
       ] } },
    { k: 'build', t: 'Precedent vs subsequent: timing is everything', take: 'A SUBcontractor comes after the prime. SUBsequent comes after the contract.',
      fig: { type: 'timeline', items: [
       ['Before', 'Condition PRECEDENT must be met', 'Financing, a home inspection. If it isn’t met, the contract never becomes firm.'],
       ['Firm', 'The contract is now binding', 'The line between the two kinds of condition.'],
       ['After', 'Condition SUBSEQUENT happens', 'It alters rights or duties, or can terminate the contract.']
      ] } },
    { k: 'idea', c: 'm7-implied-express' },
    { k: 'check', c: 'm7-implied-express' },
    { k: 'idea', c: 'm7-condition-precedent' },
    { k: 'check', c: 'm7-condition-precedent' },
    { k: 'idea', c: 'm7-condition-subsequent' },
    { k: 'check', c: 'm7-condition-subsequent' },
    { k: 'type', q: 'Tell a condition precedent apart from a condition subsequent.', a: 'A condition **precedent** must be satisfied **before** the contract comes into effect (e.g. financing); if it isn’t met, the parties are released. A condition **subsequent** happens **after** the contract is made and alters rights or duties, or ends the contract.', kw: [['before'], ['after', 'later', 'occur', 'happen', 'terminat', 'alter']], need: 2, h: 'PRE = before. SUB = after.' },
    { k: 'type', q: 'An offer to buy a house is “conditional on a satisfactory home inspection within 10 days.” What kind of condition is this?', a: 'A **condition precedent**. It must be satisfied before the contract becomes firm; if it isn’t met, both parties are released.', kw: [['precedent']], need: 1, h: 'Does it have to happen before or after the deal is firm?' }
   ]
  },
  {
   id: 'c6', t: 'The last exits, and two traps', concepts: ['m7-right', 'm7-operation-law', 'm7-breach', 'm7-laches', 'm7-verbal-replacement'],
   sum: 'A right, the law itself, and “maybe” breach. Then laches and the danger of verbal deals.',
   steps: [
    { k: 'comic', t: 'A right: the 60-day notice', take: 'Right = one party uses a clause or statute to end it, usually with written notice in a time limit.',
      scene: { bg: 'office', cast: { t: { who: 'buyer', x: 18, name: 'Tenant' }, l: { who: 'owner', x: 82, name: 'Landlord' } },
       beats: [
        { cap: 'A tenant wants out of her lease. Nobody breached, and nothing is impossible.', prop: { id: 'n', k: 'sign', x: 50, y: 38, w: 32, title: 'NOTICE', lines: ['Moving out in 60 days'] }, say: ['t', 'Here’s my written notice.'] },
        { say: ['l', 'That’s what the lease and the Act allow.'], mood: { l: 'n' } },
        { clear: true, cap: 'Discharge **by a right**: a termination clause or statute lets one side end it, usually with written notice and a time limit (like CCDC 2’s GC 7.1 and 7.2).', stamp: { t: 'A RIGHT', g: 1, y: 30 } }
       ] } },
    { k: 'comic', t: 'Operation of law: the bankrupt framer', take: 'Nobody chose it. The law did: bankruptcy, a judgment, war or sanctions, illegality.',
      scene: { bg: 'site', cast: { r: { who: 'ron', x: 18, name: 'General contractor' }, f: { who: 'sub', x: 82, name: 'Framer' } },
       beats: [
        { cap: 'Halfway through the project, the framing contractor declares bankruptcy.', say: ['f', 'We’re bankrupt. It’s out of our hands.'], mood: { f: 'w' } },
        { say: ['r', 'Neither of us chose to end this…'], mood: { r: 'w' } },
        { clear: true, cap: 'Discharge **by operation of law**: the law itself (the Bankruptcy and Insolvency Act) ends the contract.', stamp: { t: 'BY LAW', y: 30 } }
       ] } },
    { k: 'comic', t: 'Breach: only a “maybe”', take: 'Breach → new rights to sue → MAYBE discharge (a court decides).',
      scene: { bg: 'office', cast: { a: { who: 'agent', x: 18, name: 'Designer' }, c: { who: 'owner', x: 82, name: 'Client' } },
       beats: [
        { cap: 'You deliver $50,000 of design work.', say: ['c', 'I can’t pay right now. I’ll get you later.'], mood: { a: 's' } },
        { think: ['a', 'So is the contract over?'] },
        { clear: true, cap: 'Not automatically. **Breach** gives you **new rights** (to sue for damages). A court **may** then discharge the contract.', stamp: { t: 'MAYBE', y: 30 } }
       ] } },
    { k: 'build', t: 'Two traps: waiting too long, and going verbal', take: 'Changed the deal on site? Put it in writing the same day.',
      fig: { type: 'cols', cols: [
       { h: 'Laches: snooze and you lose', items: [['Unreasonable delay in enforcing a right can cost you that right', 'Laches bars the right of action; it doesn’t void the contract.'], ['Today, statutes set the deadline', 'Ontario: generally 2 years from discovery, with a 15-year ultimate limit.']] },
       { h: 'The verbal-deal trap', items: [['A verbal change is easy to make and hard to prove', 'It’s your word against theirs.'], ['Some contracts must be in writing to be enforceable', 'You could end up with no enforceable contract at all.'], ['A verbal release is only a gratuitous promise', 'Use a signed change order or an email.']] }
      ] } },
    { k: 'idea', c: 'm7-right' },
    { k: 'check', c: 'm7-right' },
    { k: 'idea', c: 'm7-operation-law' },
    { k: 'check', c: 'm7-operation-law' },
    { k: 'idea', c: 'm7-breach' },
    { k: 'check', c: 'm7-breach' },
    { k: 'idea', c: 'm7-laches' },
    { k: 'check', c: 'm7-laches' },
    { k: 'idea', c: 'm7-verbal-replacement' },
    { k: 'check', c: 'm7-verbal-replacement' },
    { k: 'type', q: 'Halfway through your project, the framing contractor declares bankruptcy. Which method of discharge is this?', a: 'Discharge by **operation of law**: the law (the Bankruptcy and Insolvency Act) ends the contract.', kw: [['operation', 'by law', 'bankruptcy act', 'insolvency']], need: 1, h: 'Nobody chose it. What did?' },
    { k: 'type', q: 'Define the doctrine of laches. How do we deal with these situations today?', a: '**Laches** is undue (unreasonable) **delay** in enforcing a right: wait too long and a court may refuse to hear you. Today, **limitation periods** set by statute handle it (in Ontario, generally 2 years from discovery).', kw: [['delay', 'late', 'wait', 'too long', 'time'], ['limitation', 'statute', '2 year', 'two year']], need: 2, h: 'It’s about how long you can wait. Today a statute sets the actual period.' }
   ]
  }
 ],
 replay: [
  { bg: 'site', cast: { s: { who: 'sub', x: 18, mood: 'h' }, r: { who: 'ron', x: 82, mood: 'h' } }, beats: [{ prop: { id: 'b', k: 'icon', icon: 'bag', x: 50, y: 34, w: 18, label: 'Paid' } }, { stamp: { t: 'PERFORMANCE', g: 1, y: 30 } }], cap: 'The primary way a contract ends: performance. Exact, not “close enough”.' },
  { bg: 'office', cast: { o: { who: 'owner', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 26, w: 52, title: 'Six other exits', lines: ['My Friend Sam', 'Prefers Real Lawyers'] } }], cap: 'Mutual agreement, Frustration, Subsequent, Precedent, Right, Law. Breach is only a “maybe”.' },
  { bg: 'office', cast: { o: { who: 'owner', x: 15 }, a: { who: 'agent', x: 50, flip: false }, r: { who: 'ron', x: 85 } }, beats: [{ prop: { id: 'c', k: 'scroll', x: 50, y: 6, w: 30, title: 'Change order', sub: 'everyone signs' } }], cap: 'Mutual agreement has three forms: waiver (in writing, under seal), novation (a small change), material alteration (a big one).' },
  { bg: 'site', cast: { p: { who: 'sub', x: 18, mood: 's' } }, beats: [{ prop: { id: 'f', k: 'icon', icon: 'fire', x: 60, y: 34, w: 18, label: 'Burned down' } }, { stamp: { t: 'FRUSTRATED', y: 72 } }], cap: 'Frustration: impossible and unforeseen. Both sides are released.' },
  { bg: 'site', cast: { r: { who: 'ron', x: 18, mood: 'w' } }, beats: [{ prop: { id: 'k', k: 'icon', icon: 'rock', x: 60, y: 34, w: 22, label: 'Costs triple' } }, { stamp: { t: 'NOT FRUSTRATED', y: 72 } }], cap: 'Kiewit: harder or more expensive is not impossible. Martin Grant: delay doesn’t count either.' },
  { bg: 'yard', cast: { b: { who: 'buyer', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 26, w: 52, title: 'Conditions', lines: ['PREcedent = before it’s firm', 'SUBsequent = after'] } }], cap: 'No financing? A failed condition precedent means it never became firm.' },
  { bg: 'office', cast: { t: { who: 'buyer', x: 18 } }, beats: [{ prop: [{ id: 'n', k: 'icon', icon: 'cal', x: 46, y: 30, w: 18, label: 'A right' }, { id: 'l', k: 'icon', icon: 'gavel', x: 78, y: 30, w: 18, label: 'By law' }] }], cap: 'A right (notice, termination clause) and operation of law (bankruptcy, illegality) end contracts too.' },
  { bg: 'office', cast: { r: { who: 'ron', x: 18, mood: 'w' } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 26, w: 52, title: 'Two traps', lines: ['Laches: don’t wait too long', 'Verbal deal: put it in writing'] } }], cap: 'Waiting too long can cost you the right to sue. Verbal changes are hard to prove.' }
 ]
};
