/* Mission 5: tendering and bonds (Module 10). */
window.MISSIONS = window.MISSIONS || {};
window.MISSIONS.m5 = {
 id: 'm5',
 title: 'Tendering and bonds',
 quizN: 10,
 doneLine: 'You can now read a tender’s language, do the $100,000 / $20,000 bid-security math, say who pays for which bond, and rank invitation, prequalification and public tender by number of bidders.',
 ch: [
  {
   id: 'c1', t: 'The language of a tender', concepts: ['m10-tendering', 'm10-closing', 'm10-prequal', 'm10-addendum'],
   sum: 'Closing date, closing time to the second, prequalification, and addendum vs post-tender addendum.',
   steps: [
    { k: 'comic', t: 'Thirty seconds late', take: 'Write closing times in hours : minutes : seconds, like 12:00:00 PM.',
      scene: { bg: 'office', cast: { m: { who: 'buyer', x: 18, name: 'Messenger' }, c: { who: 'owner', x: 82, name: 'Clerk' } },
       beats: [
        { cap: 'The tender says bids are due “by 8 a.m.” The messenger runs in.', prop: { id: 'k', k: 'clock', x: 50, y: 36, w: 22, h: 8, m: 0, label: '8:00:30' }, say: ['m', 'Made it! Here’s our bid!'], mood: { m: 'h' } },
        { say: ['c', 'Too late. It’s after 8.'], mood: { c: 'a' } },
        { say: ['m', '“8 a.m.” lasts until 8:00:59!'], mood: { m: 'a' } },
        { clear: true, cap: 'It’s arguable. That’s why the **closing time** should be written in **hours, minutes and seconds**: 8:00:00 a.m., 12:00:00 PM.', stamp: { t: 'USE SECONDS', y: 30 } }
       ] } },
    { k: 'build', t: 'In or late? Closing time 8:00:00 a.m.', take: 'Closing date = the day bids are due. Closing time = the exact second.',
      fig: { type: 'dclock', items: [
       ['7:59:58', 'Envelope handed in', true, 'In, with two seconds to spare.'],
       ['8:00:00', 'Closing time hits', true, 'Bids are accepted up to this exact second.'],
       ['8:00:30', 'The messenger arrives', false, 'Late. With seconds written into the closing time, there’s nothing to argue about.']
      ] } },
    { k: 'build', t: 'Addendum vs post-tender addendum', take: 'Before close → addendum. After close, before award → post-tender addendum.',
      fig: { type: 'timeline', items: [
       ['Tender call', 'Documents go out to bidders', 'The tender call sets the who, what, where, when and how.'],
       ['Before closing', 'ADDENDUM: a change to the tender documents', 'Example: the architect changes the door hardware a week before closing. An addendum can also move the closing date.'],
       ['Closing', 'The bids are in', 'No more changes to the bids themselves.'],
       ['After closing', 'POST-TENDER ADDENDUM, before the award', 'Example: the owner drops the landscaping before picking a winner.'],
       ['Award', 'The construction contract is signed', '']
      ] } },
    { k: 'comic', t: 'Prequalification: the company résumé', take: 'Prequal = a résumé → a short list → then they bid. The form is CCDC 11.',
      scene: { bg: 'office', cast: { o: { who: 'owner', x: 18, name: 'Mall owner' }, r: { who: 'ron', x: 82, name: 'Contractor' } },
       beats: [
        { cap: 'A mall owner only lets approved contractors bid its store fit-outs.', say: ['o', 'Want to bid? Show me your company first.'] },
        { prop: { id: 'f', k: 'scroll', x: 50, y: 36, w: 32, title: 'CCDC 11', sub: 'Contractor’s Qualification Statement' }, say: ['r', 'Jobs done, bonding, key people, references…'], mood: { r: 'h' } },
        { clear: true, cap: '**Prequalification** screens bidders on their ability to perform. Only the short list gets to bid.', stamp: { t: 'SHORT-LISTED', g: 1, y: 30 } }
       ] } },
    { k: 'idea', c: 'm10-tendering' },
    { k: 'check', c: 'm10-tendering' },
    { k: 'idea', c: 'm10-closing' },
    { k: 'check', c: 'm10-closing' },
    { k: 'idea', c: 'm10-prequal' },
    { k: 'check', c: 'm10-prequal' },
    { k: 'idea', c: 'm10-addendum' },
    { k: 'check', c: 'm10-addendum' },
    { k: 'type', q: 'Why should a tender’s closing time be written like “2:00:00 PM” instead of just “2 PM”?', a: 'Closing time is the **exact** time up to which tenders are accepted. “2 PM” lasts a whole minute (2:00:00 to 2:00:59), so a late bid could argue it was on time. Writing **hours, minutes and seconds** removes the argument.', kw: [['second', '00 00', 'exact'], ['minute', 'argu', 'dispute', 'late', 'lasts']], need: 2, h: 'How long does “2 PM” actually last?' },
    { k: 'type', q: 'What is the difference between an addendum and a post-tender addendum?', a: 'An **addendum** is a change to the tender documents **before** the tender closes. A **post-tender addendum** is issued **after** closing but before the contract is awarded.', kw: [['before'], ['after']], need: 2, h: 'It’s all about timing around the closing.' }
   ]
  },
  {
   id: 'c2', t: 'Bid security and bonds', concepts: ['m10-bid-security', 'm10-bid-bond', 'm10-perf-lmp', 'm10-agreement-bond'],
   sum: 'The three forms of bid security, the $100,000 / $20,000 math, and who pays for which bond.',
   steps: [
    { k: 'build', t: 'Three forms of bid security', take: 'Cheque · Cash · Bid bond. All three say: “we’ll sign if we win.”',
      fig: { type: 'chips', items: [
       ['Certified cheque', 'Or a bank draft', 'Ron Engineering’s $150,000 deposit was a certified cheque.'],
       ['Cash', 'Money up front', 'Returned if you don’t win.'],
       ['Bid bond', 'A surety’s letter', 'Like an IOU with real value. Cheap, and the contractor pays for it.']
      ] } },
    { k: 'comic', t: 'The forgotten labour', take: 'The owner keeps only what it needs to cover the gap to the next bid.',
      scene: { bg: 'room', cast: { r: { who: 'ron', x: 18, name: 'Low bidder' }, o: { who: 'owner', x: 82, name: 'Owner' } },
       beats: [
        { cap: 'You bid $100,000 with $20,000 of bid security. You’re the lowest.', prop: { id: 'b', k: 'board', x: 50, y: 34, w: 36, title: 'Bids', rows: [['You', '$100,000', 'hl'], ['Next', '$110,000']] }, mood: { r: 'h' } },
        { say: ['r', 'Wait. We forgot our own labour! We won’t sign.'], mood: { r: 's' } },
        { say: ['o', 'Then I’ll hire the next bidder at $110,000.'], mood: { o: 'a' } },
        { clear: true, cap: 'The owner uses **$10,000** of your security to cover the difference, and gives you **$10,000** back.', stamp: { t: '$10K KEPT', y: 30 } }
       ] } },
    { k: 'build', t: 'The bid-security math', take: 'Your prof flagged this math for the test.',
      fig: { type: 'calc', items: [
       ['Your bid (lowest)', '$100,000', 'You put up $20,000 of bid security with it.'],
       ['The next bid, which the owner now accepts', '$110,000', 'You refused to sign, so the owner goes to the next bidder.'],
       ['The difference the owner must cover', '$10,000', 'This is the owner’s loss from your refusal.', 'neg'],
       ['Your security', '$20,000', ''],
       ['The owner keeps', '$10,000', 'Just enough to cover the gap.', 'neg'],
       ['You get back', '$10,000', 'The rest of your security comes back to you.', 'tot']
      ] } },
    { k: 'build', t: 'Who pays for which bond?', take: 'Bid bond: the contractor pays. Performance + L&M bonds: the owner pays (through the bid price).',
      fig: { type: 'vs', a: 'Bid bond', b: 'Performance + L&M bonds', rows: [
       ['What it guarantees', 'You’ll sign the contract if you win', 'Performance: the work gets finished. L&M: the trades and suppliers get paid.', 'Labour and material payment bond = L&M bond.'],
       ['Cost', 'Cheap (a couple of hundred dollars)', 'High premiums', 'The premium depends on your track record, like car insurance.'],
       ['Who pays', 'The contractor', 'The owner: the premiums are built into the bid price', 'This “who pays” question is on your prof’s review list.'],
       ['If it’s called', 'The surety pays, then comes after your assets', 'The surety finishes the work or pays the trades', 'A surety is a licensed bonding company, usually a big insurer.']
      ] } },
    { k: 'comic', t: 'The bankrupt general contractor', take: 'Performance bond → the work gets finished. L&M bond → the trades get paid.',
      scene: { bg: 'site', cast: { o: { who: 'owner', x: 18, name: 'School board' }, s: { who: 'rival', x: 82, name: 'Surety', hidden: true } },
       beats: [
        { cap: 'Halfway through a school addition, the general contractor goes bankrupt. Work stops, and the drywall sub hasn’t been paid.', say: ['o', 'Now what?!'], mood: { o: 's' } },
        { enter: ['s'], say: ['s', 'Performance bond: I’ll get the work finished.'], prop: { id: 'b', k: 'icon', icon: 'bond', x: 50, y: 38, w: 20, label: 'Bonds' } },
        { say: ['s', 'L&M bond: the unpaid trades and suppliers can claim.'] },
        { clear: true, cap: 'Both bonds saved the school board, and the board paid for them through the bid price.', stamp: { t: 'BONDED', g: 1, y: 30 }, mood: { o: 'h' } }
       ] } },
    { k: 'build', t: 'Bonding capacity: three bonds, one limit', take: 'Bonding capacity = the most a surety will bond you for at one time.',
      fig: { type: 'calc', items: [
       ['Your bonding capacity', '$100,000', 'The most your surety will bond you for at one time.'],
       ['Three jobs × $40,000 bid bonds', '$120,000', 'You want to bid all three at once.', 'neg'],
       ['Over the limit by', '$20,000', 'So you can’t bond all three. Pick two.', 'neg']
      ] } },
    { k: 'idea', c: 'm10-bid-security' },
    { k: 'check', c: 'm10-bid-security' },
    { k: 'idea', c: 'm10-bid-bond' },
    { k: 'check', c: 'm10-bid-bond' },
    { k: 'idea', c: 'm10-perf-lmp' },
    { k: 'check', c: 'm10-perf-lmp' },
    { k: 'idea', c: 'm10-agreement-bond' },
    { k: 'type', q: 'Name the three forms of tender (bid) security.', a: 'A **certified cheque** (or bank draft), **cash**, and a **bid bond**.', kw: [['cheque', 'check', 'draft'], ['cash'], ['bond']], need: 3, h: 'Two are money. One is a letter from a surety.' },
    { k: 'type', q: 'You bid $100,000 with $20,000 of bid security, then refuse to sign. The owner awards to the next bidder at $110,000. How much of your security do you get back?', a: '**$10,000.** The owner keeps $10,000 to cover the difference to the next bid and returns the rest.', kw: [['10000', '10 000', '10k', 'ten thousand']], need: 1, h: 'Work out the gap between the two bids first.' },
    { k: 'type', q: 'What does a performance bond guarantee, and what does a labour and material payment bond guarantee? Who ultimately pays the premiums?', a: 'A **performance** bond guarantees the work is **completed**. A **labour and material payment** bond guarantees the **trades and suppliers are paid**. The **owner** pays, because the premiums are included in the bid price.', kw: [['complet', 'finish', 'perform'], ['pay', 'paid', 'trades', 'supplier', 'labour', 'material'], ['owner']], need: 3, h: 'One is about finishing, one is about paying people. Whose price includes them?' }
   ]
  },
  {
   id: 'c3', t: 'Choosing bidders', concepts: ['m10-privilege', 'm10-selecting', 'm10-price-quality'],
   sum: 'The privilege clause, and how invitation, prequalification and a public tender change the number of bidders.',
   steps: [
    { k: 'build', t: 'How many bidders?', take: 'Invitation < Prequal < Public tender (number of bidders).',
      fig: { type: 'pyr', items: [
       ['Invitation', 'Fewest bidders: the owner contacts contractors directly', 'Through marketing or a bidders list.'],
       ['Prequalification', 'More: a screened short list', 'Applicants are screened first, then the short list bids.'],
       ['Public tender call', 'Most: announced to everyone', 'Bidders get the documents and attend the job meeting (sometimes mandatory). With no bonding required, even more bid.']
      ] } },
    { k: 'comic', t: 'Way over budget', take: '“Lowest or any tender not necessarily accepted” — as long as the owner stays fair.',
      scene: { bg: 'office', cast: { t: { who: 'owner', x: 18, name: 'Town' }, b: { who: 'rival', x: 82, name: 'Lowest bidder' } },
       beats: [
        { cap: 'A town budgeted $2 million for a fire hall. All five bids come in between $4.5 and $5 million.', prop: { id: 'b', k: 'board', x: 50, y: 34, w: 36, title: 'Bids', rows: [['Budget', '$2.0M', 'hl'], ['Lowest bid', '$4.5M', 'x']] }, mood: { t: 's' } },
        { say: ['b', 'I’m the lowest. You have to take mine!'], mood: { b: 'a' } },
        { say: ['t', 'Our privilege clause says otherwise.'], mood: { t: 'n' } },
        { clear: true, cap: 'The **privilege clause** lets the town reject every bid, revise the design and re-tender, while still treating bidders fairly.', stamp: { t: 'RE-TENDER', g: 1, y: 30 } }
       ] } },
    { k: 'idea', c: 'm10-privilege' },
    { k: 'check', c: 'm10-privilege' },
    { k: 'idea', c: 'm10-selecting' },
    { k: 'check', c: 'm10-selecting' },
    { k: 'idea', c: 'm10-price-quality' },
    { k: 'type', q: 'Of invitation, prequalification and a public tender call, which usually gives the fewest bidders and which gives the most?', a: '**Invitation** gives the fewest, **prequalification** more, and a **public tender call** the most.', kw: [['invitation', 'invite'], ['public']], need: 2, h: 'Asking a few directly vs announcing it to everyone.' },
    { k: 'type', q: 'What does a privilege clause say, and what limits it?', a: 'It says “**the lowest or any tender will not necessarily be accepted**,” letting the owner pick any bidder or none. It’s limited by the duty to treat bidders **fairly** (and it can’t be used to accept a non-compliant bid, as in M.J.B.).', kw: [['lowest', 'any tender', 'not necessarily'], ['fair', 'equal', 'compliant', 'limit']], need: 2, h: 'Quote the famous line, then think about Contract A.' }
   ]
  }
 ],
 replay: [
  { bg: 'office', cast: { c: { who: 'owner', x: 18 } }, beats: [{ prop: { id: 'k', k: 'clock', x: 62, y: 26, w: 26, h: 8, m: 0, label: '8:00:00 a.m.' } }], cap: 'Closing time to the second: hours, minutes AND seconds.' },
  { bg: 'office', cast: { o: { who: 'owner', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 26, w: 52, title: 'Changes', lines: ['Before close: addendum', 'After close: post-tender addendum'] } }], cap: 'Addendum before closing. Post-tender addendum after closing, before award.' },
  { bg: 'office', cast: { r: { who: 'ron', x: 18, mood: 'h' } }, beats: [{ prop: { id: 'f', k: 'scroll', x: 62, y: 30, w: 36, title: 'CCDC 11', sub: 'prequalification' } }], cap: 'Prequalification: a company résumé. Only the short list bids.' },
  { bg: 'room', cast: { r: { who: 'ron', x: 18 } }, beats: [{ prop: [{ id: 'a', k: 'icon', icon: 'env', x: 46, y: 30, w: 14, label: 'Cheque' }, { id: 'b', k: 'icon', icon: 'bag', x: 66, y: 30, w: 14, label: 'Cash' }, { id: 'c', k: 'icon', icon: 'bond', x: 86, y: 30, w: 14, label: 'Bid bond' }] }], cap: 'Three forms of bid security: certified cheque, cash, bid bond.' },
  { bg: 'room', cast: { o: { who: 'owner', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 22, w: 52, title: 'Refuse to sign', lines: ['Bid $100K · next $110K', 'Owner keeps $10K', 'You get $10K back'] } }], cap: 'The $100,000 / $20,000 math: the owner keeps only the gap.' },
  { bg: 'site', cast: { s: { who: 'rival', x: 18, mood: 'h' } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 22, w: 52, title: 'Who pays?', lines: ['Bid bond: contractor', 'Performance + L&M: owner'] } }], cap: 'Performance bond finishes the work; L&M bond pays the trades. The owner pays for both.' },
  { bg: 'office', cast: { t: { who: 'owner', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 22, w: 52, title: 'Number of bidders', lines: ['Invitation: fewest', 'Prequal: more', 'Public tender: most'] } }], cap: 'And a privilege clause lets the owner reject them all, as long as it stays fair.' }
 ]
};
