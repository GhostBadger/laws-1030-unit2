/* Mission 2: breach and remedies. */
window.MISSIONS = window.MISSIONS || {};
window.MISSIONS.m2 = {
 id: 'm2',
 title: 'Breach and remedies',
 quizN: 10,
 doneLine: 'You can now rate a breach, spot repudiation, name the three kinds of damages, and pick the right remedy when money isn’t enough.',
 ch: [
  {
   id: 'c1', t: 'How bad is the breach?', concepts: ['m8-minor-breach', 'm8-ordinary-breach', 'm8-fundamental-breach'],
   sum: 'Three levels of breach, and the big question: are you allowed to stop performing? Your prof says this is on the test for sure.',
   steps: [
    { k: 'build', t: 'The breach-o-meter', take: 'Minor = money only. Middle = keep doing your part. Fundamental = you’re free.',
      fig: { type: 'meter', zones: ['Minor', 'Breach', 'Fundamental'], items: [
       [0, 'Minor breach', 'A small promise on the side of the deal is broken.', 'It becomes a **warranty** issue: you get damages, but NOT rescission. Both sides keep performing.'],
       [1, 'Breach (the middle level)', 'Something real went wrong, but not the heart of the deal.', 'You **may** be released later. Promises performed independently still bind you, so keep performing and get advice.'],
       [2, 'Fundamental breach', 'It goes to the **root** of the agreement.', 'You’re **exonerated**: you can treat the contract as over. Exemption clauses won’t protect the party in breach (course rule). Stop accepting its benefits.']
      ] } },
    { k: 'comic', t: 'Level 1: the dead drill battery', take: 'Minor breach → warranty → damages or a fix, NOT rescission.',
      scene: { bg: 'office', cast: { b: { who: 'buyer', x: 18, name: 'You' }, f: { who: 'seller', x: 82, name: 'Tool store' } },
       beats: [
        { cap: 'Three months in, the battery in your new drill dies. The drill came with a battery warranty.', prop: { id: 'w', k: 'sign', x: 50, y: 38, w: 34, title: 'WARRANTY', lines: ['Free battery replacement'] }, mood: { b: 'a' }, say: ['b', 'I want ALL my money back!'] },
        { say: ['f', 'That’s a minor breach. We’ll replace the battery.'], mood: { f: 'h' } },
        { clear: true, cap: 'A minor breach becomes a **warranty** issue. You get the fix or compensation, but you can’t cancel the deal.', stamp: { t: 'WARRANTY', g: 1, y: 30 }, mood: { b: 'n' } }
       ] } },
    { k: 'comic', t: 'Level 2: two weeks late', take: 'Middle-level breach: you may still have to perform. Don’t stop without legal advice.',
      scene: { bg: 'site', cast: { r: { who: 'ron', x: 18, name: 'Your company' }, l: { who: 'agent', x: 82, name: 'Your lawyer', hidden: true } },
       beats: [
        { cap: 'The owner is two weeks late on your progress payment.', prop: { id: 'c', k: 'icon', icon: 'cal', x: 50, y: 40, w: 20, label: '2 weeks late' }, say: ['r', 'That’s it. Pull every crew off site tomorrow!'], mood: { r: 'a' } },
        { enter: ['l'], say: ['l', 'Careful! This breach doesn’t automatically free you.'] },
        { say: ['l', 'Keep working, document it, and use the contract’s process.'], mood: { r: 'w' } },
        { clear: true, cap: 'If you just walk off, **you** could become the party in breach.', sfx: { t: 'WHOA!', x: 50, y: 26 } }
       ] } },
    { k: 'comic', t: 'Level 3: “Sue me”', take: 'Root of the deal + immediate release = fundamental breach.',
      scene: { bg: 'site', cast: { r: { who: 'ron', x: 18, name: 'You' }, o: { who: 'owner', x: 82, name: 'Owner' } },
       beats: [
        { cap: 'You finish a $150,000 gym fit-out in one month.', prop: { id: 'b', k: 'icon', icon: 'bag', x: 50, y: 40, w: 18, label: '$150,000 owed' }, say: ['r', 'Here’s the invoice.'], mood: { r: 'h' } },
        { say: ['o', 'I don’t have the money. Sue me. I’ll just go bankrupt.'], mood: { o: 'a' } },
        { mood: { r: 's' }, anim: { r: 'shake' }, sfx: { t: 'WHAT?!', x: 22, y: 30 } },
        { clear: true, cap: 'Refusing to pay at all goes to the **root** of the deal. That’s a fundamental breach: you can treat the contract as over (with a lawyer’s advice).', stamp: { t: 'FUNDAMENTAL', y: 30 } }
       ] } },
    { k: 'idea', c: 'm8-minor-breach' },
    { k: 'check', c: 'm8-minor-breach' },
    { k: 'idea', c: 'm8-ordinary-breach' },
    { k: 'check', c: 'm8-ordinary-breach' },
    { k: 'idea', c: 'm8-fundamental-breach' },
    { k: 'check', c: 'm8-fundamental-breach' },
    { k: 'type', q: 'Which level of breach lets the injured party stop performing (be exonerated), and what makes a breach reach that level?', a: 'A **fundamental breach**: a breach of significant proportion that goes to the **root** of the agreement.', kw: [['fundamental'], ['root', 'significant', 'essential', 'major', 'heart']], need: 2, h: 'It’s the most serious level. How deep into the deal does it go?' },
    { k: 'type', q: 'In the eyes of the law, what does a minor breach become, and what can the injured party get (and not get)?', a: 'It becomes a **warranty** issue: the injured party can get **damages**, but not rescission (it can’t cancel the contract).', kw: [['warrant'], ['damage', 'compensat', 'money', 'not rescis', 'no rescis', 'cant cancel', 'not cancel']], need: 2, h: 'The same word shows up when you buy a new appliance.' }
   ]
  },
  {
   id: 'c2', t: 'Repudiation', concepts: ['m8-repudiation', 'm8-express-implied', 'm8-anticipatory'],
   sum: 'Refusing to perform, by what you say or by what you do, and seeing it coming before the due date.',
   steps: [
    { k: 'comic', t: 'Said it, or acted like it?', take: 'Express = said it. Implied = acted like it, and that’s hard to prove.',
      scene: { bg: 'site', cast: { r: { who: 'ron', x: 18, name: 'General contractor' }, s: { who: 'sub', x: 82, name: 'Drywall sub' } },
       beats: [
        { cap: 'Monday, 6 a.m. A text from your drywall sub.', prop: { id: 't', k: 'sign', x: 50, y: 38, w: 34, title: 'TEXT MESSAGE', lines: ['“We’re not doing the rest of this contract.”'] }, mood: { r: 's' } },
        { say: ['r', 'They just told me straight out.'], cap: 'Saying it in words = **express** repudiation.' },
        { drop: ['t'], exit: ['s'], cap: 'Tuesday. The framing crew just doesn’t show up, and nobody answers the phone.', prop: { id: 'k', k: 'clock', x: 54, y: 38, w: 22, h: 7, m: 0, label: '7:00 · no crew' }, say: ['r', 'Are they quitting? I can’t be sure…'], mood: { r: 'w' } },
        { clear: true, cap: 'Acting like it (conduct) = **implied** repudiation. It’s much harder to prove.', sfx: { t: '???', x: 54, y: 28 } }
       ] } },
    { k: 'build', t: 'Express vs implied repudiation', take: 'Before you replace someone for “implied” repudiation, confirm it.',
      fig: { type: 'vs', a: 'Express', b: 'Implied', rows: [
       ['How you know', 'They tell you', 'You infer it from their conduct', 'Repudiation is a refusal to perform, either communicated or shown by conduct.'],
       ['Example', '“We can’t finish.”', 'The crew stops showing up', 'Your prof: express is through communication, implied is through conduct.'],
       ['How sure?', 'Clear', 'Hard to determine', 'They may still turn up and perform on time.'],
       ['The risk', 'Low', 'Guess wrong and YOU may be in breach', 'Like the snow-plow story: confirm before you hire someone else.']
      ] } },
    { k: 'build', t: 'Anticipatory breach: seeing it coming', take: 'Anticipatory = BEFORE the due date. You can act now, or wait for the date and then sue.',
      fig: { type: 'timeline', items: [
       ['June', 'Contract: the floors must be done by Sept. 1', 'The school’s prime contract has delay penalties.'],
       ['Mid-Aug.', 'The flooring sub has barely started and skips every site meeting', 'You can see it coming: an advance sign that they won’t perform when it’s due.'],
       ['Option A', 'Treat the contract as at an end now, and sue', 'Allowed when the promise is important. Get advice first.'],
       ['Option B', 'Wait for Sept. 1, then sue for non-performance', 'Waiting is allowed, but you take the risk that something else ends the contract first.']
      ] } },
    { k: 'idea', c: 'm8-repudiation' },
    { k: 'check', c: 'm8-repudiation' },
    { k: 'idea', c: 'm8-express-implied' },
    { k: 'check', c: 'm8-express-implied' },
    { k: 'idea', c: 'm8-anticipatory' },
    { k: 'check', c: 'm8-anticipatory' },
    { k: 'type', q: 'In April, your roofing sub emails to say they won’t show up for the roof work booked for July. What type of repudiation is this, and what are your two options?', a: '**Express, anticipatory** repudiation (anticipatory breach). You can treat the contract as at an end now (and sue), or treat it as continuing, wait for the July date, and then sue for non-performance.', kw: [['anticipat'], ['end', 'terminat', 'wait', 'continu', 'now']], need: 2, h: 'The work isn’t due yet, but they’ve already told you. Can you act now, or wait it out?' },
    { k: 'type', q: 'How would you tell express repudiation apart from implied repudiation?', a: '**Express**: the party clearly communicates that it won’t perform. **Implied**: it has to be worked out from the party’s actions or conduct, so it’s harder to determine.', kw: [['communicat', 'clear', 'stat', 'told', 'tell', 'say', 'said', 'writ', 'direct', 'word'], ['action', 'conduct', 'infer', 'determin', 'behav', 'figure', 'act']], need: 2, h: 'One is said out loud. The other you work out from what they do.' }
   ]
  },
  {
   id: 'c3', t: 'Make them whole', concepts: ['m8-restitutio', 'm8-substantial-performance', 'm8-damages-basics'],
   sum: 'What remedies try to do, why a mostly-finished job still gets paid, and why you must prove your loss.',
   steps: [
    { k: 'comic', t: 'The roofer who walked off', take: 'Restitutio in integrum today = make the injured party whole, usually with money.',
      scene: { bg: 'court', cast: { o: { who: 'owner', x: 18, name: 'Owner' }, j: { who: 'judge', x: 82, name: 'Judge' } },
       beats: [
        { cap: 'Your roofer walks off the job halfway through.', prop: { id: 'b', k: 'icon', icon: 'bag', x: 50, y: 40, w: 18, label: '+$8,000' }, say: ['o', 'A new roofer costs me $8,000 more!'], mood: { o: 'a' } },
        { say: ['j', 'I can’t rewind time. But I can make you whole.'] },
        { cap: '**Restitutio in integrum.** Then: put things back the way they were. Now: make the injured party whole, usually with money.', say: ['j', 'The first roofer pays the extra $8,000.'], mood: { o: 'h' } },
        { clear: true, stamp: { t: 'MADE WHOLE', g: 1, y: 30 } }
       ] } },
    { k: 'build', t: 'Restitutio in integrum: then and now', take: 'That’s why the usual remedy for breach is money (monetary damages).',
      fig: { type: 'vs', a: 'Then (originally)', b: 'Now (today)', rows: [
       ['What it means', 'Restore the original position', 'Make the injured party whole', 'The Latin means “restoration to the original condition”.'],
       ['So the court…', 'Tries to undo the deal', 'Orders money for the loss', 'Courts can’t rebuild the past, so they compensate.'],
       ['On the test', 'The “then” meaning', 'The “now” meaning: damages', 'Expect a question that checks you know both.']
      ] } },
    { k: 'comic', t: 'The framers who left at 95%', take: 'Mostly done? Pay for it, minus the shortfall. No free job.',
      scene: { bg: 'site', cast: { r: { who: 'ron', x: 18, name: 'General contractor' }, s: { who: 'sub', x: 82, name: 'Framing sub' } },
       beats: [
        { cap: 'Your framing sub finishes about 95% of its work, then leaves the job.', prop: { id: 'f', k: 'sign', x: 50, y: 38, w: 32, title: 'Framing', lines: ['95% done ✓', '5% left ✗'] }, say: ['s', 'We’re out. Pay us.'] },
        { say: ['r', 'Pay you? Not one cent!'], mood: { r: 'a' } },
        { clear: true, cap: '**Substantial performance:** they largely performed, so you can’t refuse to pay. You pay the price **minus** a fair deduction.', say: ['r', 'Fine. The price, minus the cost to finish.'], mood: { r: 'w' } }
       ] } },
    { k: 'build', t: 'Substantial performance in numbers (example)', take: 'Refusing to pay anything would make the general contractor the one in breach.',
      fig: { type: 'calc', items: [
       ['Framing contract price (example)', '$100,000', 'Example numbers, made up to show how the deduction works.'],
       ['Minus: the cost of finishing the last 5%', '− $7,000', 'The injured party gets a deduction or damages for what’s missing.', 'neg'],
       ['Minus: the extra cost of bringing in a new crew', '− $2,000', 'Only proven, reasonable extra costs count.', 'neg'],
       ['What the general contractor still pays', '$91,000', 'No free job: the sub is paid for the work it did.', 'tot']
      ] } },
    { k: 'note', kick: 'Before any damages', t: 'Prove it!', big: 'You can sue for your loss, but you must **prove** it.',
      pts: ['Invoices, schedules, payroll: proof wins. Claims you can’t prove won’t be awarded.', 'The court tries to put you where you’d be if the breach hadn’t happened.', 'Next chapter: the three kinds of damages, General, Special and Punitive.'], tip: 'No proof, no damages.' },
    { k: 'idea', c: 'm8-restitutio' },
    { k: 'check', c: 'm8-restitutio' },
    { k: 'idea', c: 'm8-substantial-performance' },
    { k: 'check', c: 'm8-substantial-performance' },
    { k: 'idea', c: 'm8-damages-basics' },
    { k: 'check', c: 'm8-damages-basics' },
    { k: 'type', q: 'Define “restitutio in integrum.” How do courts read it today?', a: 'It means restoring a party to its **original position** (before the breach). Today it generally means making the party **whole**: compensating it for its losses, usually with money.', kw: [['restor', 'return', 'original', 'back', 'before'], ['whole', 'compensat', 'money', 'damage']], need: 2, h: 'Originally: back in time. Today: a phrase meaning “complete again”.' },
    { k: 'type', q: 'A contractor finishes almost all of a renovation, but a few deficiencies remain. The owner refuses to pay anything. Which doctrine applies, and what is the owner entitled to?', a: 'The doctrine of **substantial performance**. The contractor largely performed, so the owner must pay, but it gets a **deduction** in price (or damages) for the deficiencies.', kw: [['substantial'], ['deduct', 'reduc', 'damage', 'less', 'minus', 'lower']], need: 2, h: 'The contractor did most of the work. What does the owner get instead of refusing to pay?' }
   ]
  },
  {
   id: 'c4', t: 'General, special, punitive', concepts: ['m8-general-damages', 'm8-special-damages', 'm8-punitive-damages'],
   sum: 'The three kinds of damages. Know them by name, by example, and by how often they’re awarded.',
   steps: [
    { k: 'build', t: 'The three kinds of damages', take: 'G-S-P: General (usual) · Special (extra) · Punitive (rare).',
      fig: { type: 'tree', root: 'Damages: money for a PROVEN loss', items: [
       ['General', 'The actual loss. The normal award.', 'The most common kind. Example: the supplier’s loss on concrete you refused.'],
       ['Special', 'Extra, unusual losses', 'Losses that don’t normally flow from this kind of breach, like moving costs. The slide also lists pain and suffering, and court and legal costs.'],
       ['Punitive', 'Punishment. RARE.', 'Only for deceitful, malicious or fraudulent conduct, or conduct toward vulnerable people.']
      ] } },
    { k: 'comic', t: 'General: the wasted concrete', take: 'General damages = the money actually lost.',
      scene: { bg: 'site', cast: { r: { who: 'ron', x: 18, name: 'Contractor' }, s: { who: 'rival', x: 82, name: 'Concrete supplier' } },
       beats: [
        { cap: 'You order 15 m³ of concrete for a pour.', prop: { id: 't', k: 'icon', icon: 'truck', x: 50, y: 40, w: 24, label: '15 m³ mixed' }, say: ['r', 'Actually, I only need 5. Take the rest back.'] },
        { say: ['s', 'It’s already mixed! I have to dump 10 m³!'], mood: { s: 'a' }, anim: { s: 'shake' } },
        { clear: true, cap: '**General damages:** the supplier’s actual loss on the wasted 10 m³. The usual award.', stamp: { t: 'GENERAL', y: 30 } }
       ] } },
    { k: 'comic', t: 'Special: the job that wasn’t there', take: 'Special damages = extra, unusual losses. They must be itemized and proven.',
      scene: { bg: 'office', cast: { b: { who: 'buyer', x: 18, name: 'Site supervisor' }, o: { who: 'owner', x: 82, name: 'New employer' } },
       beats: [
        { cap: 'A site supervisor takes a job in another province. He pays $4,000 for movers.', prop: { id: 't', k: 'icon', icon: 'truck', x: 50, y: 40, w: 24, label: '$4,000 move' }, say: ['b', 'New city, new job!'], mood: { b: 'h' } },
        { say: ['o', 'Sorry. The position was cancelled.'] },
        { mood: { b: 's' }, anim: { b: 'shake' }, sfx: { t: 'WHAT?!', x: 22, y: 30 } },
        { clear: true, cap: 'Moving costs aren’t the normal loss from a broken job offer. They may be claimed as **special damages**, if he can prove them.', stamp: { t: 'SPECIAL', y: 30 } }
       ] } },
    { k: 'comic', t: 'Punitive: vanishing condo deposits', take: 'Punitive = punish. RARE. Only for deceit, malice, fraud or vulnerable victims.',
      scene: { bg: 'office', cast: { b: { who: 'buyer', x: 18, name: 'Condo buyer' }, d: { who: 'rival', x: 82, name: 'Developer' } },
       beats: [
        { cap: 'A developer collects deposits from condo buyers…', prop: { id: 'b', k: 'icon', icon: 'bag', x: 50, y: 40, w: 18, label: 'Deposits' }, say: ['d', 'Sign here! Deposits are due today.'], mood: { d: 'h' } },
        { drop: ['b'], cap: '…for condos it never meant to build.', say: ['b', 'Where’s the building?!'], mood: { b: 'a' } },
        { clear: true, cap: 'Deceit toward people in a vulnerable spot: the rare case where a court may add **punitive damages** on top of the money owed.', stamp: { t: 'PUNITIVE', y: 30 } }
       ] } },
    { k: 'note', kick: 'On the test', t: 'Damages in four lines', pts: ['**General** = the actual loss. The most common award.', '**Special** = extra, unusual losses (the slide lists pain and suffering, and court and legal costs). Specific situations only.', '**Punitive** = punishment for deceit, malice or fraud. Rare in contracts.', 'Your prof said **pecuniary damages are not on the test**.'], tip: 'G-S-P, and always prove it.' },
    { k: 'idea', c: 'm8-general-damages' },
    { k: 'check', c: 'm8-general-damages' },
    { k: 'idea', c: 'm8-special-damages' },
    { k: 'check', c: 'm8-special-damages' },
    { k: 'idea', c: 'm8-punitive-damages' },
    { k: 'check', c: 'm8-punitive-damages' },
    { k: 'type', q: 'What is the court’s position on punitive damages in contract cases, and when might they be awarded?', a: 'They are **rare** in breach of contract, because civil courts aim to compensate, not punish. They may be awarded to **punish** deceitful, malicious or offensive conduct, fraudulent misrepresentation, or conduct toward vulnerable parties.', kw: [['rare', 'seldom', 'not often', 'uncommon'], ['punish', 'deceit', 'malic', 'fraud', 'vulnerable', 'offensive']], need: 2, h: 'How often do courts give them? And what kind of behaviour are they meant to punish?' },
    { k: 'type', q: 'A buyer moves across the country to run a business they agreed to buy. The seller backs out. The buyer sues for the cost of the move. What kind of damages are these, and what must the buyer do to get them?', a: '**Special damages**: they don’t arise naturally from a breach like this. They must be carefully **itemized and proven**.', kw: [['special'], ['itemiz', 'prove', 'proof', 'evidence', 'list', 'receipt']], need: 2, h: 'Does a failed business purchase normally lead to a move? And what extra work does that claim need?' }
   ]
  },
  {
   id: 'c5', t: 'Mitigate, and damages agreed in advance', concepts: ['m8-mitigation', 'm8-liquidated', 'm8-penalty-clause'],
   sum: 'The injured party must keep its loss down. And a contract can price a breach in advance, but it can’t set a punishment.',
   steps: [
    { k: 'comic', t: 'The truckload of apples', take: 'Mitigate = minimise. Act fast, act reasonably, and keep proof of what you did.',
      scene: { bg: 'yard', cast: { f: { who: 'seller', x: 18, name: 'Farmer' }, b: { who: 'buyer', x: 82, name: 'Buyer' } },
       beats: [
        { cap: 'A farmer delivers a full truckload of apples.', prop: { id: 'a', k: 'icon', icon: 'apples', x: 50, y: 40, w: 22, label: 'Full truckload' }, say: ['b', 'I’ll only take half.'], mood: { f: 's' } },
        { think: ['f', 'Let the rest rot and sue for everything?'], mood: { f: 'w' } },
        { clear: true, say: ['f', 'No. I’ll sell the other half somewhere else today.'], mood: { f: 'h' }, prop: { id: 'a', k: 'icon', icon: 'truck', x: 50, y: 40, w: 24, label: 'Sold elsewhere' } },
        { clear: true, cap: 'That’s the **duty to mitigate**: act quickly and reasonably to cut your loss, then sue for the difference.', stamp: { t: 'MITIGATED', g: 1, y: 30 } }
       ] } },
    { k: 'build', t: 'Mitigation math', take: 'The injured party recovers only the loss it couldn’t reasonably avoid.',
      fig: { type: 'calc', items: [
       ['Contract price of the produce', '$20,000', 'The buyer refuses the whole $20,000 delivery.'],
       ['The seller resells it right away for', '− $14,000', 'Reselling fast is mitigation.', 'neg'],
       ['The seller’s claim (its actual loss)', '$6,000', 'The seller met its duty to mitigate, so it can claim the $6,000 difference.', 'tot']
      ] } },
    { k: 'comic', t: 'The $10,000-a-day clause', take: 'A clause that punishes is a penalty, and it’s void. A genuine estimate is enforced.',
      scene: { bg: 'office', cast: { o: { who: 'owner', x: 18, name: 'Owner' }, r: { who: 'ron', x: 82, name: 'Contractor' } },
       beats: [
        { cap: 'A $100,000 renovation contract has a late-finish clause.', prop: { id: 's', k: 'sign', x: 50, y: 38, w: 32, title: 'Finish late?', lines: ['Pay $10,000 a day'] }, say: ['o', 'Finish late and you pay $10,000 a day.'], mood: { o: 'h' } },
        { say: ['r', 'A late day only costs you about $300!'], mood: { r: 'a' } },
        { clear: true, cap: 'It punishes instead of estimating the real loss: a **penalty clause**. A court treats it as void. The owner can still claim its proven actual loss.', stamp: { t: 'VOID', y: 30 } }
       ] } },
    { k: 'build', t: 'Liquidated damages vs a penalty clause', take: 'Estimate = enforced. Punishment = penalty = void.',
      fig: { type: 'vs', a: 'Liquidated damages', b: 'Penalty clause', rows: [
       ['What it is', 'A bona fide (honest) estimate of the loss', 'An amount meant to punish', 'Both are written into the contract before any breach happens.'],
       ['Example', '$2,500 a day, worked out from the real cost of a late school opening', '$10,000 a day when the real cost is about $300', 'Compare the amount to the actual loss.'],
       ['Will a court enforce it?', 'Yes, if it reflects the actual loss', 'No: it’s void', 'Civil courts don’t punish parties to a contract.'],
       ['Watch out', 'Changes that extend the time or value can knock it out', 'The owner still gets its proven loss', 'Your prof’s tip: change orders that add time can make the clause void.']
      ] } },
    { k: 'idea', c: 'm8-mitigation' },
    { k: 'check', c: 'm8-mitigation' },
    { k: 'idea', c: 'm8-liquidated' },
    { k: 'check', c: 'm8-liquidated' },
    { k: 'idea', c: 'm8-penalty-clause' },
    { k: 'check', c: 'm8-penalty-clause' },
    { k: 'type', q: 'A buyer refuses a $20,000 delivery of fresh produce. The seller immediately resells it elsewhere for $14,000. How much can the seller claim, and which duty did it follow?', a: '**$6,000**, the actual loss ($20,000 − $14,000). The seller followed the **duty to mitigate**.', kw: [['6000', '6 000', '6k', 'six thousand'], ['mitigat', 'reduc', 'minimi', 'limit']], need: 2, h: 'Subtract what the seller got from the contract price. What is acting fast to cut your loss called?' },
    { k: 'type', q: 'What is the difference between a valid liquidated damages clause and a penalty clause?', a: 'A **liquidated damages** clause is a bona fide (genuine) **estimate** of the actual loss, agreed when the contract is made, and it’s enforced. A **penalty** clause tries to **punish** the party in breach, and courts treat it as void.', kw: [['estimat', 'bona fide', 'actual', 'genuine', 'real', 'honest'], ['punish', 'penal', 'void']], need: 2, h: 'One is an honest guess at the real loss. The other tries to do something civil courts won’t do.' }
   ]
  },
  {
   id: 'c6', t: 'When money isn’t enough', concepts: ['m8-specific-performance', 'm8-injunction', 'm8-quantum-meruit'],
   sum: 'Three more remedies: do it, don’t do it, or get paid a fair price.',
   steps: [
    { k: 'comic', t: 'Specific performance: the seller who won’t move', take: 'Money not enough → specific performance → DO what you promised (usually real estate).',
      scene: { bg: 'yard', cast: { f: { who: 'seller', x: 18, name: 'Seller' }, b: { who: 'buyer', x: 82, name: 'Buyer' } },
       beats: [
        { cap: 'Closing day. The seller refuses to hand over the house.', prop: { id: 'h', k: 'icon', icon: 'house', x: 50, y: 40, w: 22, label: 'Sold…?' }, say: ['f', 'I changed my mind. I’m staying!'], mood: { f: 'a' } },
        { say: ['b', 'But I already sold my own home!'], mood: { b: 's' } },
        { clear: true, cap: 'Every property is unique, so money isn’t enough. The court can order **specific performance**: complete the sale (or face a fine or jail for contempt).', stamp: { t: 'DO IT!', y: 30 } }
       ] } },
    { k: 'comic', t: 'Injunction: the non-compete promise', take: 'Specific performance = DO. Injunction = DON’T.',
      scene: { bg: 'office', cast: { m: { who: 'agent', x: 18, name: 'Maria' }, b: { who: 'buyer', x: 82, name: 'Buyer' } },
       beats: [
        { cap: 'Maria sells her renovation business. She promises not to compete in the same city for 2 years.', prop: { id: 'p', k: 'scroll', x: 50, y: 38, w: 30, title: 'No competing', sub: 'for 2 years' } },
        { drop: ['p'], cap: 'Six months later…', prop: { id: 'g', k: 'sign', x: 50, y: 38, w: 32, title: 'GRAND OPENING', lines: ['Maria’s Renovations'] }, say: ['m', 'New company, same city!'], mood: { m: 'h' } },
        { say: ['b', 'You promised not to do that!'], mood: { b: 'a' } },
        { clear: true, cap: 'The court can order an **injunction**: STOP doing what you promised not to do.', stamp: { t: 'STOP!', y: 30 } }
       ] } },
    { k: 'comic', t: 'Quantum meruit: the extra landscaping', take: 'Quantum meruit = “as much as is deserved” = a reasonable price, not the contract price.',
      scene: { bg: 'yard', cast: { r: { who: 'ron', x: 18, name: 'Contractor' }, o: { who: 'owner', x: 82, name: 'Owner' } },
       beats: [
        { cap: 'Mid-job, the owner asks for extra landscaping. Nobody agrees on a price.', say: ['o', 'Could you do the gardens too?'], mood: { o: 'h' } },
        { say: ['r', 'Done! Here’s my bill.'], prop: { id: 's', k: 'sign', x: 50, y: 38, w: 32, title: 'Extra landscaping', lines: ['Price: never agreed'] }, mood: { r: 'h' } },
        { say: ['o', 'We never agreed on a price. I’m paying nothing.'], mood: { o: 'a', r: 's' } },
        { clear: true, cap: '**Quantum meruit**, “as much as is deserved”: the court sets a **reasonable price** for the work actually done.', stamp: { t: 'FAIR PRICE', g: 1, y: 30 } }
       ] } },
    { k: 'build', t: 'When money isn’t the whole answer', take: 'DO it · DON’T do it · PAY a fair price.',
      fig: { type: 'chips', items: [
       ['Specific performance', 'DO what you promised. Usually real estate.', 'An equitable remedy, used when damages are inadequate. Backed by fines or jail for contempt.'],
       ['Injunction', 'DON’T do what you promised not to do.', 'Basically the opposite of specific performance. Example: a non-compete promise.'],
       ['Quantum meruit', 'PAY a reasonable price for what was provided.', '“As much as is deserved.” It isn’t based on the contract price.']
      ] } },
    { k: 'idea', c: 'm8-specific-performance' },
    { k: 'check', c: 'm8-specific-performance' },
    { k: 'idea', c: 'm8-injunction' },
    { k: 'check', c: 'm8-injunction' },
    { k: 'idea', c: 'm8-quantum-meruit' },
    { k: 'check', c: 'm8-quantum-meruit' },
    { k: 'type', q: 'A seller backs out of selling you a specific piece of land. You want the land, not money. Which remedy do you ask for? And which remedy fits if someone promised NOT to do something and then did it?', a: '**Specific performance** (the court orders the seller to complete the deal; generally used for real estate). For a promise not to do something: an **injunction**.', kw: [['specific'], ['injunct']], need: 2, h: 'One remedy forces someone to carry out the deal. Its “opposite” orders someone to stop.' },
    { k: 'type', q: 'Define a quantum meruit remedy.', a: '“**As much as is deserved**”: the court awards a **reasonable price** for the goods or services provided, not based on the contract.', kw: [['deserv', 'reasonable', 'worth', 'fair']], need: 1, h: 'Translate the Latin. What is the payment based on, if not the contract?' }
   ]
  }
 ],
 replay: [
  { bg: 'site', cast: { r: { who: 'ron', x: 18, mood: 'w' } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 28, w: 52, title: 'How bad is the breach?', lines: ['Minor → damages only', 'Breach → keep performing', 'Fundamental → you’re free'] } }], cap: 'Three levels of breach. Only a fundamental breach frees you.' },
  { bg: 'site', cast: { r: { who: 'ron', x: 18, mood: 's' }, s: { who: 'sub', x: 82 } }, beats: [{ say: ['s', 'We’re not doing the rest.'] }, { sfx: { t: 'EXPRESS', x: 50, y: 50 } }], cap: 'Repudiation: refusing to perform. Express = said it. Implied = acted like it.' },
  { bg: 'site', cast: { r: { who: 'ron', x: 18, mood: 'w' } }, beats: [{ prop: { id: 'c', k: 'icon', icon: 'cal', x: 60, y: 30, w: 22, label: 'Due Sept. 1' } }, { say: ['r', 'Mid-August, and they’ve barely started…'] }], cap: 'Anticipatory breach: you see it coming before the due date. Act now, or wait and sue.' },
  { bg: 'court', cast: { j: { who: 'judge', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 28, w: 50, title: 'Restitutio in integrum', lines: ['Then: put it back', 'Now: make whole with money'] } }], cap: 'Remedies make the injured party whole. Mostly finished? Pay, minus the shortfall.' },
  { bg: 'office', cast: { b: { who: 'buyer', x: 18 } }, beats: [{ prop: { id: 's', k: 'sign', x: 62, y: 28, w: 50, title: 'Damages: G · S · P', lines: ['General: actual loss', 'Special: extra, unusual', 'Punitive: punish (rare)'] } }], cap: 'Three kinds of damages, and you must always prove your loss.' },
  { bg: 'yard', cast: { f: { who: 'seller', x: 18, mood: 'h' } }, beats: [{ prop: { id: 'a', k: 'icon', icon: 'apples', x: 60, y: 30, w: 24, label: 'Sold elsewhere' } }, { stamp: { t: 'MITIGATED', g: 1, y: 76 } }], cap: 'Duty to mitigate: cut your loss fast. $20,000 − $14,000 resale = a $6,000 claim.' },
  { bg: 'office', cast: { o: { who: 'owner', x: 18 } }, beats: [{ prop: [{ id: 'a', k: 'scroll', x: 50, y: 26, w: 30, title: '$2,500/day', sub: 'honest estimate ✓' }, { id: 'b', k: 'scroll', x: 80, y: 56, w: 30, title: '$10,000/day', sub: 'penalty: void', strike: true }] }], cap: 'Liquidated damages: an honest estimate agreed in advance. A penalty clause is void.' },
  { bg: 'office', cast: {}, beats: [{ prop: [{ id: 'h', k: 'icon', icon: 'house', x: 20, y: 34, w: 20, label: 'DO it' }, { id: 'x', k: 'icon', icon: 'x', x: 50, y: 34, w: 16, label: 'DON’T' }, { id: 'b', k: 'icon', icon: 'bag', x: 80, y: 34, w: 16, label: 'Fair price' }] }], cap: 'Specific performance (do it), injunction (don’t), quantum meruit (a reasonable price).' }
 ]
};
