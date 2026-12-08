/* Mission 4: agency, form and writing. */
window.MISSIONS = window.MISSIONS || {};
window.MISSIONS.m4 = {
 id: 'm4',
 title: 'Agency and writing',
 quizN: 10,
 doneLine: 'You can now spot the principal, agent and third party, name the four ways agency is created, list the 2 + 8 duties, and recite the seven elements.',
 ch: [
  {
   id: 'c1', t: 'Who’s who: P-A-T', concepts: ['m9-agency', 'm9-agent', 'm9-principal-third-party'],
   sum: 'Every agency has at least three parties. Learn who is who, and who the final contract is with.',
   steps: [
    { k: 'comic', t: 'Your cousin sells your truck', take: 'The agent only negotiates. The contract is between the principal and the third party.',
      scene: { bg: 'yard', cast: { p: { who: 'ron', x: 15, name: 'You' }, a: { who: 'agent', x: 50, name: 'Dara', flip: false }, t: { who: 'buyer', x: 85, name: 'Buyer' } },
       beats: [
        { cap: 'You’re selling your old truck, but you hate haggling. Your cousin Dara handles it for you.', say: ['p', 'Dara, get me a good price.'] },
        { clear: true, say: ['a', '$14,000. Deal?'], mood: { a: 'h' } },
        { say: ['t', 'Deal!'], mood: { t: 'h' } },
        { clear: true, cap: 'Who is the buyer’s deal actually with? **You.** Dara only negotiated it. The contract is between the principal and the third party.', stamp: { t: 'YOU ↔ BUYER', g: 1, y: 22 } }
       ] } },
    { k: 'build', t: 'The agency triangle', take: 'P-A-T: the Principal gives authority → the Agent negotiates → the Third party contracts with the Principal.',
      fig: { type: 'tri', nodes: [['Principal', 'the one represented'], ['Agent', 'acts for the principal'], ['Third party', 'the other side']], edges: [
       [0, 1, 'gives authority', 'The principal appoints the agent and gives it authority. Anyone can be an agent; often it’s an expert.'],
       [1, 2, 'negotiates', 'The agent deals with the third party, but only inside the authority it was given.'],
       [0, 2, 'the contract', 'The final contract is between the principal and the third party. The agent drops out.']
      ] } },
    { k: 'idea', c: 'm9-agency' },
    { k: 'check', c: 'm9-agency' },
    { k: 'idea', c: 'm9-agent' },
    { k: 'check', c: 'm9-principal-third-party' },
    { k: 'type', q: 'You hire a realtor to sell your condo. The realtor negotiates the deal with a buyer. Identify the principal, the agent and the third party.', a: 'Principal: **you** (the seller). Agent: **the realtor**. Third party: **the buyer**.', kw: [['you', 'me', 'seller', 'owner'], ['realtor'], ['buyer']], need: 3, h: 'Who is represented, who acts for them, and who is on the other side?' }
   ]
  },
  {
   id: 'c2', t: 'Four ways to create agency', concepts: ['m9-express-agency', 'm9-agency-by-conduct', 'm9-agency-necessity', 'm9-agency-operation-law'],
   sum: 'By express agreement, by conduct (implied), of necessity, and by operation of law.',
   steps: [
    { k: 'build', t: 'How an agency gets created', take: 'Express = said or signed · Conduct = implied · Necessity = emergency + property · Operation of law = the law creates it.',
      fig: { type: 'tree', root: 'Agency can be created…', items: [
       ['By express agreement', 'You say it or sign it', 'The standard way. Example: a buyer representation agreement with a realtor.'],
       ['By conduct (implied)', '“Agreement by silence”', 'You let someone act for you and accept the result. The course’s other name for it: implied agency.'],
       ['Of necessity', 'An emergency, to protect property', 'Most likely where a relationship already existed (a neighbour who already watches your house).'],
       ['By operation of law', 'The law itself creates it', 'No agreement at all, e.g. in an emergency.']
      ] } },
    { k: 'comic', t: 'Express: sign this first', take: 'Express agency = said or signed. The standard way.',
      scene: { bg: 'office', cast: { s: { who: 'seller', x: 18, name: 'Sara' }, r: { who: 'agent', x: 82, name: 'Realtor' } },
       beats: [
        { cap: 'Sara wants to buy a house. Before showing her anything, the realtor slides a form across the table.', prop: { id: 'f', k: 'scroll', x: 50, y: 38, w: 30, title: 'Buyer representation agreement', sub: 'sign here' }, say: ['r', 'Sign this first, please.'] },
        { say: ['s', 'Why do we need paperwork already?'], mood: { s: 'w' } },
        { clear: true, cap: 'A clear agreement is the **standard** way to create agency: **express agreement**. It sets what the agent may do and how it gets paid.', stamp: { t: 'EXPRESS', g: 1, y: 30 } }
       ] } },
    { k: 'comic', t: 'Conduct: Omar pays the bills', take: 'Conduct = implied = “agreement by silence”.',
      scene: { bg: 'office', cast: { o: { who: 'ron', x: 18, name: 'Omar' }, p: { who: 'rival', x: 82, name: 'Partner' } },
       beats: [
        { cap: 'Omar never signed anything with his business partner.', say: ['p', 'I ordered supplies for Omar again!'], mood: { p: 'h' } },
        { prop: { id: 'b', k: 'icon', icon: 'bag', x: 50, y: 40, w: 18, label: 'Omar pays' }, cap: 'Every week, Omar quietly pays the bill.' },
        { clear: true, cap: 'By letting the partner act for him and paying the bills, Omar created **agency by conduct**, also called **implied agency**.', stamp: { t: 'IMPLIED', y: 30 } }
       ] } },
    { k: 'comic', t: 'Necessity: the hurricane neighbour', take: 'Necessity = emergency + property + (ideally) an existing relationship.',
      scene: { bg: 'yard', cast: { n: { who: 'seller', x: 18, name: 'Neighbour' }, c: { who: 'sub', x: 82, name: 'Sandbag crew' } },
       beats: [
        { cap: 'A hurricane is two hours away. You’re on a plane with your phone off. Your neighbour already watches your house.', say: ['n', 'I can’t reach them! Sandbag the house!'], mood: { n: 'w' } },
        { say: ['c', 'That’ll be $600.'], prop: { id: 'h', k: 'icon', icon: 'house', x: 50, y: 40, w: 20, label: 'Saved' } },
        { clear: true, cap: 'When you land, you probably owe her the $600: she acted as your **agent of necessity**.', stamp: { t: 'NECESSITY', g: 1, y: 30 } }
       ] } },
    { k: 'idea', c: 'm9-express-agency' },
    { k: 'check', c: 'm9-express-agency' },
    { k: 'idea', c: 'm9-agency-by-conduct' },
    { k: 'check', c: 'm9-agency-by-conduct' },
    { k: 'idea', c: 'm9-agency-necessity' },
    { k: 'check', c: 'm9-agency-necessity' },
    { k: 'idea', c: 'm9-agency-operation-law' },
    { k: 'check', c: 'm9-agency-operation-law' },
    { k: 'type', q: 'Name the four ways an agency relationship can be created.', a: 'By **express agreement**, by **conduct** (implied), of **necessity**, and by **operation of law**.', kw: [['express'], ['conduct', 'implied'], ['necess'], ['operation', 'law']], need: 4, h: 'Said it, did it, emergency for property, and the law.' },
    { k: 'type', q: 'Define agency by conduct. What is another term for it?', a: 'Agency created by the principal’s **conduct**: allowing someone to act for it and accepting the outcome. Another term: **implied agency**.', kw: [['conduct', 'action', 'allow', 'accept', 'behav'], ['implied', 'imply', 'silence']], need: 2, h: 'Nobody signed. What did the principal do instead? And the slide’s word in brackets?' }
   ]
  },
  {
   id: 'c3', t: 'Duties: 2 and 8', concepts: ['m9-principal-duties', 'm9-agent-duties', 'm9-records-trust', 'm9-principal-first'],
   sum: 'Your prof said to know the responsibilities of both parties: the principal’s 2 duties and the agent’s 8.',
   steps: [
    { k: 'build', t: 'Who owes what', take: 'Principal = 2 P’s: Pay fees + Pay reasonable expenses. Agent = 8.',
      fig: { type: 'cols', cols: [
       { h: 'The principal’s 2 duties', items: [['Pay the agent’s fees', 'Duty 1.'], ['Pay the agent’s reasonable expenses', 'Duty 2. Define “reasonable” in writing, or you’ll argue about it.']] },
       { h: 'The agent’s 8 duties', items: [['Obey all lawful instructions', 'Lawful ones only.'], ['Keep information received for the principal', 'Keep it recorded and confidential.'], ['Keep in constant contact', 'Notice to the agent is notice to the principal.'], ['Maintain professional standards', ''], ['Provide personal service where contracted', 'You hired them for their personal skill.'], ['Keep accounts and records in trust', 'The agent must not profit from holding the principal’s money.'], ['Put the principal’s interests first', 'Ahead of and above its own.'], ['Avoid any conflict of interest', 'It can’t work for both sides.']] }
      ] } },
    { k: 'comic', t: 'Personal service: “meet Steve”', take: 'You hired the agent for its personal skill, so it owes you personal service.',
      scene: { bg: 'office', cast: { p: { who: 'buyer', x: 18, name: 'Young player' }, a: { who: 'agent', x: 82, name: 'Star agent' } },
       beats: [
        { cap: 'A promising young player signs with the best sports agent in the league.', say: ['p', 'I chose you because you’re the best!'], mood: { p: 'h' } },
        { say: ['a', 'Great. My buddy Steve will handle your negotiation.'], mood: { a: 'h' } },
        { mood: { p: 's' }, sfx: { t: 'STEVE?!', x: 22, y: 30 } },
        { clear: true, cap: 'That breaks **personal service**, one of the agent’s 8 duties.', stamp: { t: 'DUTY BROKEN', y: 30 } }
       ] } },
    { k: 'comic', t: 'Reasonable expenses: the $2,000 cameras', take: 'The principal must pay “reasonable” expenses. Define reasonable in the agreement.',
      scene: { bg: 'site', cast: { c: { who: 'ron', x: 18, name: 'Manager' }, o: { who: 'owner', x: 82, name: 'Owner' } },
       beats: [
        { cap: 'You manage a downtown project for an owner. Thieves keep stealing copper pipe.', prop: { id: 'b', k: 'icon', icon: 'bag', x: 50, y: 40, w: 18, label: '$2,000 a month' }, say: ['c', 'I installed security cameras.'] },
        { say: ['o', 'Not reasonable. That’s your problem.'], mood: { o: 'a', c: 'w' } },
        { clear: true, cap: 'Who’s right? Nobody can be sure, and that’s the problem. The agreement never defined **reasonable** expenses.', stamp: { t: 'DEFINE IT', y: 30 } }
       ] } },
    { k: 'note', kick: 'Memory line', t: 'The agent’s 8, in order', big: 'Obey · Keep info · Contact · Professional · Personal · Trust · Principal first · No conflicts.', pts: ['Duties 2 (keep information) and 6 (records in trust) go together: keep it private, keep it recorded, and keep the money separate.', 'Duties 7 and 8 go together: the principal comes first, and the agent works for one side only.'], tip: 'Principal: 2 P’s. Agent: 8 duties, “Obey” first.' },
    { k: 'idea', c: 'm9-principal-duties' },
    { k: 'check', c: 'm9-principal-duties' },
    { k: 'idea', c: 'm9-agent-duties' },
    { k: 'check', c: 'm9-agent-duties' },
    { k: 'check', c: 'm9-agent-duties', noTF: true },
    { k: 'type', q: 'What are the principal’s two duties to the agent?', a: 'Pay the agent’s **fees**, and pay (reimburse) the agent’s reasonable **expenses**.', kw: [['fee', 'commission', 'pay'], ['expense']], need: 2, h: 'Two P’s, both about money.' },
    { k: 'type', q: 'Name any five of the agent’s eight duties to the principal.', a: 'Obey lawful instructions; keep information received for the principal; keep in constant contact; maintain professional standards; provide personal service; keep accounts and records in trust; put the principal’s interests first; avoid conflicts of interest.', kw: [['obey', 'instruction'], ['information', 'confiden', 'secret', 'private'], ['contact', 'inform', 'communicat'], ['professional', 'standard'], ['personal'], ['trust', 'account', 'record'], ['first', 'ahead', 'interest'], ['conflict']], need: 5, h: 'Obey · Keep info · Contact · Professional · Personal · Trust · Principal first · No conflicts.' }
   ]
  },
  {
   id: 'c4', t: 'Disclosure, and the tutorial cases', concepts: ['m9-disclosure'],
   sum: 'Say THAT you’re an agent (you must). Say WHO (optional). Then Chantal and Radiance, and Alex’s aircraft.',
   steps: [
    { k: 'build', t: 'Three disclosure situations', take: 'Reveal THAT you’re an agent (must). Reveal WHO (optional). Hide THAT → you may become the principal.',
      fig: { type: 'vs', a: 'Says “I’m an agent”?', b: 'Result', rows: [
       ['Disclosed agency', 'Yes (may or may not name the principal)', 'Proper: what an agent must do', 'An agent must tell the third party it’s acting as an agent.'],
       ['Undisclosed agency', 'No: it acts like the buyer itself', 'The agent may become the principal, personally bound', 'This is Chantal’s situation in the tutorial case.'],
       ['Undisclosed principal', 'Yes, but it keeps the name secret', 'Allowed', 'Some textbooks call this an unnamed principal. Use the course term on the test.']
      ] } },
    { k: 'comic', t: 'Tutorial case: Chantal, Radiance and Salon', take: 'Undisclosed agency: Radiance can hold Chantal OR Salon liable, but must choose one (probably Salon).',
      scene: { bg: 'office', cast: { c: { who: 'agent', x: 18, name: 'Chantal' }, r: { who: 'seller', x: 82, name: 'Radiance (seller)' } },
       beats: [
        { cap: 'Chantal buys a big stock of perfume from Radiance, a struggling retailer, acting as if she’s the buyer.', say: ['c', 'I’ll take the whole stock!'], mood: { c: 'h', r: 'h' } },
        { cap: 'Secretly, she’s buying for her employer, **Salon**: Radiance’s competitor.', think: ['c', 'This is really for Salon…'] },
        { clear: true, cap: 'Salon changes its mind, refuses to pay and sends the goods back.', say: ['r', 'So who pays me?!'], mood: { r: 'a', c: 'w' } },
        { clear: true, cap: '**Undisclosed agency.** Chantal hid that she was an agent, so Radiance can hold Chantal **or** Salon liable, but must pick one. Probably Salon, which can pay.', stamp: { t: 'PICK ONE', y: 30 } }
       ] } },
    { k: 'comic', t: 'Tutorial case: Alex’s $180,000 aircraft', take: 'Tax on a purchase is an implied term. “As is” is about condition, not tax.',
      scene: { bg: 'yard', cast: { a: { who: 'buyer', x: 18, name: 'Alex (buyer)' }, s: { who: 'rival', x: 82, name: 'Seller' } },
       beats: [
        { cap: 'Alex agrees to buy a used light aircraft “as is” for $180,000. Tax is never mentioned.', mood: { a: 'h' } },
        { prop: { id: 'i', k: 'sign', x: 50, y: 38, w: 32, title: 'INVOICE', lines: ['$180,000 + 13% HST', '= $203,400'] }, say: ['s', 'Here’s the invoice, with HST.'] },
        { say: ['a', '“As is” means no extras!'], mood: { a: 'a' } },
        { clear: true, cap: 'Alex pays the HST. Tax on a purchase is an **implied term**. “As is” covers the plane’s condition, not the tax.', stamp: { t: 'ALEX PAYS', y: 30 } }
       ] } },
    { k: 'check', id: 'q9.169' },
    { k: 'idea', c: 'm9-disclosure' },
    { k: 'check', c: 'm9-disclosure' },
    { k: 'check', c: 'm9-disclosure', noTF: true },
    { k: 'type', q: 'Tell apart disclosed agency, undisclosed agency and an undisclosed principal.', a: '**Disclosed agency:** the agent says it is acting as an agent. **Undisclosed agency:** it hides that it’s an agent, so it may become the principal (personally bound). **Undisclosed principal:** it says it’s an agent but doesn’t reveal who the principal is (allowed).', kw: [['disclos', 'tells', 'says', 'reveal'], ['become the principal', 'becomes the principal', 'personally', 'liable', 'bound'], ['name', 'identity', 'who']], need: 2, h: 'Does it say THAT it’s an agent? Does it say WHO?' }
   ]
  },
  {
   id: 'c5', t: 'Writing and the seven elements', concepts: ['m9-writing-element', 'm9-formal-informal', 'm9-elements-review'],
   sum: 'Simple vs specialty contracts, and the seven elements. Writing is the seventh.',
   steps: [
    { k: 'comic', t: 'The phone-call painter', take: 'A phone deal can be a valid simple contract, but without writing it’s very hard to enforce.',
      scene: { bg: 'office', cast: { y: { who: 'ron', x: 18, name: 'You' }, p: { who: 'sub', x: 82, name: 'Painter' } },
       beats: [
        { cap: 'You hire a painter over the phone: $3,000, done by Friday.', prop: { id: 'ph', k: 'icon', icon: 'phone', x: 50, y: 40, w: 12, label: 'Phone deal' } },
        { cap: 'Friday.', say: ['y', 'What about the trim?'] },
        { say: ['p', 'Trim was never part of the deal.'], mood: { y: 'a' } },
        { clear: true, cap: 'Who can prove what was agreed? Nobody. **Write it down**: for a simple contract, writing is what lets you enforce it.', stamp: { t: 'WRITE IT', y: 30 } }
       ] } },
    { k: 'build', t: 'Simple vs specialty contracts', take: 'FORMAL = SPECIALTY = COVENANT. INFORMAL = SIMPLE.',
      fig: { type: 'vs', a: 'Simple (informal)', b: 'Specialty (formal)', rows: [
       ['How it’s made', 'Implied, oral or written', 'Its validity comes from its form', 'A specialty contract is also called a covenant (under seal).'],
       ['Elements needed', '6', '7: writing is required', 'For a simple contract, writing helps you enforce it. For a specialty contract, writing makes it valid.'],
       ['Example', 'Buying a coffee', 'A mortgage', 'One works with a nod at the counter. The other is worthless without the right paperwork.']
      ] } },
    { k: 'build', t: 'Stack the seven elements', take: 'D-A-C-Mc-L-V + W.',
      fig: { type: 'stack', items: [
       ['Deliberate', 'Intent', 'Both sides mean to make a binding deal.'],
       ['Agreement', 'Of one mind', 'Offer and acceptance on the same terms.'],
       ['Competent parties', 'Status and ability', 'A minor, for example, may not be competent.'],
       ['Mutual consideration', 'An exchange of value', 'Each side gives something.'],
       ['Legal', 'Not contrary to law', 'No deal for a stolen truck.'],
       ['Voluntary action', 'Consent', 'No threats or pressure.'],
       ['Writing', 'Simple: enforceable · Specialty: valid', 'The seventh element. Writing is what this module adds on top.']
      ] } },
    { k: 'comic', t: 'How many elements failed?', take: 'Competent parties, voluntary action and legal: three elements gone.',
      scene: { bg: 'yard', cast: { k: { who: 'buyer', x: 18, name: '15-year-old' }, s: { who: 'rival', x: 82, name: 'Shady seller' } },
       beats: [
        { cap: 'A 15-year-old is pressured with threats into buying a stolen $40,000 truck.', prop: { id: 't', k: 'icon', icon: 'truck', x: 50, y: 40, w: 22, label: 'Stolen' }, say: ['s', 'Sign it. Or else.'], mood: { s: 'a', k: 'w' } },
        { clear: true, cap: '**Competent parties:** he’s a minor. **Voluntary action:** threats. **Legal:** the truck is stolen.', sfx: { t: '×3', x: 50, y: 30 } },
        { stamp: { t: 'NO CONTRACT', y: 30 } }
       ] } },
    { k: 'idea', c: 'm9-writing-element' },
    { k: 'check', c: 'm9-writing-element' },
    { k: 'idea', c: 'm9-formal-informal' },
    { k: 'check', c: 'm9-formal-informal' },
    { k: 'idea', c: 'm9-elements-review' },
    { k: 'check', c: 'm9-elements-review' },
    { k: 'type', q: 'List all seven elements of validity of a specialty contract.', a: '**Deliberate** (intent), **agreement** (of one mind), **competent parties**, **mutual consideration**, **legal**, **voluntary** action, and **writing**.', kw: [['deliberat', 'intent'], ['agreement', 'one mind'], ['competen', 'capacity'], ['consideration'], ['legal'], ['voluntar', 'consent'], ['writ']], need: 6, h: 'D-A-C-Mc-L-V + W.' }
   ]
  }
 ],
 replay: [
  { bg: 'yard', cast: { p: { who: 'ron', x: 15 }, a: { who: 'agent', x: 50, flip: false, mood: 'h' }, t: { who: 'buyer', x: 85, mood: 'h' } }, beats: [{ stamp: { t: 'P · A · T', g: 1, y: 22 } }], cap: 'Principal gives authority, the agent negotiates, and the contract is principal ↔ third party.' },
  { bg: 'office', cast: { s: { who: 'seller', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 26, w: 52, title: 'Agency is created by', lines: ['Express agreement', 'Conduct (implied)', 'Necessity · Operation of law'] } }], cap: 'Four ways to create agency: express, conduct, necessity, operation of law.' },
  { bg: 'office', cast: { o: { who: 'owner', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 26, w: 52, title: 'Principal’s 2 duties', lines: ['Pay fees', 'Pay reasonable expenses'] } }], cap: 'The principal owes 2 duties. Define “reasonable” in writing.' },
  { bg: 'office', cast: { a: { who: 'agent', x: 18, mood: 'h' } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 20, w: 54, title: 'Agent’s 8 duties', lines: ['Obey · Keep info · Contact', 'Professional · Personal', 'Trust · Principal first · No conflicts'] } }], cap: 'The agent owes 8 duties, from “obey” to “no conflicts”.' },
  { bg: 'office', cast: { c: { who: 'agent', x: 18, mood: 'w' }, r: { who: 'seller', x: 82, mood: 'a' } }, beats: [{ say: ['r', 'Chantal or Salon: I pick one!'] }], cap: 'Hide that you’re an agent (undisclosed agency) and you may be personally liable.' },
  { bg: 'yard', cast: { a: { who: 'buyer', x: 18 } }, beats: [{ prop: { id: 'i', k: 'sign', x: 62, y: 28, w: 48, title: 'INVOICE', lines: ['$180,000 + 13% HST'] } }, { stamp: { t: 'IMPLIED TERM', y: 72 } }], cap: 'Alex’s aircraft: HST is an implied term, so the buyer pays it.' },
  { bg: 'office', cast: { y: { who: 'ron', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 22, w: 54, title: 'Seven elements', lines: ['Deliberate · Agreement', 'Competent · Consideration', 'Legal · Voluntary', '+ Writing'] } }], cap: 'D-A-C-Mc-L-V + W. Simple = 6 (writing helps enforce). Specialty = 7 (writing makes it valid).' }
 ]
};
