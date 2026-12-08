/* Mission 1: R v Ron Engineering. Scenes, diagrams and checks for the night trail. */
window.MISSIONS = window.MISSIONS || {};
window.MISSIONS.m1 = {
 id: 'm1',
 title: 'Ron Engineering',
 quizN: 8,
 doneLine: 'You can now tell the whole Ron Engineering story: the hidden $750,058 mistake, Contract A and Contract B, and the two reasons Ron lost its $150,000.',
 ch: [
  {
   id: 'c1', t: 'Bidding 101', concepts: ['m9-tender-basics'],
   sum: 'How a call for tenders works, and what a bid deposit is really for.',
   steps: [
    { k: 'comic', t: 'The call goes out', take: 'Call → bid (+ deposit) → closing → opening → award.',
      scene: { bg: 'office', cast: { o: { who: 'owner', x: 18, name: 'Ontario (owner)' }, r: { who: 'ron', x: 82, name: 'Ron Engineering', hidden: true } },
       beats: [
        { cap: 'The 1970s. Ontario’s Water Resources Commission wants a water and sewage treatment plant built.', say: ['o', 'Who wants to build it? Send me your best price!'], mood: { o: 'h' } },
        { cap: 'This is a **call for tenders**. It sets the rules every bid must follow.', prop: { id: 'call', k: 'sign', x: 50, y: 34, w: 34, title: 'CALL FOR TENDERS', lines: ['Water treatment plant', '$150,000 deposit', 'Exact closing time'] } },
        { enter: ['r'], say: ['r', 'We’ll bid! Here’s our price, sealed.'], drop: ['call'], prop: { id: 'env', k: 'env', x: 50, y: 34, w: 18, label: 'Ron’s bid' } },
        { say: ['o', 'And your $150,000 deposit?'], prop: { id: 'chq', k: 'cheque', x: 50, y: 64, w: 30, amt: '$150,000', to: 'Ontario' } },
        { say: ['r', 'Certified cheque. It shows we’ll stand behind our price.'], cap: 'The deposit isn’t a down payment. It’s **security** that the bidder will keep its promises.' }
       ] } },
    { k: 'build', t: 'The five moves of every tender', take: 'Before closing you can still fix your bid. After opening, it’s locked.',
      fig: { type: 'flow', items: [
       ['Call for tenders', 'The owner sets the rules: drawings, specs, closing date and time, deposit.', 'The owner’s call sets the rules. After Ron, answering it can create a contract.'],
       ['Bid + deposit', 'Each contractor sends a sealed price with its bid security.', 'Ron’s deposit was a $150,000 certified cheque. It’s security, not a down payment.'],
       ['Closing', 'No more bids after the exact closing time.', 'Before closing, a bidder can still withdraw or fix its bid.'],
       ['Opening', 'The bids are opened and read out.', 'Once the bids are opened, each one is locked in under the tender rules.'],
       ['Award', 'The owner accepts a bid, and the construction contract is signed.', 'The losing bidders get their deposits back.']
      ] } },
    { k: 'idea', c: 'm9-tender-basics' },
    { k: 'check', c: 'm9-tender-basics' },
    { k: 'build', t: 'What Ron changed', take: 'After Ron, submitting a bid can create a contract on the spot: Contract A.',
      fig: { type: 'vs', a: 'Old view', b: 'After Ron (1981)', rows: [
       ['Call for tenders', 'Just an invitation to do business', 'An offer that a bid accepts', 'Before Ron, a call for tenders was only an “invitation to treat”, like prices on a shelf.'],
       ['Submitting a bid', 'An offer you could pull back', 'Forms Contract A right away', 'That’s why Ron couldn’t just withdraw after the opening.'],
       ['Before the award', 'No contract yet', 'Contract A binds both sides', 'The bidder and the owner both owe duties under Contract A.']
      ] } }
   ]
  },
  {
   id: 'c2', t: 'The $750,058 mistake', concepts: ['m9-ron-facts'],
   sum: 'What went wrong with Ron’s bid, when it showed up, and what we called it in class.',
   steps: [
    { k: 'comic', t: 'The rushed estimate', take: 'One missing line: $750,058 for Ron’s own crews’ work.',
      scene: { bg: 'desk', cast: { e: { who: 'est', x: 20, name: 'Ron’s estimator' } },
       beats: [
        { cap: 'Bid day. Ron’s estimator is racing the clock.', mood: { e: 'w' }, prop: { id: 'sh', k: 'sheet', x: 63, y: 30, w: 50, title: 'Ron’s estimate', rows: [['Subtrades', '✓'], ['Materials', '✓']] } },
        { say: ['e', 'Subtrades… materials… add it all up…'], prop: { id: 'sh', k: 'sheet', x: 63, y: 30, w: 50, title: 'Ron’s estimate', rows: [['Subtrades', '✓'], ['Materials', '✓'], ['Own crews’ work', '(blank)', 'miss']] } },
        { say: ['e', 'Total: $2,748,000. Seal it and send it!'], mood: { e: 'h' }, prop: { id: 'sh', k: 'sheet', x: 63, y: 30, w: 50, title: 'Ron’s estimate', rows: [['Subtrades', '✓'], ['Materials', '✓'], ['Own crews’ work', '(blank)', 'miss'], ['TOTAL BID', '$2,748,000', 'total']] } },
        { cap: 'Nobody notices the empty line: the cost of Ron’s **own crews**. It should have been $750,058.', sfx: { t: 'UH-OH', x: 84, y: 22 } }
       ] } },
    { k: 'comic', t: 'Opening day', take: 'The mistake only showed up **after** the bids were opened. By then it was too late.',
      scene: { bg: 'room', cast: { o: { who: 'owner', x: 18, name: 'Ontario' }, r: { who: 'ron', x: 82, name: 'Ron' } },
       beats: [
        { cap: 'Closing time passes. The tenders are opened and read out.', prop: { id: 'bd', k: 'board', x: 50, y: 32, w: 36, title: 'Bids read out', rows: [['Ron', '$2,748,000', 'hl'], ['Next lowest', '$3,380,464']] }, say: ['o', 'Lowest bid: Ron Engineering!'], mood: { o: 'h' } },
        { mood: { r: 's' }, anim: { r: 'shake' }, sfx: { t: 'GULP!', x: 82, y: 30 }, say: ['r', 'We’re $632,000 below everyone?!'] },
        { cap: 'About an hour after the opening…', drop: ['bd'], prop: { id: 'clk', k: 'clock', x: 50, y: 32, w: 22, h: 4, m: 5, label: '+1 hour' }, say: ['r', 'We left out $750,058, our own crews’ work! We want out!'], mood: { r: 'w' } },
        { drop: ['clk'], prop: { id: 'ct', k: 'scroll', x: 50, y: 36, w: 30, title: 'Contract', sub: 'please sign' }, say: ['o', 'Your bid is in. Sign the contract.'], mood: { o: 'a' } },
        { say: ['r', 'No. We won’t sign.'], mood: { r: 'a' }, anim: { r: 'shake' } },
        { drop: ['ct'], prop: { id: 'chq', k: 'cheque', x: 50, y: 40, w: 32, amt: '$150,000', to: 'Ontario' }, stamp: { t: 'KEPT!' }, cap: 'The owner hires the next bidder and keeps Ron’s $150,000. Ron sues to get it back.' }
       ] } },
    { k: 'build', t: 'How far off was Ron?', take: 'A gap that big is a red flag. Ron would not even have been the lowest bidder.',
      fig: { type: 'bars', max: 3600000, items: [
       ['Ron’s bid', 2748000, 'Ron came in lowest by about $632,000.', 'coral'],
       ['Next lowest bid (got the job)', 3380464, 'The owner gave the job to this bidder.', 'sky'],
       ['What Ron meant to bid (about)', 3498058, '$2,748,000 + the missing $750,058. That’s higher than the next bid.', 'mint']
      ] } },
    { k: 'build', t: 'Timing is everything', take: 'Contract A formed the moment Ron bid. The mistake surfaced too late to undo it.',
      fig: { type: 'timeline', items: [
       ['Bid day', 'Ron submits its tender with the $150,000 deposit', 'Contract A forms right now. The bid can’t be withdrawn: 60 days after opening in the decision, but your prof said 30 days in the review. If a question asks, go with 30.'],
       ['Closing', 'No more changes allowed', 'Up to this point, Ron could have withdrawn or fixed its bid.'],
       ['Opening', 'Ron is lowest by about $632,000', 'The huge gap makes Ron’s representative suspect an error.'],
       ['~1 hour later', 'Ron reports the missing $750,058', 'Too late: Contract A already exists, and nothing on the bid showed the error.'],
       ['Next', 'The owner sends the contract. Ron refuses to sign.', 'Refusing to sign breaks Contract A.'],
       ['Result', 'The owner hires the next bidder and keeps $150,000', 'Ron sues to get the deposit back. That’s the court case.']
      ] } },
    { k: 'note', kick: 'Test wording', t: 'What we called it in class', big: 'Ron made a **unilateral mistake**, and it was **negligent**.',
      pts: ['**Unilateral:** only one party (Ron) made the mistake. The owner did nothing wrong.', '**Negligent:** a careless slip that more care would have caught. The estimator carried the subtrades but forgot Ron’s own crews.', '**Hidden:** nothing on the face of the bid showed an error. Compare an obvious slip, like $3.20 written for a $32,000 item. That’s a different situation.'],
      tip: 'Unilateral + negligent + hidden + found after opening.' },
    { k: 'idea', c: 'm9-ron-facts' },
    { k: 'mc', q: 'When did the problem with Ron’s bid price become apparent?', o: [['After the tenders were opened, about an hour later', 1, 'Right. By then Contract A existed and the bid was locked in.'], ['Before closing, while Ron could still fix it', 0, 'If Ron had caught it before closing, it could have withdrawn or fixed the bid.'], ['Only after Ron signed the construction contract', 0, 'Ron never signed. It refused, which is why it lost the deposit.'], ['At the trial', 0, 'Ron reported it the same day the bids were opened.']], x: 'Timing matters because Contract A formed when Ron submitted. After the opening, the bid was irrevocable.' },
    { k: 'check', c: 'm9-ron-facts' },
    { k: 'type', q: 'What was wrong with Ron’s bid, and what did we call that kind of mistake in class?', a: 'It left out $750,058 for Ron’s own crews’ work, so the bid was far too low. That’s a **unilateral mistake** (one-sided, and negligent).', kw: [['750', 'left out', 'omit', 'forgot', 'missing', 'own crew', 'own forces', 'error', 'calculation'], ['unilateral', 'one party', 'one side', 'one sided', 'negligen']], need: 2, h: 'How much was missing, and was the mistake made by one side or by both?' },
    { k: 'type', q: 'When did the problem with the bid price become apparent, and why does that timing matter?', a: 'After the tenders were opened (about an hour later). By then Contract A had formed, so the bid was irrevocable, and the error wasn’t visible on the face of the bid, so the owner couldn’t have known.', kw: [['after', 'opened', 'opening'], ['contract a', 'irrevocable', 'locked', 'withdraw', 'binding', 'too late', 'already']], need: 2, h: 'Think: before closing or after opening? And what had already formed by then?' }
   ]
  },
  {
   id: 'c3', t: 'Three courts, two flips', concepts: ['m9-ron-courts'],
   sum: 'Who won at trial, on appeal, and at the Supreme Court of Canada.',
   steps: [
    { k: 'build', t: 'Climb the court ladder', take: 'Trial: owner · Court of Appeal: Ron · Supreme Court: owner (final). Your prof mixed up this order in the review; this is the real one.',
      fig: { type: 'ladder', items: [
       ['Trial · Ontario High Court', 'The owner keeps the deposit. Its counterclaim for extra costs is dismissed.', 'owner', 'Ron had filed the tender it meant to file, and no error showed on its face.'],
       ['Court of Appeal for Ontario · 1979', 'Ron gets its deposit back.', 'ron', 'It used the law of mistake: you can’t “snap up” an offer you know is a mistake.'],
       ['Supreme Court of Canada · 1981', 'The owner keeps the deposit. Final.', 'owner', 'Unanimous, with reasons by Justice Estey. Contract A existed before anyone knew about the mistake.']
      ] } },
    { k: 'comic', t: 'Supreme Court day', take: 'The Supreme Court restored the trial result, and created Contract A and Contract B along the way.',
      scene: { bg: 'court', cast: { o: { who: 'owner', x: 16, name: 'Ontario' }, j: { who: 'scc', x: 50, name: 'Supreme Court', flip: false }, r: { who: 'ron', x: 84, name: 'Ron' } },
       beats: [
        { cap: '1981. The case reaches the Supreme Court of Canada.', say: ['r', 'We told them about the mistake! Give our deposit back!'], mood: { r: 'a' } },
        { say: ['o', 'The tender rules say the deposit is forfeited.'] },
        { clear: true, say: ['j', 'When you bid, a contract already existed: Contract A.'], mood: { r: 'w' } },
        { clear: true, say: ['j', 'Appeal allowed. The owner keeps the deposit.'], sfx: { t: 'BANG!', x: 50, y: 40 }, mood: { o: 'h', r: 's' } },
        { stamp: { t: 'OWNER WINS', y: 46 } }
       ] } },
    { k: 'idea', c: 'm9-ron-courts' },
    { k: 'check', c: 'm9-ron-courts' }
   ]
  },
  {
   id: 'c4', t: 'Contract A and Contract B', concepts: ['m9-contract-a-b'],
   sum: 'The two contracts in every tender, and where Ron’s story sits.',
   steps: [
    { k: 'comic', t: 'Five envelopes, five contracts', take: 'A = the bid (one with **every** bidder). B = the build (only the winner).',
      scene: { bg: 'room', cast: { o: { who: 'owner', x: 15, name: 'Owner' } },
       beats: [
        { cap: 'Five contractors submit tenders.', prop: [{ id: 'e1', k: 'env', x: 36, y: 30, w: 11, label: 'Bid 1' }, { id: 'e2', k: 'env', x: 50, y: 30, w: 11, label: 'Bid 2' }, { id: 'e3', k: 'env', x: 64, y: 30, w: 11, label: 'Bid 3' }, { id: 'e4', k: 'env', x: 78, y: 30, w: 11, label: 'Bid 4' }, { id: 'e5', k: 'env', x: 92, y: 30, w: 11, label: 'Bid 5' }] },
        { say: ['o', 'Each bid that comes in makes its own Contract A with me.'], prop: [{ id: 'a1', k: 'mini', x: 36, y: 58, w: 10, label: 'A' }, { id: 'a2', k: 'mini', x: 50, y: 58, w: 10, label: 'A' }, { id: 'a3', k: 'mini', x: 64, y: 58, w: 10, label: 'A' }, { id: 'a4', k: 'mini', x: 78, y: 58, w: 10, label: 'A' }, { id: 'a5', k: 'mini', x: 92, y: 58, w: 10, label: 'A' }] },
        { cap: '**Contract A** = the bidding contract. Its terms are the tender rules: the bid can’t be withdrawn, the deposit is at risk, and the winner must sign.' },
        { drop: ['e2', 'e3', 'e4', 'e5', 'a2', 'a3', 'a4', 'a5'], move: { e1: [44, 30], a1: [44, 58] }, say: ['o', 'I accept Bid 1.'], cap: 'The owner accepts one bid…' },
        { prop: { id: 'B', k: 'scroll', x: 72, y: 40, w: 30, title: 'Contract B', sub: 'the construction contract' }, mood: { o: 'h' }, cap: '…and only then does **Contract B**, the construction contract, form with the winner.' }
       ] } },
    { k: 'build', t: 'Contract A vs Contract B', take: 'A is unilateral. B is bilateral. In Ron’s case, B never formed.',
      fig: { type: 'vs', a: 'Contract A', b: 'Contract B', rows: [
       ['What it is', 'The bidding (tender) contract', 'The construction contract', 'A is about bidding. B is about building.'],
       ['Starts when', 'A bidder submits a tender', 'The owner accepts a tender', 'A forms automatically on submission. B needs the owner’s acceptance.'],
       ['Between', 'The owner and **each** bidder', 'The owner and the winner only', 'Five bids means five Contract As, but only one Contract B.'],
       ['Terms come from', 'The tender documents', 'The construction contract (e.g. CCDC 2)', 'Contract A’s terms: the bid is irrevocable, a deposit is required, and the winner must sign B.'],
       ['Type', 'Unilateral', 'Bilateral', 'B is a two-way exchange: work promised for payment promised.'],
       ['In Ron’s case', 'Formed when Ron bid; Ron broke it', 'Never formed: Ron refused to sign', 'Breaking Contract A is what cost Ron its deposit.']
      ] } },
    { k: 'build', t: 'Stack it on the story', take: 'Refusing to sign Contract B was a breach of Contract A, and the deposit was security for exactly that promise.',
      fig: { type: 'flow', pre: 3, items: [
       ['Ron submits its bid', 'Contract A forms', ''],
       ['The bids are opened', 'Ron is lowest by about $632,000', ''],
       ['About an hour later', 'Ron reports the $750,058 mistake', ''],
       ['The owner accepts and sends the contract', '“Sign the construction contract.”', 'Accepting a bid is the step that would create Contract B.'],
       ['Ron refuses to sign', 'Contract B never forms', 'Contract A said the chosen bidder must sign. Refusing breaks Contract A.'],
       ['Deposit forfeited', 'The owner keeps $150,000', 'The deposit secured Ron’s Contract A promises, so it’s gone.']
      ] } },
    { k: 'idea', c: 'm9-contract-a-b' },
    { k: 'check', c: 'm9-contract-a-b' },
    { k: 'check', c: 'm9-contract-a-b', noTF: true },
    { k: 'type', q: 'Explain the difference between Contract A and Contract B.', a: '**Contract A** is the bidding (tender) contract. It forms automatically when a bid is submitted, there is one with every bidder, and its terms are the tender rules (irrevocable bid, deposit, duty to sign B). **Contract B** is the construction contract. It forms when the owner accepts a bid, and it is only with the winner.', kw: [['bid', 'tender'], ['construct', 'build', 'work'], ['submit', 'submission'], ['accept', 'award', 'win']], need: 3, h: 'One is about bidding, one is about building. When does each one start?' }
   ]
  },
  {
   id: 'c5', t: 'Why Ron lost $150,000', concepts: ['m9-ron-two-reasons'],
   sum: 'The two reasons from the Supreme Court and the bid documents.',
   steps: [
    { k: 'comic', t: 'Two reasons', take: '1) The rules said FORFEIT. 2) The mistake was HIDDEN and found too LATE.',
      scene: { bg: 'court', cast: { j: { who: 'scc', x: 18, name: 'Supreme Court' }, r: { who: 'ron', x: 84, name: 'Ron' } },
       beats: [
        { cap: 'Why couldn’t Ron get its $150,000 back?', say: ['r', 'It was an honest mistake!'], mood: { r: 'w' } },
        { clear: true, prop: { id: 'r1', k: 'sign', x: 51, y: 38, w: 34, title: 'Reason 1: the rules', lines: ['Tender documents = Contract A', 'Refuse to sign → deposit lost'] }, say: ['j', 'The rules you agreed to: refuse to sign, lose the deposit.'] },
        { clear: true, drop: ['r1'], prop: { id: 'r2', k: 'sign', x: 51, y: 38, w: 34, title: 'Reason 2: the mistake', lines: ['You meant to send that bid', 'No error on its face'] }, say: ['j', 'Your mistake was hidden. It didn’t affect Contract A.'], mood: { r: 's' } },
        { clear: true, stamp: { t: 'FORFEITED', y: 30 } }
       ] } },
    { k: 'build', t: 'Two reasons, side by side', take: 'Rules + timing. Learn both reasons together.',
      fig: { type: 'cols', cols: [
       { h: '1 · The rules said forfeit', items: [['The tender documents are the terms of Contract A', 'Submitting a bid meant agreeing to these rules.'], ['They made the bid irrevocable', 'Ron couldn’t pull it back after the opening.'], ['Refuse to sign → the deposit is forfeited. Ron refused.', 'None of the conditions for getting the deposit back were met.']] },
       { h: '2 · The mistake didn’t touch Contract A', items: [['Ron meant to submit that exact tender', 'In form and substance, it was the tender Ron intended.'], ['No error was visible on its face', 'The bid just looked low.'], ['The owner only learned of it after the opening', 'By then Contract A already existed, so the law of mistake couldn’t undo it.']] }
      ] } },
    { k: 'idea', c: 'm9-ron-two-reasons' },
    { k: 'check', c: 'm9-ron-two-reasons' },
    { k: 'type', q: 'Give the two reasons Ron Engineering couldn’t recover its deposit.', a: '1) The **tender documents** (the terms of Contract A) made the bid irrevocable and forfeited the deposit if the chosen bidder refused to sign. Ron refused. 2) The **mistake didn’t affect Contract A**: Ron meant to submit that tender, and the error wasn’t apparent on the face of the bid.', kw: [['forfeit', 'tender doc', 'bid doc', 'terms', 'rules', 'irrevocable', 'refus'], ['hidden', 'face', 'intend', 'meant', 'not apparent', 'not visible', 'didnt affect', 'did not affect', 'after']], need: 2, h: 'One reason is about the rules. The other is about the mistake itself.' }
   ]
  },
  {
   id: 'c6', t: 'Contract A cuts both ways', concepts: ['m9-owner-contract-a'],
   sum: 'The owner can breach Contract A too: M.J.B. and Tercon.',
   steps: [
    { k: 'comic', t: 'M.J.B.: the note on the bid', take: 'An owner may pass over the lowest bid, but it can’t accept a non-compliant one.',
      scene: { bg: 'room', cast: { o: { who: 'owner', x: 16, name: 'Owner' }, s: { who: 'sub', x: 84, name: 'M.J.B.' } },
       beats: [
        { cap: '1999. An owner calls for tenders with strict rules.', prop: { id: 'bd', k: 'board', x: 50, y: 40, w: 38, title: 'Bids', rows: [['Lowest', 'has a note', 'x'], ['M.J.B.', 'compliant']] } },
        { say: ['o', 'The lowest bid wins. Never mind its note.'], mood: { o: 'h' } },
        { say: ['s', 'That bid broke your own rules!'], mood: { s: 'a' }, anim: { s: 'shake' } },
        { clear: true, cap: 'The Supreme Court agreed with M.J.B.: accepting a non-compliant bid breaches Contract A, and the privilege clause doesn’t allow it.', stamp: { t: 'BREACH!', y: 28 }, mood: { o: 's' } }
       ] } },
    { k: 'comic', t: 'Tercon: the bidder who wasn’t allowed', take: 'Contract A binds the owner too.',
      scene: { bg: 'site', cast: { o: { who: 'owner', x: 16, name: 'B.C. (owner)' }, t: { who: 'rival', x: 84, name: 'Tercon' } },
       beats: [
        { cap: '2010. British Columbia picks a winner for a highway job.', say: ['o', 'The winner is… a bidder that wasn’t eligible.'] },
        { say: ['t', 'You broke your own tender rules!'], mood: { t: 'a' } },
        { say: ['o', 'Our exclusion clause says you can’t sue us!'], mood: { o: 'w' } },
        { clear: true, stamp: { t: 'BREACH!', y: 30 }, cap: 'The Supreme Court: the Province breached Contract A, and its exclusion clause didn’t protect it.' }
       ] } },
    { k: 'build', t: 'The tendering cases after Ron', take: 'For the assignment, name two: M.J.B. (1999) and Tercon (2010) are the safest picks.',
      fig: { type: 'timeline', items: [
       ['1981', 'R v Ron Engineering (SCC)', 'Contract A and Contract B are born.'],
       ['1986', 'Northern Construction v Gloge Heating (Alberta Court of Appeal)', 'A sub’s bid to a general contractor can be irrevocable too.'],
       ['1999', 'M.J.B. Enterprises v Defence Construction (SCC)', 'Only a compliant bid can be accepted, and a privilege clause doesn’t change that.'],
       ['2000', 'Martel Building v Canada (SCC)', 'No general duty of care in tort during commercial negotiations.'],
       ['2001', 'Naylor Group v Ellis-Don (SCC)', 'Contract A can also form between a general contractor and its subs.'],
       ['2007', 'Double N Earthmovers v Edmonton (SCC)', 'An owner can accept a bid that complies on its face. It doesn’t have to investigate.'],
       ['2010', 'Tercon Contractors v British Columbia (SCC)', 'Letting an ineligible bidder win breaches Contract A. The exclusion clause didn’t protect the Province.']
      ] } },
    { k: 'idea', c: 'm9-owner-contract-a' },
    { k: 'check', c: 'm9-owner-contract-a' },
    { k: 'type', q: 'Can the owner breach Contract A? Give one example.', a: '**Yes.** For example, by accepting a non-compliant bid (M.J.B., 1999), letting an ineligible bidder win (Tercon, 2010), or not treating all bidders fairly and equally.', kw: [['yes', 'can'], ['compliant', 'ineligible', 'eligib', 'fair', 'equal', 'own rules', 'bid shop', 'mjb', 'm j b', 'tercon']], need: 2, h: 'Think about the two cases in this chapter.' }
   ]
  },
  {
   id: 'c7', t: 'The case in ten answers', concepts: ['m9-ron-answers'],
   sum: 'The reading-assignment questions. Say each answer out loud before you check it.',
   steps: [
    { k: 'qa', t: 'R v Ron Engineering: the ten questions', sub: 'Answer each one out loud first, then tap it to check. If your prof’s answers at the review differ, go with his. He said the bid was irrevocable for 30 days (the decision says 60).',
      items: [
       ['What was wrong with Ron’s bid, and what did we call it in class?', 'It left out $750,058 for its own crews’ work. In class: a **unilateral mistake** (one-sided and negligent).'],
       ['When was the problem apparent, and why is that important?', 'Only **after the tenders were opened**, about an hour later. Contract A had already formed, so the bid was irrevocable, and nothing on the bid showed the error.'],
       ['How much was the bid deposit, and what was it for?', '**$150,000** by certified cheque. It secured Ron’s Contract A promises: keep the bid open and sign Contract B if chosen.'],
       ['What was the verdict at trial?', 'The **owner won** and could keep the deposit. Its counterclaim was dismissed. (The Court of Appeal then reversed for Ron.)'],
       ['What did the Supreme Court decide about the tender process?', 'Submitting a tender can create a binding contract, **Contract A**, separate from the construction contract, **Contract B**. The trial result was restored.'],
       ['Contract A vs Contract B?', 'A is the **bidding** contract: it forms on submission, one with every bidder, and it’s unilateral. B is the **construction** contract: it forms on acceptance, only with the winner, and it’s bilateral.'],
       ['Can the owner breach Contract A?', '**Yes.** For example, by accepting a non-compliant bid or not treating bidders fairly and equally.'],
       ['Is Contract B an actual contract?', '**Yes.** It’s the real construction contract. In Ron’s case it never formed, because Ron refused to sign.'],
       ['What were the two reasons Ron couldn’t recover its deposit?', '(1) The tender documents made the bid irrevocable and forfeited the deposit if Ron refused to sign. (2) The mistake didn’t affect Contract A: Ron meant to submit that tender, and the error wasn’t on its face.'],
       ['Name two other Canadian tendering cases.', '**M.J.B. Enterprises v Defence Construction (1999)** and **Tercon Contractors v British Columbia (2010)**. Also Martel (2000), Naylor v Ellis-Don (2001) and Double N (2007).']
      ] },
    { k: 'type', q: 'Name two other significant Canadian cases on the tendering process.', a: '**M.J.B. Enterprises v Defence Construction (1999)** and **Tercon Contractors v British Columbia (2010)**. Others: Martel Building v Canada (2000), Naylor Group v Ellis-Don (2001), Double N Earthmovers v Edmonton (2007), Northern Construction v Gloge Heating (1986).', kw: [['mjb', 'm j b', 'defence', 'tercon', 'martel', 'naylor', 'double n', 'gloge', 'northern', 'ellis'], ['tercon', 'martel', 'naylor', 'double n', 'gloge', 'mjb', 'm j b', 'ellis']], need: 2, h: 'One from 1999 about a note on the lowest bid, and one from 2010 about an ineligible bidder.' },
    { k: 'check', c: 'm9-ron-answers' }
   ]
  }
 ],
 replay: [
  { bg: 'office', cast: { o: { who: 'owner', x: 20, mood: 'h' } }, beats: [{ prop: { id: 'c', k: 'sign', x: 62, y: 30, w: 44, title: 'CALL FOR TENDERS', lines: ['$150,000 deposit with every bid'] } }], cap: 'Ontario calls for tenders. Every bid needs a $150,000 deposit.' },
  { bg: 'room', cast: { r: { who: 'ron', x: 80, mood: 'h' } }, beats: [{ prop: { id: 'e', k: 'env', x: 42, y: 26, w: 20, label: '$2,748,000' } }, { prop: { id: 'q', k: 'cheque', x: 42, y: 62, w: 34, amt: '$150,000' } }], cap: 'Ron bids $2,748,000 and puts up the deposit.' },
  { bg: 'room', cast: { r: { who: 'ron', x: 80, mood: 's' } }, beats: [{ prop: { id: 'b', k: 'board', x: 40, y: 30, w: 46, title: 'Bids opened', rows: [['Ron', '$2,748,000', 'hl'], ['Next', '$3,380,464']] } }, { sfx: { t: 'GULP!', x: 80, y: 28 } }], cap: 'The bids are opened. Ron is about $632,000 below everyone.' },
  { bg: 'room', cast: { r: { who: 'ron', x: 78, mood: 'w' } }, beats: [{ prop: { id: 'k', k: 'clock', x: 36, y: 40, w: 24, h: 4, m: 5, label: '+1 hour' } }, { say: ['r', 'We left out $750,058!'] }], cap: 'About an hour after the opening, Ron finds its unilateral mistake.' },
  { bg: 'room', cast: { o: { who: 'owner', x: 20, mood: 'a' }, r: { who: 'ron', x: 80, mood: 'a' } }, beats: [{ say: ['o', 'Sign the contract.'] }, { say: ['r', 'No!'] }, { stamp: { t: 'KEPT $150,000' } }], cap: 'Ron refuses to sign. The owner keeps the deposit and hires the next bidder.' },
  { bg: 'court', cast: { j: { who: 'scc', x: 20 } }, beats: [{ prop: { id: 'l', k: 'board', x: 62, y: 26, w: 52, title: 'The three courts', rows: [['Trial', 'Owner', 'win'], ['Court of Appeal', 'Ron'], ['Supreme Court (1981)', 'Owner', 'win']] } }], cap: 'Trial: owner. Court of Appeal: Ron. Supreme Court: owner, for good.' },
  { bg: 'room', cast: { o: { who: 'owner', x: 16 } }, beats: [{ prop: { id: 'A', k: 'scroll', x: 48, y: 28, w: 30, title: 'Contract A', sub: 'formed when Ron bid' } }, { prop: { id: 'B', k: 'scroll', x: 76, y: 56, w: 30, title: 'Contract B', sub: 'never formed', strike: true } }], cap: 'Contract A formed the moment Ron bid. Contract B never formed.' },
  { bg: 'court', cast: { j: { who: 'scc', x: 20 } }, beats: [{ prop: { id: 'r', k: 'sign', x: 62, y: 28, w: 48, title: 'Why Ron lost', lines: ['1. The rules said forfeit', '2. The mistake was hidden'] } }, { stamp: { t: 'FORFEITED', y: 70 } }], cap: 'Two reasons: the tender rules said forfeit, and the hidden mistake didn’t affect Contract A.' }
 ]
};
