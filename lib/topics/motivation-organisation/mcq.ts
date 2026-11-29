import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "motivation-organisation-m1",
    title: "Paper 1 — Motivation Theories & Financial Rewards",
    questions: [
      {
        id: "motivation-organisation-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motivation-theories",
        question:
          "Which motivation theorist argued that employees are motivated primarily by money and should be paid per unit produced (**piece-rate**)?",
        options: [
          "Frederick Winslow Taylor",
          "Abraham Maslow",
          "Frederick Herzberg",
          "Elton Mayo",
        ],
        answerIndex: 0,
        hints: [
          "Think of 'Scientific Management', time-and-motion stopwatch studies, and factory division of labour.",
        ],
        explanation:
          "**F.W. Taylor** (Scientific Management) viewed workers as 'economic man' driven mainly by financial gain, advocating strict task specialisation and piece-rate wages rather than Maslow's psychological pyramid or Herzberg's intrinsic motivators.",
      },
      {
        id: "motivation-organisation-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motivation-theories",
        question:
          "In Abraham Maslow's Hierarchy of Needs, which tier sits **immediately above** Physiological needs?",
        options: [
          "Social (love and belonging) needs",
          "Safety and security needs",
          "Esteem needs",
          "Self-actualisation",
        ],
        answerIndex: 1,
        hints: [
          "Recall the 5 tiers from bottom to top: survival wages come first — what does a worker worry about next (contracts, H&S, sick pay)?",
        ],
        explanation:
          "Maslow's pyramid rises in order: **Physiological → Safety/Security → Social → Esteem → Self-actualisation**. Once basic living needs are met, permanent contracts and safe working conditions come next.",
      },
      {
        id: "motivation-organisation-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "According to Frederick Herzberg's Two-Factor Theory, which of the following is classified as a **motivator** rather than a hygiene factor?",
        options: [
          "Clean, air-conditioned factory working conditions",
          "A permanent employment contract with pension rights",
          "Delegated responsibility for solving client problems",
          "Fair company administration and break policies",
        ],
        answerIndex: 2,
        hints: [
          "Hygiene factors surround the job (conditions, security, rules); motivators are built into the challenge of the work itself.",
          "Look for something that gives an employee vertical growth and personal ownership.",
        ],
        explanation:
          "**Delegated responsibility** (along with achievement, recognition, interesting work and advancement) is a **Herzberg motivator** that creates job satisfaction. Working conditions, job security and company policy are **hygiene factors** that merely prevent dissatisfaction.",
      },
      {
        id: "motivation-organisation-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "GreenLeaf Café employs an average of **25 baristas** across its three branches. Over the past 12 months, **5 baristas** left the business. What is GreenLeaf Café's annual **labour turnover**?",
        options: ["5%", "15%", "20%", "25%"],
        answerIndex: 2,
        hints: [
          "Use Labour Turnover (%) = (Staff leaving ÷ Average number of staff) × 100.",
          "Compute (5 ÷ 25) × 100.",
        ],
        explanation:
          "Labour turnover = {{(5 / 25) * 100 = 20%}}. Confusing the headcount (25) with the percentage (25%) is a classic exam slip.",
      },
      {
        id: "motivation-organisation-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "Nadia runs a small **sole trader** hair salon employing 4 stylists (Paper 1 context). Which financial method of motivation is **legally impossible** for Nadia to offer her stylists?",
        options: [
          "Sales commission on haircare products sold",
          "An annual Christmas bonus tied to salon profit",
          "Fringe benefits such as free styling and staff discounts",
          "An employee share ownership scheme",
        ],
        answerIndex: 3,
        hints: [
          "Check the legal ownership structure in the stem: Nadia is an *unincorporated* sole trader.",
          "Which reward exists only in incorporated companies (Ltds and PLCs)?",
        ],
        explanation:
          "A **sole trader** is unincorporated and **has no shares** to issue! Share ownership schemes can only be offered by private limited companies (**Ltd**) or public limited companies (**Plc**).",
      },
      {
        id: "motivation-organisation-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "A warehouse packer is paid under a differentiated piece-rate scheme:\n\n| Weekly Output Band | Piece Rate per Box |\n|---|---|\n| First 200 boxes | £1.20 per box |\n| Every box above 200 | £1.60 per box |\n\nIf Samir packs **260 boxes** in a week, what is his gross pay?",
        options: ["£312", "£336", "£392", "£416"],
        answerIndex: 1,
        hints: [
          "Split the 260 boxes into the first 200 boxes and the extra 60 boxes above 200.",
          "Calculate (200 × £1.20) + (60 × £1.60).",
        ],
        explanation:
          "First 200 boxes = {{200 * 1.20 = 240}} (£240). Extra 60 boxes = {{60 * 1.60 = 96}} (£96). Total gross pay = {{240 + 96 = 336}} (**£336**). Multiplying all 260 boxes by £1.60 (£416) or £1.20 (£312) ignores the tiered band.",
      },
      {
        id: "motivation-organisation-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "An electronics sales executive receives a monthly basic salary of **£1,500** plus **3% commission** on monthly sales **above £12,000**. In November she generates **£32,000** in sales. What is her gross pay for November?",
        options: ["£2,100", "£2,460", "£2,160", "£960"],
        answerIndex: 0,
        hints: [
          "Commission applies only to sales *above* £12,000 — subtract £12,000 from £32,000 first.",
          "Calculate 3% of £20,000, then add the £1,500 base salary.",
        ],
        explanation:
          "Commissionable sales = {{32000 - 12000 = 20000}} (£20,000). Commission = {{20000 * 0.03 = 600}} (£600). Total gross pay = {{1500 + 600 = 2100}} (**£2,100**). Taking 3% of all £32,000 (£2,460) forgets the £12,000 threshold.",
      },
      {
        id: "motivation-organisation-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "financial-rewards",
        question:
          "Which of the following is an example of a **fringe benefit (perk)** rather than direct cash pay?",
        options: [
          "Overtime paid at 1.5 times the hourly wage",
          "Piece-rate payment per garment stitched",
          "A 5% sales commission on new client contracts",
          "Private medical insurance and a subsidised staff gym",
        ],
        answerIndex: 3,
        hints: [
          "Fringe benefits are non-cash extras with monetary value provided alongside wages or salary.",
        ],
        explanation:
          "**Private medical insurance and a subsidised gym** (along with company cars and staff discounts) are non-cash **fringe benefits** that aid retention, whereas overtime, piece-rate and commission are direct cash payments.",
      },
      {
        id: "motivation-organisation-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "Why does high **labour motivation** typically improve a manufacturer's **operating profit margin**?",
        options: [
          "Higher labour productivity reduces average labour cost per unit and cuts recruitment spending from lower staff turnover",
          "Higher motivation automatically reduces corporation tax rates charged by the government",
          "Motivated staff eliminate all fixed rent and insurance expenses",
          "Higher motivation guarantees that raw material suppliers lower their wholesale prices",
        ],
        answerIndex: 0,
        hints: [
          "Connect motivation to output per worker (unit cost) and staff retention (HR overhead expenses).",
          "Eliminate statements about external tax rates, fixed rent or supplier commodity prices.",
        ],
        explanation:
          "Motivated employees produce more units per hour (**lower unit labour cost**) and stay longer (**lower recruitment and induction training expenses**), lifting both gross and operating profit margins.",
      },
      {
        id: "motivation-organisation-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "A luxury Swiss watchmaker relies on master craftsmen spending 40 hours hand-assembling each watch with zero defects. Which pay method is **most appropriate** to protect brand quality?",
        options: [
          "Pure piece-rate pay per watch completed",
          "100% sales commission with zero base pay",
          "A competitive annual salary with a quality-audited annual bonus",
          "Zero-hours casual daily cash payments",
        ],
        answerIndex: 2,
        hints: [
          "What would happen to precision craftsmanship if watchmakers were paid purely per watch rushed out?",
          "Master craftsmen need income security (Maslow safety) plus recognition for zero-defect excellence.",
        ],
        explanation:
          "Precision luxury goods require patience and zero defects; **annual salary** removes any incentive to rush, while a **quality-audited bonus** rewards precision. Pure piece-rate would encourage corner-cutting and ruin brand reputation.",
      },
      {
        id: "motivation-organisation-m1-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motivation-theories",
        question:
          "Factory X has 20 workers producing 4,000 units per week. After introducing team bonuses and job rotation, 2 workers retire without being replaced, and the remaining **18 workers** produce **4,320 units** per week. By what percentage has **labour productivity** (output per worker) increased?",
        options: ["8%", "20%", "10%", "16%"],
        answerIndex: 1,
        hints: [
          "Calculate original output per worker (4,000 ÷ 20) and new output per worker (4,320 ÷ 18) first!",
          "Do NOT just find the % rise in total output (8%) — productivity is output *per worker*.",
        ],
        explanation:
          "Original productivity = {{4000 / 20 = 200}} units/worker. New productivity = {{4320 / 18 = 240}} units/worker. Percentage increase = {{((240 - 200) / 200) * 100 = 20%}}. Picking 8% confuses total output growth with labour productivity!",
      },
      {
        id: "motivation-organisation-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "What is a well-known drawback of **profit-sharing** schemes in a large **Paper 2 PLC** employing 25,000 staff?",
        options: [
          "Employees want the company to waste materials to reduce profit",
          "Profit sharing forces the business to pay huge bonuses even in a loss-making year",
          "Profit sharing is illegal for public limited companies",
          "An individual worker sees very little direct link between their own daily effort and total group profit ('free-rider' dilution)",
        ],
        answerIndex: 3,
        hints: [
          "Think about how much 1 shelf-stacker's extra effort changes the annual profit of a 25,000-person supermarket giant.",
          "Also consider whether lazy colleagues still get the same percentage share.",
        ],
        explanation:
          "In a giant PLC, overall profit depends on macro factors, board strategy and 24,999 other staff — so one individual's hard work feels diluted, and underperforming 'free riders' receive the same profit-share percentage.",
      },
      {
        id: "motivation-organisation-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A tech firm already pays top-quartile salaries and offers permanent contracts, yet senior developers feel bored and unchallenged. Using **Maslow's Hierarchy of Needs**, which action will best motivate these developers?",
        options: [
          "Installing extra vending machines in the hallway (Physiological)",
          "Issuing high-visibility vests for office corridors (Safety)",
          "Giving developers 20% innovation time to lead experimental AI products (Self-actualisation)",
          "Rewriting the staff handbook on punctuality (Hygiene policy)",
        ],
        answerIndex: 2,
        hints: [
          "Under Maslow, once lower tiers (physiological and safety) are satisfied, offering more of them no longer motivates.",
          "Which choice targets creative fulfilment at the peak of the pyramid?",
        ],
        explanation:
          "Because salary and job security already satisfy Tiers 1–2, Maslow states management must target higher unsatisfied needs — **self-actualisation** via creative autonomy and challenging innovation projects.",
      },
      {
        id: "motivation-organisation-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "Liam is contracted to work **36 standard hours** per week at **£11.00 per hour**, with overtime paid at **double time (2×)**. In December he works **41 hours** in one week. What is his gross pay for that week?",
        options: ["£451.00", "£478.50", "£506.00", "£902.00"],
        answerIndex: 2,
        hints: [
          "Separate the 41 hours into 36 standard hours and 5 overtime hours.",
          "Double time means £11.00 × 2 = £22.00 per overtime hour.",
        ],
        explanation:
          "Standard pay = {{36 * 11 = 396}} (£396). Overtime = {{41 - 36 = 5}} hours at {{11 * 2 = 22}} (£22/hr) = £110. Total gross pay = {{396 + 110 = 506}} (**£506.00**).",
      },
      {
        id: "motivation-organisation-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motivation-theories",
        question:
          "Which statement **accurately** contrasts Maslow's Hierarchy of Needs with Herzberg's Two-Factor Theory?",
        options: [
          "Maslow treats basic pay as a potential motivator when survival needs are unmet, whereas Herzberg classifies basic pay strictly as a hygiene factor that prevents dissatisfaction",
          "Herzberg argues workers must climb five strict sequential steps, whereas Maslow splits workplace factors into two groups",
          "Both Maslow and Herzberg agree with F.W. Taylor that teamworking and recognition are pointless distractions",
          "Maslow applies only to public limited companies, whereas Herzberg applies only to sole traders",
        ],
        answerIndex: 0,
        hints: [
          "Think about how a low-paid worker struggling to buy food reacts to a wage rise under Maslow Tier 1 vs how Herzberg labels wages.",
          "Eliminate reversals of the five-tier pyramid and two-factor split.",
        ],
        explanation:
          "For **Maslow**, unmet **physiological/safety** needs (paid for by wages) actively motivate until satisfied; for **Herzberg**, base pay is a **hygiene factor** that stops dissatisfaction rather than creating intrinsic job satisfaction.",
      },
      {
        id: "motivation-organisation-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "In F.W. Taylor's **Scientific Management**, why did managers carry out **time-and-motion studies** before setting daily output quotas?",
        options: [
          "To let factory operatives design their own creative work schedules without direct supervision",
          "To measure workplace friendships inside autonomous self-managing production teams",
          "To replace hourly factory wages with public stock-market employee share options",
          "To identify the fastest standardised task method and stop workers deliberately pacing slowly ('soldiering')",
        ],
        answerIndex: 3,
        hints: [
          "Taylor believed that left unsupervised, workers 'soldier' — working at the slowest acceptable pace.",
          "Think about why he observed every physical movement with a stopwatch before splitting jobs into simple steps.",
        ],
        explanation:
          "Taylor used **time-and-motion studies** to break jobs into efficient repetitive steps, set a scientifically measured daily quota and eliminate **'soldiering'** (deliberate slow working). A common trap is mixing up Taylor's stopwatch control with creative autonomy or autonomous teamworking, which belong to Maslow and Herzberg instead.",
      },
      {
        id: "motivation-organisation-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "Senior engineers at a profitable manufacturer were focused on design-excellence awards (**esteem**). After sudden rumours of major factory redundancies circulate, staff stop pitching creative ideas and demand written contract guarantees. Which dynamic of **Maslow's Hierarchy of Needs** does this illustrate?",
        options: [
          "Employees automatically jump to self-actualisation whenever job security disappears",
          "Economic shocks can cause employees to regress back down to lower-level safety and security needs",
          "Once a lower tier has been satisfied once, employees can never feel anxious about it again",
          "Redundancy rumours act as an intrinsic Herzberg motivator that boosts long-term creativity",
        ],
        answerIndex: 1,
        hints: [
          "When jobs are suddenly threatened, which lower tier of Maslow's pyramid becomes urgent again overnight?",
          "Check whether movement up Maslow's pyramid is permanent or reversible during crises.",
        ],
        explanation:
          "Under Maslow's model, **external shocks** such as redundancy rumours threaten permanent contracts and push workers to **regress down the pyramid** to **safety and security needs**. A frequent misconception is assuming that once a lower tier is satisfied it stays locked permanently; insecurity overrides esteem immediately.",
      },
      {
        id: "motivation-organisation-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "Why does paying field sales staff a modest base salary plus **sales commission** (rather than a high fixed salary alone) reduce financial risk for a Paper 1 startup during a quiet sales quarter?",
        options: [
          "Commission converts part of payroll into a variable cost paid only when revenue is earned, lowering fixed costs and break-even output",
          "Commission legally removes the employer's obligation to pay the statutory minimum wage for hours worked",
          "Commission guarantees that customers never experience aggressive selling or misselling during sales visits",
          "Commission allows unincorporated startups to issue public stock-exchange shares to motivate staff",
        ],
        answerIndex: 0,
        hints: [
          "Compare what happens to the monthly wage bill during a quiet month under fixed salaries versus percentage commission.",
          "Connect lower fixed costs directly to break-even output and cash flow.",
        ],
        explanation:
          "Shifting part of pay to **commission** turns labour expense into a **variable cost** linked directly to sales revenue, lowering **fixed costs** and **break-even output** when trading is slow. Students often fall into the trap of assuming commission eliminates misselling — in reality, aggressive misselling is commission's main drawback.",
      },
      {
        id: "motivation-organisation-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-rewards",
        question:
          "A listed technology PLC grants discounted **employee share options** vesting after three years to retain senior software engineers. Which combination accurately states a **benefit** and a **drawback** of this scheme?",
        options: [
          "Benefit: guarantees zero fluctuation in the PLC's stock price; Drawback: bans offering private healthcare perks",
          "Benefit: cuts hourly wages instantly for warehouse staff; Drawback: converts the PLC into an unincorporated partnership",
          "Benefit: pays immediate weekly cash rewards per unit produced; Drawback: raises fixed factory rent every quarter",
          "Benefit: boosts multi-year retention without immediate cash outflow; Drawback: dilutes existing shareholders' ownership",
        ],
        answerIndex: 3,
        hints: [
          "Does issuing share options drain the PLC's bank account immediately, or preserve cash flow?",
          "Think about what happens to existing shareholders' percentage stake when new employee shares are issued.",
        ],
        explanation:
          "**Employee share options** align senior staff with long-term share-price growth and preserve immediate cash flow, but issuing new shares causes mild **dilution** of existing shareholders' ownership. A common trap is confusing share options with weekly cash bonuses or assuming shares guarantee a fixed stock price.",
      },
      {
        id: "motivation-organisation-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "A retail bank introduces **Performance-Related Pay (PRP)** bonuses linked to line managers' annual appraisal scores. Which drawback most commonly undermines morale under PRP?",
        options: [
          "PRP pays every worker an identical lump sum even if individual appraisal targets are missed",
          "Appraisal judgements can feel subjective or biased, creating resentment and encouraging short-termism",
          "PRP can legally be offered only by sole traders with fewer than ten part-time employees",
          "PRP eliminates the need for managers to set clear SMART objectives or review performance",
        ],
        answerIndex: 1,
        hints: [
          "Think about how employees react when one manager scores harshly while another scores generously on annual appraisals.",
          "Also consider whether chasing this year's bonus target can distract from long-term customer care.",
        ],
        explanation:
          "While **PRP** focuses employees on agreed KPIs, **subjective appraisals** frequently trigger perceived unfairness, resentment and **short-termism** (chasing quick metrics over long-term service). Do not confuse PRP with flat profit sharing, which pays a shared percentage regardless of individual appraisal scores.",
      },
    ],
  },
  {
    id: "motivation-organisation-m2",
    title: "Paper 2 — Non-Financial Motivation & Organisational Hierarchies",
    questions: [
      {
        id: "motivation-organisation-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "non-financial-motivation",
        question:
          "Supermarket staff spend two hours on checkouts, two hours restocking bakery shelves, and two hours on click-and-collect packing. Which non-financial motivation method is this?",
        options: [
          "Job enrichment",
          "Job rotation",
          "Profit sharing",
          "Delayering",
        ],
        answerIndex: 1,
        hints: [
          "Workers are switching periodically between tasks of a similar skill level to reduce boredom.",
        ],
        explanation:
          "**Job rotation** switches employees systematically across same-level tasks, reducing monotony and creating multi-skilled cover when colleagues are off sick.",
      },
      {
        id: "motivation-organisation-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "Which change at an architectural practice is a genuine example of **job enrichment** (rather than job enlargement)?",
        options: [
          "Asking junior technicians to photocopy blueprints for three teams instead of one",
          "Requiring receptionists to water office plants and sort post alongside answering phones",
          "Training architectural assistants to run client sustainability briefings and sign off minor design revisions independently",
          "Rotating cleaners between the ground floor and second floor each Tuesday",
        ],
        answerIndex: 2,
        hints: [
          "Job enlargement adds *more* tasks at the same low level; job enrichment adds *vertical* skill, autonomy and authority.",
          "Which scenario hands over higher-level client responsibility and decision sign-off?",
        ],
        explanation:
          "Leading client briefings and signing off design revisions adds **vertical complexity, skill and authority** (**job enrichment** — a Herzberg motivator). Photocopying more plans or watering plants is horizontal **job enlargement**.",
      },
      {
        id: "motivation-organisation-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "organisational-charts",
        question: "What is meant by a manager's **span of control**?",
        options: [
          "The total number of years the manager has worked at the company",
          "The number of layers from the CEO to the shop floor",
          "The number of subordinates who report directly to that manager",
          "The geographical radius of branches visited by the manager",
        ],
        answerIndex: 2,
        hints: [
          "Focus on the direct vertical reporting lines immediately beneath one manager on an org chart.",
        ],
        explanation:
          "**Span of control** is strictly the number of **direct subordinates** immediately accountable to a single manager — never all staff further down the pyramid.",
      },
      {
        id: "motivation-organisation-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Study the headcount summary of Apex Logistics Ltd's organisational chart:\n\n| Layer | Role | Reporting Rule |\n|---|---|---|\n| 1 | 1 Managing Director | Directly manages all 4 Regional Managers |\n| 2 | 4 Regional Managers | Each directly manages 5 Depot Supervisors |\n| 3 | 20 Depot Supervisors | Each directly supervises 9 Drivers |\n| 4 | 180 Drivers | Frontline staff |\n\nWhat is **one Regional Manager's** span of control?",
        options: ["4", "5", "45", "50"],
        answerIndex: 1,
        hints: [
          "Read the row for Regional Managers carefully: who reports *directly* to ONE Regional Manager?",
          "Do NOT include the 45 drivers two tiers below!",
        ],
        explanation:
          "Each Regional Manager directly manages **5** Depot Supervisors, so their span of control is **5**. Counting 45 or 50 mistakenly includes indirect subordinates (Drivers).",
      },
      {
        id: "motivation-organisation-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Which statement about **delegation** earns full marks in an Edexcel 4BS1 exam?",
        options: [
          "The manager passes both authority and final legal accountability down to the subordinate",
          "Subordinates vote to remove a layer of middle management",
          "Head office takes back all local decision-making from branch managers",
          "The manager passes authority to carry out a task down to a subordinate, while ultimate responsibility remains with the manager",
        ],
        answerIndex: 3,
        hints: [
          "Remember the Golden Rule: what goes DOWN vs what stays UP with the manager?",
          "If a delegated task goes wrong, can the manager blame the junior worker to escape board accountability?",
        ],
        explanation:
          "Delegation transfers **authority** to execute tasks downward (empowering staff and freeing senior time), but **ultimate responsibility/accountability** always remains with the delegating manager.",
      },
      {
        id: "motivation-organisation-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Compared with a **flat** organisational structure, a **tall** organisational structure typically features:",
        options: [
          "A wider span of control and faster upward communication",
          "A narrower span of control, more management layers and more promotion opportunities",
          "Lower management salary overheads and shorter chains of command",
          "Zero middle managers and total frontline autonomy",
        ],
        answerIndex: 1,
        hints: [
          "Picture a tall, skinny pyramid: many levels from top to bottom, few direct reports per manager.",
          "Think about both supervision tightness and rungs on the career ladder.",
        ],
        explanation:
          "A **tall hierarchy** has **many layers**, a **long chain of command**, a **narrow span of control** (enabling close supervision) and **plenty of step-up promotion rungs** — at the cost of higher salary overheads and slower communication.",
      },
      {
        id: "motivation-organisation-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "MetroBank PLC **delayers** 25 regional middle-manager roles, each paid an annual salary of **£50,000**. Each redundant manager receives a one-off redundancy payment of **£20,000**. What is MetroBank's **net cost saving in Year 1**?",
        options: ["£1,250,000", "£750,000", "£500,000", "£1,750,000"],
        answerIndex: 1,
        hints: [
          "Calculate total annual salaries saved (25 × £50,000) first.",
          "Subtract the one-off Year 1 redundancy cost (25 × £20,000).",
        ],
        explanation:
          "Salaries removed = {{25 * 50000 = 1250000}} (£1,250,000). One-off redundancy cost = {{25 * 20000 = 500000}} (£500,000). Net Year 1 saving = {{1250000 - 500000 = 750000}} (**£750,000**).",
      },
      {
        id: "motivation-organisation-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "Why does organising factory operatives into **autonomous workgroups (cell production)** help satisfy Maslow's **social** and **esteem** needs?",
        options: [
          "Operatives work in silent individual isolation with zero shared production or quality targets",
          "Teammates collaborate in a cohesive unit (belonging) and take shared pride in defect-free modules (recognition)",
          "Cell production legally guarantees every factory operative receives voting PLC shares immediately",
          "Autonomous manufacturing teams remove the employer's legal duty to follow health and safety rules",
        ],
        answerIndex: 1,
        hints: [
          "Link team collaboration to Maslow Tier 3 (social) and peer/quality ownership to Tier 4 (esteem).",
          "Eliminate absurd claims about silent isolation or abolishing safety rules.",
        ],
        explanation:
          "Small self-managing teams foster **camaraderie and mutual support** (Social Tier 3) while giving members collective **responsibility and pride** in complete modules (Esteem Tier 4).",
      },
      {
        id: "motivation-organisation-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Why can an excessively **long chain of command** harm competitiveness in a fast-moving fashion retailer?",
        options: [
          "Store managers have nobody above them to ask for advice",
          "Long chains of command make it impossible to hire specialist finance staff",
          "Narrow spans of control force every manager to supervise 40 staff",
          "Frontline feedback on trending styles takes weeks to filter up through middle layers and gets distorted along the way",
        ],
        answerIndex: 3,
        hints: [
          "Think about how fast TikTok/seasonal fashion trends move and what happens when 7 management tiers sit between shop assistants and buyers.",
          "Recall communication distortion ('Chinese whispers') and slow approval delays.",
        ],
        explanation:
          "Each extra layer delays decisions and filters/distorts customer intelligence, so fast-fashion rivals with **flatter chains of command** restock trending garments weeks earlier.",
      },
      {
        id: "motivation-organisation-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "organisational-charts",
        question:
          "In which workplace is a **wide span of control** (e.g. 12 subordinates per manager) **most likely to succeed** without hurting quality?",
        options: [
          "Trainee scaffolders working at height on complex construction sites",
          "Experienced, self-reliant software engineers following clear agile sprint targets",
          "Newly hired kitchen porters handling industrial fryers on their first shift",
          "Junior surgeons performing their first emergency operations",
        ],
        answerIndex: 1,
        hints: [
          "Wide spans mean each subordinate gets *less* minute-by-minute supervision.",
          "Which group already has high expertise, low safety hazard, and clear self-directed workflows?",
        ],
        explanation:
          "**Wide spans of control** work well when subordinates are **highly skilled, experienced and self-disciplined** with clear targets. High-risk or novice roles (scaffolders, new fry cooks, trainee surgeons) require **narrow spans** and close supervision.",
      },
      {
        id: "motivation-organisation-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "A luxury hotel chain empowers receptionists to authorise up to **£100** in complimentary upgrades or meal vouchers to resolve guest complaints immediately without calling a duty manager. What is the **primary risk** of this empowerment policy?",
        options: [
          "Guests will be annoyed that their problem was solved too quickly",
          "Without clear training and monitoring, inconsistent or overly generous giveaways could inflate costs",
          "Duty managers will have more paperwork to sign for every £10 voucher",
          "Empowerment turns receptionists into autocratic leaders",
        ],
        answerIndex: 1,
        hints: [
          "What happens to profit margins if an untrained receptionist hands out £100 upgrades for tiny complaints?",
          "Empowerment trades tight cost control for speed and staff motivation.",
        ],
        explanation:
          "**Empowerment** speeds service recovery and motivates staff, but if employees lack commercial training or boundaries, **inconsistent decisions and excessive giveaways** can erode profit margins.",
      },
      {
        id: "motivation-organisation-m2-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "organisational-charts",
        question:
          "In a functional organisational structure, which department is responsible for preparing **cash-flow forecasts**, paying suppliers and monitoring **budgets**?",
        options: [
          "Human Resources (HR)",
          "Operations",
          "Finance",
          "Marketing",
        ],
        answerIndex: 2,
        hints: [
          "Match cash-flow, accounts, payables and budgets to the money function.",
        ],
        explanation:
          "The **Finance** department manages cash flow, budgets, financial accounts and supplier/customer payments; HR handles recruitment/training, Marketing handles the 4Ps, and Operations manages production/quality.",
      },
      {
        id: "motivation-organisation-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "What is a major **human-resource disadvantage** when a company moves from a **tall** to a **flat** structure through delayering?",
        options: [
          "Communication between the CEO and frontline workers becomes much slower",
          "Total annual middle-management salary expenses permanently rise",
          "Frontline staff lose all opportunities for delegation",
          "Survivors face heavier workloads and fewer middle-management promotion rungs, risking stress and demotivation",
        ],
        answerIndex: 3,
        hints: [
          "Think about how remaining staff feel right after colleagues are made redundant and middle rungs disappear.",
          "Remember Maslow's safety need (job insecurity) and career advancement.",
        ],
        explanation:
          "Delayering removes middle rungs on the promotion ladder, widens remaining managers' spans of control (**risk of overload/stress**), and damages **job-security morale** after redundancies.",
      },
      {
        id: "motivation-organisation-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "non-financial-motivation",
        question:
          "CallCare Ltd has 50 agents working 200 days a year each (total possible working days = **10,000 days**). Before introducing job enrichment and flexible team pods, 600 days were lost to absence. Afterwards, absence falls to **350 days**. By how many **percentage points** did CallCare's absenteeism rate fall?",
        options: ["2.5 percentage points", "25 percentage points", "41.7 percentage points", "3.5 percentage points"],
        answerIndex: 0,
        hints: [
          "Calculate the old absenteeism rate: (600 ÷ 10,000) × 100 = 6.0%.",
          "Calculate the new absenteeism rate: (350 ÷ 10,000) × 100 = 3.5%, then subtract to find the percentage-point drop!",
        ],
        explanation:
          "Old rate = {{(600 / 10000) * 100 = 6.0%}}. New rate = {{(350 / 10000) * 100 = 3.5%}}. Drop = {{6.0 - 3.5 = 2.5}} **percentage points** (whereas 41.7% is the relative % reduction, not percentage points).",
      },
      {
        id: "motivation-organisation-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Why might a busy hospital director **delegate** rota scheduling to ward sisters?",
        options: [
          "So the hospital director becomes legally immune from responsibility if wards are dangerously understaffed",
          "To free the director's time for hospital strategy while empowering ward sisters who know nurses' availability best",
          "To lengthen the hospital's chain of command and deliberately slow down routine shift swaps",
          "Because delegating rota duties removes the need for upward or downward communication between tiers",
        ],
        answerIndex: 1,
        hints: [
          "Consider both the benefit to the senior leader (time for strategic tasks) and the benefit of local knowledge.",
          "Eliminate the trap claiming legal accountability disappears!",
        ],
        explanation:
          "Effective delegation frees senior executives to focus on **strategic planning**, develops subordinates' skills (**Herzberg responsibility**), and improves decisions using **frontline knowledge** — while ultimate accountability stays at the top.",
      },
      {
        id: "motivation-organisation-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "A hotel chain adds mini-bar restocking and lightbulb checks to housekeepers' existing bed-making shifts without increasing pay or shift duration. Why does this **job enlargement** often backfire?",
        options: [
          "Adding extra horizontal tasks at the same low skill level feels like unpaid extra workload rather than genuine growth",
          "Adding vertical executive authority turns hotel housekeepers into senior regional directors overnight",
          "Switching housekeepers between hotels cancels their permanent employment contracts and pension rights",
          "Horizontal task expansion automatically requires the hotel to issue public stock-exchange share options",
        ],
        answerIndex: 0,
        hints: [
          "Recall the difference between horizontal job enlargement (same skill level) and vertical job enrichment (deeper authority).",
          "How do workers feel when extra routine chores are piled on with zero extra time or pay?",
        ],
        explanation:
          "**Job enlargement** widens a role horizontally at the same complexity level; without fair time allowances or pay recognition, staff quickly resent it as **unpaid extra workload**. A classic exam mistake is confusing horizontal enlargement with vertical **job enrichment**, which builds deeper decision-making authority.",
      },
      {
        id: "motivation-organisation-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "After reorganising assembly staff into small **autonomous workgroups (cell production)** responsible for complete engine modules, an automaker sees unauthorised absences drop sharply. Why does cell production typically lower **absenteeism**?",
        options: [
          "Autonomous teams abolish statutory sick pay and fine workers double wages for medical appointments",
          "Cell production replaces all human technicians with automated machinery so fewer staff work shifts",
          "Strong team loyalty makes workers reluctant to take casual days off and let close teammates down",
          "Teammates are forbidden from speaking during shifts, removing workplace disputes and friction",
        ],
        answerIndex: 2,
        hints: [
          "Link small self-managing teams to Maslow's social (love and belonging) tier.",
          "Think about peer accountability inside a tight-knit 6-person cell versus an anonymous 200-person line.",
        ],
        explanation:
          "Small **autonomous workgroups** satisfy **Maslow's social belonging need** and foster mutual peer accountability (**Kaizen**), making workers far less willing to take casual absences that burden teammates. Students sometimes mistakenly think cell production works through harsh pay fines or isolating staff, when it relies on team cohesion.",
      },
      {
        id: "motivation-organisation-m2-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "organisational-charts",
        question:
          "A consultancy operates a symmetric 4-layer hierarchy: **1 Chief Executive**, **3 Practice Directors** reporting to the CEO, **3 Project Leads** reporting to each Practice Director, and **3 Analysts** reporting to each Project Lead. What is the **total number of employees** in the entire consultancy?",
        options: [
          "40 employees",
          "27 employees",
          "39 employees",
          "10 employees",
        ],
        answerIndex: 0,
        hints: [
          "Calculate the headcount in every single layer: Layer 1 = 1, Layer 2 = 3, Layer 3 = 3 × 3, Layer 4 = 9 × 3.",
          "Add all four layers together: 1 + 3 + 9 + 27.",
        ],
        explanation:
          "Using the symmetric hierarchy sum {{1 + 3 + 3^2 + 3^3 = 1 + 3 + 9 + 27 = 40}} (**40 employees**). Common exam traps include counting only the bottom layer of Analysts (27), forgetting to include the Chief Executive (39), or simply adding 1 + 3 + 3 + 3 (10).",
      },
      {
        id: "motivation-organisation-m2-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "organisational-charts",
        question:
          "In a functional organisational structure, which department is primarily responsible for **recruitment, induction training, staff appraisals and employee welfare**?",
        options: [
          "Operations Management",
          "Finance and Accounts",
          "Marketing and Sales",
          "Human Resources (HR)",
        ],
        answerIndex: 3,
        hints: [
          "Match hiring, training and employee wellbeing to the people-management functional department.",
        ],
        explanation:
          "**Human Resources (HR)** manages recruitment, selection, induction training, appraisals and staff welfare. Students occasionally confuse HR with **Operations** (which manages production and quality) or **Finance** (which handles cash flow and budgets).",
      },
      {
        id: "motivation-organisation-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "An accountancy practice funds professional exam qualifications and maps clear internal promotion pathways from trainee clerk to audit manager. Which combination of **motivation theory** and **commercial benefit** does this achieve?",
        options: [
          "Satisfies Herzberg's advancement motivator and Maslow's esteem tier while slashing costly external recruitment fees",
          "Applies F.W. Taylor's piece-rate principle while removing the legal requirement to pay monthly salaries",
          "Creates a completely flat structure with zero managerial tiers while abolishing all performance reviews",
          "Replaces downward management communication with laissez-faire rules so trainees audit clients unsupervised",
        ],
        answerIndex: 0,
        hints: [
          "Connect funded qualifications and promotion tracks to Maslow Tier 4 (esteem) and Herzberg's 'advancement' motivator.",
          "Think about how filling senior manager posts internally affects external recruitment expenses.",
        ],
        explanation:
          "Visible **career progression** and funded qualifications directly satisfy **Maslow's esteem tier** and **Herzberg's advancement motivator**, boosting retention and filling senior vacancies internally to cut external recruitment costs. Do not confuse structured career growth with Taylor's piece-rate pay or unsupervised laissez-faire freedom.",
      },
    ],
  },
  {
    id: "motivation-organisation-m3",
    title: "Paper 3 — Centralisation, Leadership & Mixed Exam Synthesis",
    questions: [
      {
        id: "motivation-organisation-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "centralisation-leadership",
        question:
          "In a **centralised** retail chain with 80 stores, where are major decisions on pricing, store layout and supplier contracts made?",
        options: [
          "Individually by each local store's Saturday part-time staff",
          "By senior executives at Head Office",
          "Separately by each store manager according to local whim",
          "By external trade unions",
        ],
        answerIndex: 1,
        hints: [
          "Centralised = power concentrated at the centre (Head Office).",
        ],
        explanation:
          "**Centralisation** concentrates strategic and key operational authority at **Head Office**, ensuring uniform brand standards and bulk-buying power across all 80 branches.",
      },
      {
        id: "motivation-organisation-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "Which of the following is the **strongest commercial advantage** of **centralised** purchasing for a 150-hotel multinational group (Paper 2)?",
        options: [
          "Every hotel chef can invent completely different brand logos",
          "Local hotel managers feel maximum autonomy over capital budgets",
          "Menus automatically adapt overnight to every village festival without head-office approval",
          "Head office negotiates large bulk-buying discounts (purchasing economies of scale) on linen, toiletries and booking software",
        ],
        answerIndex: 3,
        hints: [
          "What happens to unit supplier prices when Head Office orders 150,000 towels on one contract instead of 150 tiny orders?",
          "Connect centralisation to *economies of scale*.",
        ],
        explanation:
          "Centralising procurement aggregates demand across all 150 hotels, securing **purchasing economies of scale** (lower unit costs) and consistent guest quality.",
      },
      {
        id: "motivation-organisation-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "A global supermarket expands into Indonesia and Malaysia. Why would **decentralising** fresh-food buying and local promotions to country managers be beneficial?",
        options: [
          "Country managers understand local halal requirements, tropical produce and regional festivals far better than London directors",
          "Decentralisation guarantees zero duplication of marketing roles across countries",
          "Decentralisation ensures identical winter soup displays in Jakarta and London",
          "Decentralisation eliminates the need for financial budgets",
        ],
        answerIndex: 0,
        hints: [
          "Think about cultural, religious and climate differences across countries.",
          "Who reacts faster to a local competitor's weekend promotion in Jakarta?",
        ],
        explanation:
          "**Decentralisation** places decisions close to local consumers, allowing rapid adaptation to cultural/dietary norms, climate and local rivals while empowering regional leaders.",
      },
      {
        id: "motivation-organisation-m3-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "centralisation-leadership",
        question:
          "Which leadership style involves a leader making decisions **alone**, issuing strict **one-way downward** instructions and closely supervising staff?",
        options: [
          "Democratic",
          "Laissez-faire",
          "Autocratic",
          "Consultative",
        ],
        answerIndex: 2,
        hints: [
          "Think of 'auto' = self-rule: one person holds total authority and expects immediate compliance.",
        ],
        explanation:
          "**Autocratic** leaders retain decision-making power at the top, communicate one-way downwards and expect strict adherence to instructions.",
      },
      {
        id: "motivation-organisation-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "A food-processing factory discovers potential bacterial contamination in Batch #402 at 08:00 AM. Which leadership style should the Operations Director use immediately, and why?",
        options: [
          "Laissez-faire — let shift workers decide individually over the next week whether to recall jars",
          "Democratic — run a two-day staff survey before pausing the bottling line",
          "Autocratic — issue instant, non-negotiable orders halting production and isolating Batch #402 to protect public safety",
          "Decentralised — let each delivery driver decide whether to mention the recall to shops",
        ],
        answerIndex: 2,
        hints: [
          "Public health and legal survival require split-second action with zero ambiguity.",
          "When is autocratic leadership superior to democratic consultation?",
        ],
        explanation:
          "In a **product-safety crisis**, speed and 100% compliance matter most — **autocratic** command halts dispatch immediately without dangerous consultation delays.",
      },
      {
        id: "motivation-organisation-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "An award-winning animation studio employs 22 veteran concept artists and PhD graphics programmers. Why is a **laissez-faire** leadership style effective here?",
        options: [
          "Creative experts thrive on artistic freedom and intrinsic self-actualisation without micromanagement stifling originality",
          "Veteran artists are unskilled and require hourly stopwatch checks",
          "Laissez-faire leadership guarantees strict identical routines across every artist",
          "Laissez-faire removes the need to set any film release date or budget",
        ],
        answerIndex: 0,
        hints: [
          "Consider the skill, self-motivation and creative nature of senior artists.",
          "How would F.W. Taylor micromanagement affect an animation studio?",
        ],
        explanation:
          "**Laissez-faire** works when employees are **highly skilled, self-motivated experts** performing creative or R&D work — broad goals guide the project while autonomy unlocks **Maslow self-actualisation**.",
      },
      {
        id: "motivation-organisation-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "A dental practice owner holds weekly huddles inviting dentists, hygienists and receptionists to propose appointment-booking improvements before choosing the new software. Which leadership style is she using?",
        options: [
          "Autocratic",
          "Laissez-faire",
          "Scientific management",
          "Democratic",
        ],
        answerIndex: 3,
        hints: [
          "She actively consults staff via two-way communication before taking the final decision.",
          "Contrast one-way orders (autocratic) and hands-off freedom (laissez-faire) with consultative decision-making.",
        ],
        explanation:
          "**Democratic** (consultative) leadership gathers frontline views via **two-way communication** before deciding, improving software fit and winning staff buy-in during change.",
      },
      {
        id: "motivation-organisation-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motivation-theories",
        question:
          "Look at the two-year HR data for BrightSpark Electricals Ltd:\n\n| Metric | Year 1 | Year 2 (after pay freeze & autocratic targets) |\n|---|---|---|\n| Average staff headcount | 40 | 40 |\n| Staff resignations | 4 | 14 |\n| Total installations completed | 2,400 | 2,080 |\n\nWhich pair of figures correctly states **Year 2 labour turnover (%)** and **Year 2 labour productivity**?",
        options: [
          "Turnover = 35%; Productivity = 52 installations per worker",
          "Turnover = 10%; Productivity = 60 installations per worker",
          "Turnover = 14%; Productivity = 52 installations per worker",
          "Turnover = 35%; Productivity = 60 installations per worker",
        ],
        answerIndex: 0,
        hints: [
          "Year 2 Labour Turnover = (14 ÷ 40) × 100.",
          "Year 2 Labour Productivity = 2,080 ÷ 40 installations per worker.",
        ],
        explanation:
          "Year 2 turnover = {{(14 / 40) * 100 = 35%}} (up sharply from 10% in Year 1). Year 2 productivity = {{2080 / 40 = 52}} installations per worker (down from 60 in Year 1) as experienced electricians quit.",
      },
      {
        id: "motivation-organisation-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "A small startup café (Paper 1, 6 staff) has tight cash flow during its first winter, so it cannot afford a 10% wage rise. Which low-cost **Herzberg motivator** is best suited to boost barista commitment?",
        options: [
          "Floating shares on the London Stock Exchange to launch a public employee share-option scheme",
          "Giving baristas responsibility to design seasonal drinks and publicly praising customer favourites",
          "Cutting winter heating and break facilities in the staff room to save utility overheads",
          "Switching every barista onto pure piece-rate wages paid strictly per espresso shot poured",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate stock-exchange flotation (impossible for a tiny café) and piece-rate rushing.",
          "Which zero-cash change provides *creative responsibility* and *recognition*?",
        ],
        explanation:
          "Designing seasonal specials (**job enrichment / responsibility**) paired with public recognition directly activates **Herzberg's motivators** and **Maslow's esteem tier** without draining scarce winter cash.",
      },
      {
        id: "motivation-organisation-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "If a company keeps the **same 120 frontline workers** but **delayers** two tiers of middle supervision, what MUST happen to the **span of control** of the remaining managers?",
        options: [
          "It becomes narrower",
          "It drops to zero",
          "It stays identical while layers increase",
          "It becomes wider",
        ],
        answerIndex: 3,
        hints: [
          "120 workers still need managing, and there are now *fewer* managers above them!",
          "Divide 120 workers among fewer managers — does each manager oversee more or fewer direct reports?",
        ],
        explanation:
          "With fewer managers supervising the same workforce, each remaining manager has **more direct subordinates** — so the **span of control widens**.",
      },
      {
        id: "motivation-organisation-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "centralisation-leadership",
        question:
          "Why do many fast-growing tech startups hit a 'coordination crisis' if the founder keeps using a **laissez-faire** style once headcount grows from 8 co-founders to 180 mixed-experience staff?",
        options: [
          "New junior hires lack the founders' shared vision, causing duplicated work, missed deadlines and confusion without structure",
          "Laissez-faire management forces the founder to personally sign off every routine stationery and software order",
          "Statutory employment legislation prohibits laissez-faire leadership once a company exceeds 50 full-time staff",
          "Laissez-faire delegation automatically converts the startup into a tall, centralised autocratic hierarchy",
        ],
        answerIndex: 0,
        hints: [
          "Compare 8 veteran co-founders in one room with 180 staff including new graduates across multiple teams.",
          "What is the classic drawback of hands-off leadership when experience levels vary?",
        ],
        explanation:
          "Laissez-faire relies on high expertise and self-direction; as inexperienced hires join at scale, lack of clear direction, KPIs and feedback causes **role confusion, drift and missed deadlines**.",
      },
      {
        id: "motivation-organisation-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "An B2B software firm pays account managers:\n- Basic annual salary: **£28,000**\n- Performance-Related Pay (PRP) bonus: **12% of basic salary** if client retention exceeds 95%\n- Commission: **2% on new licence sales**\n\nIn a year where Maya achieves **97% client retention** and sells **£150,000** of new licences, what is her total annual remuneration?",
        options: ["£31,360", "£31,000", "£34,360", "£46,000"],
        answerIndex: 2,
        hints: [
          "Since 97% > 95%, Maya earns the 12% PRP bonus on £28,000: 0.12 × £28,000 = £3,360.",
          "Add 2% commission on £150,000 (0.02 × £150,000 = £3,000) plus the £28,000 base salary.",
        ],
        explanation:
          "Base = £28,000; PRP bonus = {{28000 * 0.12 = 3360}} (£3,360); Commission = {{150000 * 0.02 = 3000}} (£3,000). Total = {{28000 + 3360 + 3000 = 34360}} (**£34,360**).",
      },
      {
        id: "motivation-organisation-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "Why can **job rotation** temporarily **reduce** hourly output on a precision electronics line even though workers enjoy the variety?",
        options: [
          "Job rotation makes workers completely unable to cover absent colleagues",
          "Job rotation forces the company to double every manager's salary",
          "Rotating tasks violates health and safety law",
          "Workers lose specialist muscle-memory speed each time they switch stations and spend minutes resetting tools",
        ],
        answerIndex: 3,
        hints: [
          "Recall F.W. Taylor and Adam Smith on division of labour: why is doing ONE task repeatedly faster per hour than switching?",
          "Think about changeover time and specialist dexterity when moving between workstations.",
        ],
        explanation:
          "Switching stations sacrifices some **division-of-labour specialisation** and incurs changeover time — a classic evaluation counterbalance to rotation's flexibility and boredom-reduction benefits.",
      },
      {
        id: "motivation-organisation-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "Which pairing of **organisational structure, locus of power, leadership style and theorist** forms the most internally consistent management model?",
        options: [
          "Tall hierarchy · Centralised control · Autocratic leadership · F.W. Taylor",
          "Tall hierarchy · Decentralised autonomy · Laissez-faire leadership · F.W. Taylor",
          "Flat hierarchy · Centralised micromanagement · Autocratic leadership · Herzberg enrichment",
          "Flat hierarchy · Narrow span of control · Long chain of command · Maslow Tier 1",
        ],
        answerIndex: 0,
        hints: [
          "Check every element inside each quartet for internal consistency!",
          "Taylorism pairs tight supervision (narrow span = tall), top-down rules (centralised + autocratic) and piece-rate control.",
        ],
        explanation:
          "**Tall + Centralised + Autocratic + Taylor** all emphasise tight top-down control, narrow spans of supervision and standardised task execution; the other combinations contradict themselves (e.g. flat hierarchies cannot have narrow spans and long chains).",
      },
      {
        id: "motivation-organisation-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "centralisation-leadership",
        question:
          "In an Edexcel 4BS1 **9-mark 'Justify'** question asking whether a 300-employee hotel group should adopt **centralised** or **decentralised** decision-making, what must a Grade 9 answer include to reach Level 3?",
        options: [
          "Detailed textbook definitions of every motivation theorist written without mentioning the hotel group",
          "Equal undecided weight given to both options, concluding that 'either option could work nicely'",
          "Contextualised chains for the hotel group, a counter-argument/drawback, and a decisive 'it depends on' verdict",
          "Short bullet-point one-word lists summarising advantages with zero logical connectives or context",
        ],
        answerIndex: 2,
        hints: [
          "Recall the **AJIM** framework for Edexcel 4BS1 9-mark Justify questions (AO2 application + AO3 analysis + AO4 evaluation).",
          "Sitting on the fence or omitting hotel context caps marks severely.",
        ],
        explanation:
          "Full-mark 9-mark **Justify** answers apply **AO2 hotel context** throughout logical **AO3 chains**, weigh a genuine **counterbalance**, and reach a clear **AO4 judgement** showing what success *depends on* (e.g. boutique individuality vs budget brand consistency).",
      },
      {
        id: "motivation-organisation-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "A national pharmacy chain gives every regional division full autonomy to hire its own local marketing team, pick store signage and negotiate separate supplier contracts. What is a major **financial and brand drawback** of this **decentralised** structure?",
        options: [
          "Branch managers lose motivation because Head Office dictates every routine weekly shift rota",
          "Duplicated regional admin roles raise overheads while inconsistent store standards and lost bulk discounts squeeze margins",
          "Regional pharmacy directors are forbidden from stocking local seasonal remedies without London sign-off",
          "Head Office executives must approve every minor stationery invoice, causing severe central bottlenecks",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens when 10 regions each hire separate marketing staff and negotiate tiny individual supplier deals.",
          "Contrast this with the purchasing economies of scale and brand consistency of a centralised chain.",
        ],
        explanation:
          "**Decentralisation** risks **duplication of administrative roles** across regions, **inconsistent customer experience**, and lost **purchasing economies of scale** when branches buy separately. A frequent exam mistake is attributing Head Office bottlenecks or stifled branch autonomy to decentralisation, when those are drawbacks of centralisation.",
      },
      {
        id: "motivation-organisation-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "Why might a **democratic** leadership style prove **unsuitable** when a high-street retailer suddenly discovers a cash-flow emergency and has 48 hours to slash supplier orders?",
        options: [
          "Democratic leaders forbid two-way communication, preventing managers from sharing cash-flow data",
          "Democratic leadership legally prevents directors from adjusting supplier budgets during a recession",
          "Employees automatically reject emergency decisions whenever they have been consulted beforehand",
          "Consulting staff across stores through two-way meetings takes too long when urgent survival action is needed immediately",
        ],
        answerIndex: 3,
        hints: [
          "Compare the decision-making speed of two-way staff consultation against a 48-hour financial emergency.",
          "Recall when Edexcel 4BS1 evaluates autocratic leadership as superior to democratic leadership.",
        ],
        explanation:
          "While **democratic** leadership builds buy-in and better ideas in steady times, **two-way consultation takes time**, making it too slow during an urgent **cash-flow crisis** where rapid **autocratic** command is required. Do not assume democratic leaders forbid two-way communication — two-way dialogue is their defining feature.",
      },
      {
        id: "motivation-organisation-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "centralisation-leadership",
        question:
          "A 25-depot parcel courier lets each depot buy packaging cartons locally (**decentralised**) for **£800 per depot per month**. Switching to a **centralised** Head Office bulk contract secures a **20% supplier discount**, though central warehouse transport adds **£1,400 per month** in total. What is the courier's **net monthly saving**?",
        options: ["£4,000", "£2,600", "£5,400", "£1,600"],
        answerIndex: 1,
        hints: [
          "Calculate total current monthly spend first: 25 depots × £800 = £20,000.",
          "Find the gross 20% bulk discount on £20,000, then subtract the £1,400 monthly central transport cost.",
        ],
        explanation:
          "Current monthly spend = {{25 * 800 = 20000}} (£20,000). Gross 20% bulk discount = {{20000 * 0.20 = 4000}} (£4,000). Subtracting £1,400 transport gives a net monthly saving of {{4000 - 1400 = 2600}} (**£2,600**). Common traps include stopping at the gross discount (£4,000) or adding the £1,400 transport cost (£5,400) instead of subtracting it.",
      },
      {
        id: "motivation-organisation-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "In an Edexcel IGCSE Business (4BS1) exam, a student answers a **3-mark 'Explain one advantage of a flat organisational structure'** question. Which approach earns full 3/3 marks most efficiently?",
        options: [
          "Listing three separate one-word advantages in bullet points without linking cause and effect",
          "Writing a two-sided essay with a counter-argument and a final AJIM recommendation paragraph",
          "Stating one valid advantage (AO1) developed through two linked steps of logical consequence (AO3), without needing case context",
          "Copying three numerical headcount statistics from the extract without explaining any business consequence",
        ],
        answerIndex: 2,
        hints: [
          "Recall Edexcel 4BS1 command-word weightings: 3-mark 'Explain' tests AO1 (1 mark) + AO3 (2 marks) only.",
          "Does a 3-mark 'Explain' on Paper 1 or Paper 2 award AO2 context marks or AO4 evaluation marks?",
        ],
        explanation:
          "On Edexcel 4BS1 Paper 1 and Paper 2, **3-mark Explain** questions test **AO1 (1 mark) + AO3 (2 marks)** — one clear point expanded via a two-step 'because → therefore' chain, with **no AO2 case-study context required**. A frequent exam mistake is wasting four minutes inventing case context or listing three undeveloped bullet points instead of one developed chain.",
      },
      {
        id: "motivation-organisation-m3-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "At a heavily **centralised** clothing retailer, experienced store managers must seek Head Office permission before changing window displays or marking down damaged stock. Using **Herzberg's Two-Factor Theory**, why does this often drive high store-manager turnover?",
        options: [
          "Strict Head Office control removes base salaries and safe working conditions, violating physiological survival needs",
          "Tight central rules strip away local responsibility and autonomy, starving experienced managers of key Herzberg motivators",
          "Centralised procedures force store managers to operate under completely unstructured laissez-faire freedom",
          "Centralisation automatically widens every store manager's span of control to over fifty direct reports",
        ],
        answerIndex: 1,
        hints: [
          "How does Herzberg classify 'responsibility' and 'autonomy over meaningful work'?",
          "Contrast hygiene factors (pay, physical conditions) with intrinsic motivators for experienced managers.",
        ],
        explanation:
          "Over-centralisation treats experienced branch managers like order-takers, stripping away **responsibility and autonomy** — core **Herzberg motivators** — which causes demotivation and resignations even if pay is fair. Avoid the trap of blaming physiological survival needs or laissez-faire freedom, neither of which describes Head Office micromanagement.",
      },
    ],
  },
  {
    id: "motivation-organisation-m4",
    title: "MCQ Paper 4 — Motivation Metrics, Theorists & Financial Rewards",
    questions: [
      {
        id: "motivation-organisation-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motivation-theories",
        question:
          "Under Abraham Maslow's Hierarchy of Needs, which workplace provision directly satisfies an employee's **physiological needs**?",
        options: [
          "An 'Employee of the Month' trophy displayed prominently in reception",
          "Monthly team-building socials and an inclusive mentoring buddy scheme",
          "A fair living wage, clean drinking water, heating and scheduled rest breaks",
          "Complete creative autonomy to lead an experimental product-design project",
        ],
        answerIndex: 2,
        hints: [
          "Physiological needs sit at the very base (Tier 1) of Maslow's pyramid — basic human survival essentials.",
        ],
        explanation:
          "**Physiological needs** (Tier 1) cover basic survival essentials such as a fair living wage, rest breaks, drinking water and heating/ventilation. A common exam mistake is confusing Tier 1 survival basics with **social belonging** (staff socials) or **esteem** (recognition trophies).",
      },
      {
        id: "motivation-organisation-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motivation-theories",
        question:
          "A warehouse operative previously employed on an unpredictable zero-hours casual contract is offered a permanent contract with paid sick leave and protective safety boots. Which tier of **Maslow's Hierarchy of Needs** is now being satisfied?",
        options: [
          "Safety and security needs",
          "Self-actualisation needs",
          "Esteem and status needs",
          "Social and belonging needs",
        ],
        answerIndex: 0,
        hints: [
          "Permanent contracts, PPE, sick pay and pension schemes protect workers from physical and financial threats.",
        ],
        explanation:
          "**Safety and security needs** (Tier 2) are satisfied through permanent employment contracts, safe machinery/PPE, sick pay and pensions. Students sometimes mistakenly classify protective gear or contracts under Physiological needs (Tier 1), which refers strictly to basic survival like food, water and rest breaks.",
      },
      {
        id: "motivation-organisation-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A logistics firm repairs broken staffroom heating, clarifies unfair break policies and raises basic wages to the industry average. According to **Frederick Herzberg**, what state will workers reach if daily tasks remain dull and micromanaged?",
        options: [
          "Peak self-actualisation and sustained voluntary extra effort",
          "High intrinsic job satisfaction generated permanently by higher wages",
          "Increased job dissatisfaction because fair wages always demotivate staff",
          "Zero job dissatisfaction (neutrality), but still no genuine motivation",
        ],
        answerIndex: 3,
        hints: [
          "Classify heating, company policy and base wages inside Herzberg's Two-Factor Theory.",
          "Does fixing hygiene factors create positive job satisfaction, or merely stop complaints?",
        ],
        explanation:
          "In Herzberg's model, heating, policies and wages are **hygiene factors**: fixing them removes dissatisfaction and creates **zero dissatisfaction (neutrality)**, NOT positive motivation. The classic trap is claiming that improved pay and conditions directly act as motivators that drive lasting discretionary effort.",
      },
      {
        id: "motivation-organisation-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A regional care home employs **30 carers**, each scheduled to work **250 days** per year (total possible working days = **7,500 days**). Over the year, **450 working days** are lost to sick leave and unauthorised absence. What is the care home's annual **absenteeism rate**?",
        options: ["15.0%", "6.0%", "1.5%", "16.7%"],
        answerIndex: 1,
        hints: [
          "Use Absenteeism (%) = (Working Days Lost ÷ Total Possible Working Days) × 100.",
          "Divide 450 by 7,500 (NOT by 30 carers) and multiply by 100.",
        ],
        explanation:
          "Absenteeism rate = {{(450 / 7500) * 100 = 6%}} (**6.0%**). A frequent calculation trap is dividing 450 lost days by 30 carers to get 15.0 (average days lost per carer, not a percentage rate) or inverting the fraction to compute 7,500 ÷ 450 = 16.7.",
      },
      {
        id: "motivation-organisation-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "Why is F.W. Taylor's **piece-rate** system poorly suited to motivating secondary-school teachers or hospital nurses?",
        options: [
          "Service quality relies on care, teamwork and judgement that cannot be fairly counted per unit of output",
          "Teachers and nurses are legally prohibited from receiving any monthly financial remuneration",
          "Scientific Management requires employees to hold public stock-exchange share options",
          "Taylor's stopwatch studies were designed exclusively for self-directed creative software architects",
        ],
        answerIndex: 0,
        hints: [
          "Ask yourself: what single countable 'unit' could measure a nurse's bedside care or a teacher's mentoring?",
          "Think about what happens to patient safety or lesson quality if staff rush to maximise a unit count.",
        ],
        explanation:
          "Taylor's **piece-rate** pay works only where individual physical output is standardised and countable; service and knowledge roles like nursing or teaching rely on **teamwork, empathy and quality** with no countable unit. Students sometimes claim Taylor fails because service staff do not care about pay, missing the real operational measurement flaw.",
      },
      {
        id: "motivation-organisation-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "A museum pays gallery attendants a **time-rate wage** of £13.00 per hour rather than piece-rate pay. What is a key **drawback** of time-rate pay for the museum?",
        options: [
          "Attendants will rush visitors through exhibitions aggressively to boost an hourly unit count",
          "Hourly wages are mathematically complex to compute on routine monthly payroll sheets",
          "It rewards time attended rather than productivity, so closer supervision is needed to prevent slow working",
          "It can legally be paid only to staff working in incorporated public limited companies",
        ],
        answerIndex: 2,
        hints: [
          "Compare what an hourly time-rate pays for: hours clocked in, or volume of work completed?",
          "Does a gallery attendant earn extra cash automatically for working faster under pure time-rate pay?",
        ],
        explanation:
          "**Time-rate wages** are simple to calculate and protect service quality, but because workers are paid for **time spent rather than output**, managers must provide **supervision** to maintain effort. Do not confuse time-rate with piece-rate, where rushing output is the primary drawback.",
      },
      {
        id: "motivation-organisation-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "At a timber mill paying pure **piece-rate** wages per pallet nailed, a main conveyor belt breaks down for two full days. How does this highlight a major **employee drawback** of piece-rate pay?",
        options: [
          "Workers automatically earn double-time overtime wages whenever factory equipment stops",
          "Workers suffer sudden drops in take-home income due to downtime outside their control, harming Maslow safety needs",
          "Workers gain automatic vertical promotion to factory supervisor while mechanics repair the belt",
          "Workers receive an unchanged annual salary divided equally across twelve monthly instalments",
        ],
        answerIndex: 1,
        hints: [
          "Under pure piece-rate pay, how many pallets can a worker nail while the conveyor belt is broken?",
          "Connect unpredictable weekly wages to Maslow's Hierarchy of Needs (Tier 2).",
        ],
        explanation:
          "Under pure **piece-rate** wages, **income fluctuates** whenever machinery breaks down or customer orders stall — penalising workers for delays beyond their control and undermining **Maslow's safety/security need**. Students often remember only the quality-rushing drawback and forget this income-insecurity flaw.",
      },
      {
        id: "motivation-organisation-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "An electrician earns **£16.00 per hour** for a **38-hour** standard week. Saturday overtime is paid at **time-and-a-half (1.5×)** and Sunday emergency call-outs are paid at **double time (2×)**. Last week he worked **38 standard hours**, **4 Saturday hours**, and **2 Sunday hours**. What was his gross weekly pay?",
        options: ["£704", "£752", "£800", "£768"],
        answerIndex: 3,
        hints: [
          "Compute three separate parts: Standard (38 × £16), Saturday (4 × £24), and Sunday (2 × £32).",
          "Check the overtime multipliers carefully: 1.5 × £16 = £24/hr; 2 × £16 = £32/hr.",
        ],
        explanation:
          "Standard pay = {{38 * 16 = 608}} (£608); Saturday = {{4 * 24 = 96}} (£96); Sunday = {{2 * 32 = 64}} (£64). Total gross pay = {{608 + 96 + 64 = 768}} (**£768**). Paying all 44 hours at flat rate gives £704, while applying 1.5× to all 6 overtime hours gives £752 and applying 2× to all 6 gives £800.",
      },
      {
        id: "motivation-organisation-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "A double-glazing firm switches showroom staff from fixed salaries to **12% commission on every window contract signed**. Six months later, customer complaints and cancelled orders surge. Which risk of **commission** best explains this?",
        options: [
          "Staff stop greeting showroom visitors because percentage commission removes every incentive to sell",
          "Commission permanently inflates fixed monthly overhead costs even in months when zero windows sell",
          "Staff may use aggressive misselling tactics to close short-term sales, damaging trust and repeat custom",
          "Commission legally forces window customers to purchase employee shares in the firm",
        ],
        answerIndex: 2,
        hints: [
          "What happens to customer advice when a salesperson's entire income depends on signing contracts fast?",
          "Recall the classic evaluation drawback of heavy commission in Edexcel 4BS1.",
        ],
        explanation:
          "High **commission** drives aggressive revenue hunting, but risks **pushy misselling** (pressuring customers into unsuitable purchases) that triggers cancellations and ruins repeat custom. Avoid the misconception that commission raises fixed overheads — commission is a variable cost linked to sales.",
      },
      {
        id: "motivation-organisation-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A wooden-toy workshop employs **12 assemblers** paid **£480 each per week**. Together they assemble **1,920 wooden trains** per week. What is the workshop's weekly **labour productivity** and **average labour cost per train**?",
        options: [
          "160 trains per worker; £3.00 labour cost per train",
          "160 trains per worker; £4.00 labour cost per train",
          "192 trains per worker; £2.50 labour cost per train",
          "120 trains per worker; £4.00 labour cost per train",
        ],
        answerIndex: 0,
        hints: [
          "Labour productivity = Total Output ÷ Number of Employees (1,920 ÷ 12).",
          "Average labour cost per train = Total weekly wage bill (12 × £480) ÷ 1,920 trains — or simply £480 ÷ 160 trains.",
        ],
        explanation:
          "Labour productivity = {{1920 / 12 = 160}} trains per worker. Total weekly wage bill = {{12 * 480 = 5760}} (£5,760), giving average labour cost per train = {{5760 / 1920 = 3.00}} (**£3.00**). A common error is dividing £480 by 120 or dividing 1,920 by 10 instead of all 12 assemblers.",
      },
      {
        id: "motivation-organisation-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "A recruitment consultancy gives every employee a leased company car, private dental insurance and a free gym pass (**fringe benefits**). What is the main **financial limitation** of relying heavily on fringe benefits?",
        options: [
          "Fringe benefits automatically cancel themselves in any month when a consultant hits their sales quota",
          "Fringe benefits are legally prohibited for partnerships and private limited companies",
          "Fringe benefits convert monthly company overheads into purely variable piece-rate expenses",
          "They add to fixed overhead costs every month regardless of whether individual employees raise daily output",
        ],
        answerIndex: 3,
        hints: [
          "Does the monthly car lease or health insurance bill shrink if an employee has a slow week?",
          "Link recurring perks to fixed overhead costs and daily productivity incentives.",
        ],
        explanation:
          "Although **fringe benefits** strengthen retention and employer branding, car leases and healthcare policies add to **fixed overhead costs** every month regardless of daily output. Students often mistakenly assume non-cash perks cost the business nothing or act as variable costs tied to performance.",
      },
      {
        id: "motivation-organisation-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A 120-employee hotel group suffers an annual **labour turnover rate of 25%**. Recruiting, interviewing and inducting each replacement employee costs **£1,600**. What is the hotel group's total **annual staff replacement cost**?",
        options: ["£40,000", "£48,000", "£192,000", "£30,000"],
        answerIndex: 1,
        hints: [
          "First calculate how many employees left during the year: 25% of 120 staff.",
          "Multiply the number of leavers (30) by £1,600 per replacement.",
        ],
        explanation:
          "Staff leaving = {{120 * 0.25 = 30}} employees. Annual replacement cost = {{30 * 1600 = 48000}} (**£48,000**). A classic exam slip is multiplying the percentage figure directly (25 × £1,600 = £40,000) instead of finding 25% of 120 staff first, or multiplying all 120 staff by £1,600 (£192,000).",
      },
      {
        id: "motivation-organisation-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "Why do schools and accountancy firms typically remunerate qualified professionals using a fixed **annual salary** rather than piece-rate or pure commission?",
        options: [
          "Fixed salaries automatically double whenever an employee works an extra fifteen minutes after hours",
          "Salaries give financial security (Maslow Tier 2) and predictable fixed payroll budgets while protecting service quality",
          "Fixed salaries completely eliminate the employer's overhead bills during quiet trading months",
          "Annual salaries are the core incentive recommended by Frederick Taylor's Scientific Management system",
        ],
        answerIndex: 1,
        hints: [
          "Consider how fixed monthly instalments affect an employee's security and a school's ability to budget.",
          "Contrast salary with piece-rate rushing in professions where accuracy and care are paramount.",
        ],
        explanation:
          "**Annual salaries** provide **financial security** (Maslow Tier 2), give employers predictable fixed labour budgets, and avoid rushing quality in professional roles. Do not assume salaries automatically trigger extra effort — because pay is fixed, managers must pair salaries with appraisals or non-financial motivators.",
      },
      {
        id: "motivation-organisation-m4-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-rewards",
        question:
          "A medical-equipment rep receives a basic monthly salary of **£1,850** plus **5% commission** on monthly sales **above £20,000**. During a quiet February, her total sales are **£16,500**. What is her gross pay for February?",
        options: ["£2,675", "£1,675", "£2,025", "£1,850"],
        answerIndex: 3,
        hints: [
          "Check carefully whether her February sales (£16,500) actually exceeded the £20,000 commission threshold!",
          "Can threshold commission ever become negative and deduct money from a guaranteed basic salary?",
        ],
        explanation:
          "Because £16,500 is **below the £20,000 threshold**, commissionable sales are **£0**, so she earns **£0 commission** and receives her full basic monthly salary of **£1,850**. Common traps include taking 5% of all £16,500 (£2,675) or subtracting 5% of the £3,500 shortfall (£1,675) as negative commission.",
      },
      {
        id: "motivation-organisation-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "Last quarter, a bottling plant expanded its workforce from **40 workers** to **50 workers**, and weekly output rose from **8,000 bottles** to **9,500 bottles**. What happened to the plant's **labour productivity**?",
        options: [
          "Labour productivity fell from 200 to 190 bottles per worker even though total output rose",
          "Labour productivity rose by 18.75% because total weekly output increased by 1,500 bottles",
          "Labour productivity stayed unchanged because recruiting ten extra staff offset the extra output",
          "Labour productivity rose from 190 to 200 bottles per worker thanks to higher staffing",
        ],
        answerIndex: 0,
        hints: [
          "Calculate output per worker BEFORE (8,000 ÷ 40) and AFTER (9,500 ÷ 50).",
          "Never confuse a rise in *total output* with a rise in *labour productivity*!",
        ],
        explanation:
          "Original labour productivity = {{8000 / 40 = 200}} bottles/worker; new productivity = {{9500 / 50 = 190}} bottles/worker — a **fall of 10 bottles per worker**. A classic exam mistake is seeing total output rise by 1,500 bottles (+18.75%) and wrongly concluding that individual labour productivity improved.",
      },
      {
        id: "motivation-organisation-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A charity employs two graduate analysts on identical salaries: one volunteers for extra hours purely for creative project freedom, while the other prefers extra paid weekend shifts to save for a house deposit. Which **limitation of Maslow's Hierarchy of Needs** does this illustrate?",
        options: [
          "Maslow's pyramid contains only two broad workplace factors rather than five tiers",
          "Maslow argued that monetary income can never satisfy physiological survival needs",
          "Individuals rank and prioritise psychological needs differently rather than climbing one rigid universal ladder",
          "Maslow's theory was designed exclusively for factory piece-rate assembly lines",
        ],
        answerIndex: 2,
        hints: [
          "Notice both graduates earn identical salaries, yet one prioritises creative autonomy while the other prioritises financial security.",
          "Recall a key evaluation point against Maslow's 5-tier sequence in Edexcel 4BS1.",
        ],
        explanation:
          "A major evaluation criticism of **Maslow** is that **individuals rank needs differently** — people do not all progress through the five tiers in the exact same order or respond identically to the same reward. Avoid confusing Maslow's 5-tier pyramid with Herzberg's two-factor split or Taylor's piece-rate assembly lines.",
      },
      {
        id: "motivation-organisation-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "Why can **profit sharing** be safer for a business's cash flow during an economic downturn than raising permanent annual salaries by 8%?",
        options: [
          "Profit sharing legally exempts the company from paying employee overtime premiums",
          "Profit sharing guarantees workers an identical fixed monthly cheque even in loss-making years",
          "Profit sharing removes the accounting requirement to calculate annual operating profit",
          "Profit-share payouts fall automatically or drop to zero if profits shrink, whereas salary rises stay permanently fixed",
        ],
        answerIndex: 3,
        hints: [
          "Compare what the business must pay during a recession if profits fall to £0 under each method.",
          "Can a firm easily reverse a permanent 8% basic salary rise when trading slows?",
        ],
        explanation:
          "Because **profit sharing** distributes a percentage of actual annual profit, payouts **automatically shrink or fall to £0 in weak years**, protecting cash flow — whereas an 8% salary hike locks in higher fixed costs permanently. A frequent misconception is believing profit-sharing schemes force payouts even during a loss.",
      },
      {
        id: "motivation-organisation-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-rewards",
        question:
          "A 16-employee kitchen-fitting firm places **10% of annual net profit** into an equal staff **profit-sharing pool**. Last year net profit was **£192,000**; this year, after staff cut timber wastage, net profit rises to **£240,000**. By how much does **each employee's** annual profit-share payout increase?",
        options: ["£4,800", "£300", "£1,500", "£1,200"],
        answerIndex: 1,
        hints: [
          "Calculate each employee's share last year (10% of £192,000 ÷ 16) and this year (10% of £240,000 ÷ 16).",
          "Subtract last year's individual payout from this year's payout — do NOT stop at the total pool increase!",
        ],
        explanation:
          "Last year's payout per worker = {{(192000 * 0.10) / 16 = 1200}} (£1,200). This year's payout = {{(240000 * 0.10) / 16 = 1500}} (£1,500). Increase per employee = {{1500 - 1200 = 300}} (**£300**). Stopping at £4,800 forgets to divide the pool increase by 16 workers, while picking £1,500 gives the new total rather than the increase.",
      },
      {
        id: "motivation-organisation-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A software business resolves toxic friction between office colleagues and replaces an aggressive supervisor with a fair, supportive line manager. How does **Frederick Herzberg** classify **peer relationships** and **supervision quality**?",
        options: [
          "Hygiene factors — improving them removes job dissatisfaction rather than creating intrinsic motivation alone",
          "Intrinsic motivators — improving them automatically triggers self-actualisation even in dull routine roles",
          "Differentiated piece-rate rewards — fixing them directly increases daily stopwatch output targets",
          "Job enrichment tools — replacing a harsh supervisor automatically delegates senior budget authority",
        ],
        answerIndex: 0,
        hints: [
          "Check Herzberg's exact list of hygiene factors carefully: where do 'supervision quality' and 'peer relationships' sit?",
          "Remember that Herzberg motivators come from achievement, recognition, responsibility, advancement and the work itself.",
        ],
        explanation:
          "In Herzberg's Two-Factor Theory, **peer relationships** and **supervision quality** are explicitly classified as **hygiene (maintenance) factors** that prevent dissatisfaction when healthy. Many students fall into the trap of labelling friendly colleagues or supportive supervisors as motivators, mixing up Maslow's social tier with Herzberg's motivators.",
      },
      {
        id: "motivation-organisation-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-rewards",
        question:
          "A 9-employee **partnership** veterinary clinic (Paper 1) wants to retain two skilled vet nurses without draining immediate monthly cash flow. Which motivation package is both **legally valid** and **financially realistic**?",
        options: [
          "Issuing discounted PLC stock-market share options vesting over five years",
          "Switching vet nurses onto Taylor's piece-rate wages per animal vaccinated per hour",
          "Offering funded pet-nutrition training (job enrichment), free pet-care perks and an annual team profit-share",
          "Doubling guaranteed monthly salaries immediately using an expensive short-term bank overdraft",
        ],
        answerIndex: 2,
        hints: [
          "Check the legal ownership form first: can an unincorporated **partnership** issue company shares?",
          "Eliminate methods that endanger animal care (piece-rate) or strain immediate monthly cash flow (overdraft-funded wage doubling).",
        ],
        explanation:
          "Funded clinical training (**job enrichment**), low-cost **fringe benefits** (free pet care) and a year-end **team profit-share** retain skilled nurses without draining immediate cash flow. Recommending **share options** to an unincorporated partnership is a classic Paper 1 legal error, and piece-rate would compromise veterinary safety.",
      },
    ],
  },
  {
    id: "motivation-organisation-m5",
    title: "MCQ Paper 5 — Job Redesign, Hierarchies & Delayering",
    questions: [
      {
        id: "motivation-organisation-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "organisational-charts",
        question: "What is meant by a business's **chain of command**?",
        options: [
          "The number of direct subordinates supervised immediately by one line manager",
          "The formal vertical line of authority through which instructions and accountability pass",
          "The periodic switching of employees between different tasks at the same skill level",
          "The percentage of annual operating profit distributed equally across all employees",
        ],
        answerIndex: 1,
        hints: [
          "Visualise following the vertical line on an organisational chart from the Managing Director down to frontline workers.",
        ],
        explanation:
          "The **chain of command** is the formal vertical pathway down which authority and instructions travel and upward feedback flows. A classic exam slip is confusing **chain of command** (vertical length of the hierarchy) with **span of control** (number of direct reports beneath one manager).",
      },
      {
        id: "motivation-organisation-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "non-financial-motivation",
        question:
          "A warehouse operative who previously only labelled outbound parcels is permanently assigned two extra same-level tasks: folding cardboard boxes and sweeping the loading bay. Which job-redesign method is this?",
        options: [
          "Job enrichment",
          "Delegation",
          "Job rotation",
          "Job enlargement",
        ],
        answerIndex: 3,
        hints: [
          "Notice the extra tasks sit at the exact same complexity level (horizontal expansion), not deeper managerial authority.",
        ],
        explanation:
          "**Job enlargement** widens a role horizontally by adding extra tasks of similar complexity. Students frequently mislabel any extra duties as **job enrichment**, which strictly requires vertical skill depth, autonomy or decision-making authority.",
      },
      {
        id: "motivation-organisation-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "A customer-support centre plans to introduce **job enrichment** by letting frontline advisors approve complex billing refunds and mentor new recruits. Which **practical limitation** must managers address?",
        options: [
          "Advisors need upfront training to avoid costly mistakes, and some workers may feel stressed by extra responsibility",
          "Job enrichment immediately deskills employees by breaking complex jobs into tiny repetitive movements",
          "Job enrichment legally prohibits managers from giving praise or offering internal promotion pathways",
          "Enriched roles automatically require a tall hierarchy with narrow spans of control and stopwatch quotas",
        ],
        answerIndex: 0,
        hints: [
          "Think about what happens if untrained staff suddenly receive refund authority, and whether *every* worker wants extra pressure.",
          "Recall the key evaluation drawbacks of job enrichment from Herzberg's application.",
        ],
        explanation:
          "Although **job enrichment** activates Herzberg's motivators, it requires **upfront training investment** to prevent costly errors, and **some employees dislike extra pressure** or accountability. Avoid the trap of assuming enrichment deskills workers — deskilling is a drawback of Taylor's division of labour, not enrichment.",
      },
      {
        id: "motivation-organisation-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "Beyond reducing boredom, what is the biggest **operational benefit** to a 14-staff bakery of using **job rotation** across counter service, pastry packing and online order picking?",
        options: [
          "Staff acquire executive authority to sign off the bakery's annual financial budgets independently",
          "Workers achieve maximum specialist speed by repeating one identical motion all week",
          "It builds a multi-skilled flexible workforce able to cover absent colleagues at short notice",
          "It eliminates the legal need to train bakery staff in food-hygiene procedures",
        ],
        answerIndex: 2,
        hints: [
          "What happens on a busy Saturday morning if the pastry packer phones in sick and everyone else knows how to pack?",
          "Contrast rotation's flexibility benefit with specialist speed.",
        ],
        explanation:
          "**Job rotation** builds a **multi-skilled flexible workforce**, enabling staff to step in smoothly to cover sickness or holiday absences without halting operations. A common exam mistake is claiming rotation increases specialist speed — in fact, switching stations trades away some specialist rhythm for flexibility.",
      },
      {
        id: "motivation-organisation-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "Why do luxury hospitality brands such as Ritz-Carlton **empower** frontline concierges with a set spending limit to resolve guest complaints immediately without calling a senior manager?",
        options: [
          "To lengthen the hotel's chain of command so directors personally approve every complimentary drink",
          "To prevent frontline concierges from speaking directly with dissatisfied hotel guests",
          "To replace permanent hotel salaries with pure Taylor piece-rate wages per suitcase carried",
          "To speed up frontline problem-solving while boosting employee esteem and protecting guest loyalty",
        ],
        answerIndex: 3,
        hints: [
          "Think about how a 5-star guest feels when an issue is fixed on the spot rather than waiting an hour for a manager.",
          "Also connect frontline trust to Maslow's esteem tier and Herzberg's responsibility motivator.",
        ],
        explanation:
          "**Empowerment** gives frontline staff real autonomy over how to rescue a customer's experience, delivering **faster service recovery** and stronger **Maslow esteem / Herzberg motivation**. Students sometimes mistakenly believe empowerment lengthens the chain of command — it actually bypasses slow upward approval delays.",
      },
      {
        id: "motivation-organisation-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Study the organisational chart summary for *SolarGrid Ltd*:\n\n| Layer | Role | Direct Reporting Rule |\n|---|---|---|\n| 1 | 1 Chief Executive | Directly manages 3 Directors |\n| 2 | 3 Directors | Each directly manages 4 Regional Leads |\n| 3 | 12 Regional Leads | Each directly manages 7 Installers |\n| 4 | 84 Installers | Frontline installation teams |\n\nHow many **layers of hierarchy** does *SolarGrid Ltd* have, and what is the **Chief Executive's span of control**?",
        options: [
          "3 layers; span of control of 99",
          "4 layers; span of control of 3",
          "4 layers; span of control of 12",
          "3 layers; span of control of 7",
        ],
        answerIndex: 1,
        hints: [
          "Count EVERY management and operative tier from Layer 1 (CEO) down to Layer 4 (Installers).",
          "For the CEO's span of control, count ONLY the direct reports immediately beneath the CEO (Layer 2).",
        ],
        explanation:
          "*SolarGrid Ltd* has **4 layers of hierarchy** (CEO, Directors, Regional Leads, Installers), and the Chief Executive's **span of control is 3** (only the 3 direct Directors). Classic exam traps include counting all 99 staff below the CEO (3 + 12 + 84) or counting 3 management gaps instead of 4 layers.",
      },
      {
        id: "motivation-organisation-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "A delivery depot currently has **2 Operations Supervisors**, each directly supervising **20 Van Drivers** (40 drivers in total). To tighten safety checks, the Depot Manager recruits **3 additional Operations Supervisors**, dividing all **40 drivers** equally across the **5 Supervisors**. What happens to each Operations Supervisor's **span of control**?",
        options: [
          "It widens from 8 to 20 direct subordinates",
          "It stays fixed at 20 because the total number of van drivers did not change",
          "It narrows from 20 to 8 direct subordinates, enabling closer safety supervision",
          "It narrows from 40 to 5 direct subordinates because three hierarchy layers were deleted",
        ],
        answerIndex: 2,
        hints: [
          "Calculate the new number of drivers reporting to each supervisor: 40 drivers ÷ 5 supervisors.",
          "Compare the old span (20) with the new span (8): has it widened or narrowed?",
        ],
        explanation:
          "Dividing 40 drivers equally across 5 supervisors gives {{40 / 5 = 8}} drivers each, so each supervisor's **span of control narrows from 20 to 8**, permitting tighter safety oversight. A common trap is assuming span of control stays unchanged simply because total driver headcount stayed at 40.",
      },
      {
        id: "motivation-organisation-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Despite higher middle-management salary costs, why do many large graduate employers maintain a **tall organisational structure** with multiple graded job titles?",
        options: [
          "Frequent step-up promotion rungs provide visible career progression, satisfying Maslow's esteem and Herzberg's advancement",
          "Tall hierarchies guarantee the shortest chain of command and zero communication distortion between tiers",
          "Tall structures allow every line manager to supervise thirty or more direct reports simultaneously",
          "Tall hierarchies completely eliminate recurring fixed middle-management salary overheads",
        ],
        answerIndex: 0,
        hints: [
          "Think about how ambitious graduates view a clear ladder from Junior Analyst → Senior Analyst → Associate → Manager.",
          "Connect frequent step-up promotions to Maslow Tier 4 (esteem) and Herzberg's advancement motivator.",
        ],
        explanation:
          "A key advantage of a **tall hierarchy** is its **many promotion rungs**, which motivate ambitious staff through visible status growth (**Maslow esteem / Herzberg advancement**). Students often over-generalise that flat is always better and miss tall structures' promotion-ladder and close-supervision benefits.",
      },
      {
        id: "motivation-organisation-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Why are some experienced managers reluctant to **delegate** important client projects to junior subordinates, even when heavily overworked?",
        options: [
          "Because delegating permanently transfers ultimate legal accountability away from the manager to the junior",
          "Because ultimate responsibility remains with the manager, so they fear costly mistakes or lack time to train staff",
          "Because delegating automatically delayers the manager's own post out of the organisational chart",
          "Because delegation is legally restricted to decentralised multinational public limited companies",
        ],
        answerIndex: 1,
        hints: [
          "Recall the Golden Rule of delegation: who carries ultimate accountability if the subordinate makes a major error?",
          "Also think about the short-term effort required to brief and coach a junior employee properly.",
        ],
        explanation:
          "Because **ultimate responsibility stays with the manager** even after passing authority down, managers often hesitate to delegate when subordinates lack training or when errors carry high risk. Never fall for the misconception that managers avoid delegation because they lose accountability — retaining accountability is precisely why they hesitate.",
      },
      {
        id: "motivation-organisation-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "An ambitious software tester at a **flat** 35-person digital agency feels stuck because there are only two layers between junior staff and the Managing Director. How can the agency motivate and retain her without adding expensive management tiers?",
        options: [
          "Introduce autocratic stopwatch quotas monitoring every single software bug logged per hour",
          "Block direct upward communication between junior testers and the Managing Director",
          "Switch her from a fixed annual salary onto unpredictable zero-hours piece-rate wages",
          "Use job enrichment — giving her lead authority over client testing strategy and mentoring new hires",
        ],
        answerIndex: 3,
        hints: [
          "Recall the guide's key trade-off for flat structures: when promotion rungs are scarce, which non-financial tool keeps staff growing?",
          "Match vertical challenge, autonomy and mentoring to Herzberg's motivators.",
        ],
        explanation:
          "Because **flat hierarchies** offer few title-promotion rungs, firms should use **job enrichment** (deeper technical responsibility, strategic input and mentoring) to satisfy **Herzberg's motivators** and **Maslow's esteem/self-actualisation** without inflating management overheads. Imposing stopwatch piece-rate would demotivate a skilled tester.",
      },
      {
        id: "motivation-organisation-m5-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "organisational-charts",
        question:
          "An insurance firm **delayers** 18 middle-management positions, each costing **£42,000 per year** in salary. Each redundant manager receives a one-off redundancy settlement of **£15,000**. Which pair correctly states the **Year 1 net saving** and the **annual saving from Year 2 onwards**?",
        options: [
          "Year 1 net saving = £486,000; Year 2+ annual saving = £756,000",
          "Year 1 net saving = £756,000; Year 2+ annual saving = £486,000",
          "Year 1 net saving = £486,000; Year 2+ annual saving = £486,000",
          "Year 1 net saving = £1,026,000; Year 2+ annual saving = £756,000",
        ],
        answerIndex: 0,
        hints: [
          "Calculate recurring annual salaries removed: 18 × £42,000 = £756,000.",
          "Subtract one-off Year 1 redundancy payouts (18 × £15,000 = £270,000) ONLY in Year 1 — NOT again in Year 2!",
        ],
        explanation:
          "Annual salaries removed = {{18 * 42000 = 756000}} (£756,000). One-off redundancy cost = {{18 * 15000 = 270000}} (£270,000). Therefore Year 1 net saving = {{756000 - 270000 = 486000}} (**£486,000**), while from Year 2 onwards the full **£756,000** recurs annually. Common traps include deducting redundancy again in Year 2 or adding £270,000 to get £1,026,000.",
      },
      {
        id: "motivation-organisation-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "A commercial catering kitchen hires 16 teenage summer apprentices with zero prior kitchen experience to operate industrial ovens and sharp slicers. Which **organisational structure feature** is most appropriate?",
        options: [
          "A very wide span of control with all 16 apprentices reporting directly to one head chef",
          "A laissez-faire flat structure with minimal supervision and zero safety checklists",
          "A narrow span of control (e.g. 4 apprentices per shift supervisor) enabling close safety coaching and quality checks",
          "Decentralised ordering allowing each apprentice to negotiate separate wholesale food deliveries",
        ],
        answerIndex: 2,
        hints: [
          "Consider the workers' experience level (unskilled novices) and the safety hazards (ovens and slicers).",
          "Does a high-risk, inexperienced team need a narrow span with close supervision or a wide hands-off span?",
        ],
        explanation:
          "A **narrow span of control** provides **close supervision, coaching and safety monitoring**, which is vital for **unskilled, newly recruited or high-risk** workers. Students often fall into the trap of recommending wide spans and laissez-faire freedom everywhere without checking worker skill and hazard levels.",
      },
      {
        id: "motivation-organisation-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "A 30-employee printing firm spends **£400 per employee** training **10 press operators** to conduct independent quality sign-offs (**job enrichment**). As job satisfaction rises, annual resignations fall by **3 operators**, saving **£2,800 per leaver** in recruitment costs. What is the firm's **net financial gain** in Year 1?",
        options: ["£4,400", "£8,400", "£12,400", "£3,600"],
        answerIndex: 0,
        hints: [
          "Calculate gross recruitment saving first: 3 fewer leavers × £2,800.",
          "Check carefully how many workers were trained (10 press operators, NOT all 30 employees!), then subtract training cost.",
        ],
        explanation:
          "Gross recruitment saving = {{3 * 2800 = 8400}} (£8,400). Training outlay = {{10 * 400 = 4000}} (£4,000). Net Year 1 financial gain = {{8400 - 4000 = 4400}} (**£4,400**). Common traps include stopping at the gross saving (£8,400), adding £4,000 (£12,400), or mistakenly training all 30 staff (£12,000 − £8,400 = £3,600 loss).",
      },
      {
        id: "motivation-organisation-m5-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "organisational-charts",
        question:
          "In a functional organisational structure, which department is primarily responsible for **managing production schedules, controlling product quality and coordinating supplier deliveries**?",
        options: [
          "Human Resources (HR)",
          "Operations Management",
          "Finance and Accounts",
          "Marketing and Sales",
        ],
        answerIndex: 1,
        hints: [
          "Match manufacturing output, quality control and supply coordination to the core production function.",
        ],
        explanation:
          "The **Operations** department manages production, quality assurance and day-to-day supply logistics. Students occasionally confuse Operations with **Marketing** (promoting, pricing and researching customer demand) or **HR** (recruitment and training).",
      },
      {
        id: "motivation-organisation-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "An urgent frontline warning about faulty bicycle brakes passes upward through six layers of middle management before reaching the Engineering Director, arriving as a watered-down note about 'minor squeaking noises'. What structural flaw caused this?",
        options: [
          "Excessive delayering removed too many managerial sign-off checkpoints",
          "Autonomous workgroups prevented mechanics from speaking to shop-floor peers",
          "A wide span of control abolished formal upward reporting lines altogether",
          "A long chain of command slowed upward communication and distorted the message across relays",
        ],
        answerIndex: 3,
        hints: [
          "Count how many middle layers the warning had to cross before reaching the director.",
          "Recall the 'Chinese whispers' communication effect in tall hierarchies.",
        ],
        explanation:
          "An excessively **long chain of command** forces upward feedback through too many relay tiers, delaying urgent decisions and **distorting critical messages** ('Chinese whispers'). Blaming delayering or wide spans reverses the problem — flattening removes those distortion relays.",
      },
      {
        id: "motivation-organisation-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "Why does granting a skilled employee meaningful decision-making autonomy and public praise often sustain discretionary effort longer than a one-off 4% pay rise?",
        options: [
          "Employees are legally restricted from spending modest pay rises on household bills",
          "Non-financial motivation removes the employer's need to pay competitive baseline market wages",
          "Workers adapt rapidly to higher pay as their expected baseline, whereas pride and trust continually meet higher psychological needs",
          "Pay rises are classified as motivators under Herzberg while public praise is merely a temporary hygiene factor",
        ],
        answerIndex: 2,
        hints: [
          "Think about how exciting a small pay rise feels after two months compared with daily pride in meaningful work.",
          "Connect rapid cash adaptation to Herzberg's hygiene baseline versus intrinsic motivators.",
        ],
        explanation:
          "Workers quickly treat a pay rise as their new expected baseline (**Herzberg's hygiene baseline**), whereas autonomy, mastery and recognition avoid diminishing cash returns by continually satisfying **Maslow Tiers 4–5** and **Herzberg motivators**. Do not fall into the trap of reversing Herzberg's taxonomy or claiming firms can underpay staff.",
      },
      {
        id: "motivation-organisation-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "A retail operations manager delegates weekly inventory forecasting to a capable assistant manager, providing structured coaching and feedback. Beyond freeing the manager's schedule, how does this benefit the business long term?",
        options: [
          "It removes the manager's ultimate accountability if stock forecasts prove inaccurate",
          "It builds the assistant's decision-making skills, preparing internal promotion candidates and cutting external hiring costs",
          "It immediately converts an unincorporated retail partnership into a stock-exchange listed PLC",
          "It removes the need for any upward communication between assistant managers and Head Office",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens in two years when a senior Store Manager vacancy opens up.",
          "Eliminate the false claim that delegating removes managerial accountability.",
        ],
        explanation:
          "Supported **delegation** acts as real-world **job enrichment**, developing subordinates' judgement so the business builds **internal promotion candidates** and lowers future external recruitment bills. Always reject distractors claiming delegation shifts final accountability off the manager.",
      },
      {
        id: "motivation-organisation-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "organisational-charts",
        question:
          "A manufacturing PLC **delayers** 10 long-serving regional supervisors, each earning **£36,000 per year**. Because of lengthy tenure, each redundant supervisor receives a one-off contractual redundancy settlement of **£45,000**. What is the **net financial impact in Year 1**?",
        options: [
          "A net cost (cash outflow) of £90,000 in Year 1, before recurring £360,000 annual savings begin in Year 2",
          "A net saving of £90,000 in Year 1, followed by £450,000 annual savings from Year 2 onwards",
          "A net saving of £360,000 in Year 1 because redundancy payouts never appear on cash-flow forecasts",
          "A permanent annual financial loss of £90,000 every year for the lifetime of the company",
        ],
        answerIndex: 0,
        hints: [
          "Calculate Year 1 salaries saved (10 × £36,000) and subtract Year 1 redundancy settlements (10 × £45,000).",
          "Check the sign carefully: is the redundancy cost BIGGER than Year 1 salaries saved?",
        ],
        explanation:
          "Year 1 salaries removed = {{10 * 36000 = 360000}} (£360,000), while one-off redundancy payouts = {{10 * 45000 = 450000}} (£450,000), producing a **Year 1 net cost of £90,000** ({{360000 - 450000 = -90000}}) before full £360,000 recurring annual savings start in Year 2. Students often wrongly assume delayering always yields positive net cash in Year 1 or treat the one-off deficit as permanent.",
      },
      {
        id: "motivation-organisation-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "A dental clinic introduces three role changes for its dental nurses:\n- **Change X**: Nurses switch every morning between reception desk, sterilisation room and chairside assisting.\n- **Change Y**: Nurses also restock waiting-room leaflets alongside sterilising tools.\n- **Change Z**: Senior nurses lead patient oral-hygiene workshops and mentor new trainees.\n\nWhich mapping correctly identifies **Changes X, Y and Z**?",
        options: [
          "X = Job enrichment; Y = Job rotation; Z = Job enlargement",
          "X = Job enlargement; Y = Job enrichment; Z = Job rotation",
          "X = Job rotation; Y = Job enlargement; Z = Job enrichment",
          "X = Job rotation; Y = Job enrichment; Z = Job enlargement",
        ],
        answerIndex: 2,
        hints: [
          "Match 'Switch stations' → Rotation, 'Stretch horizontally with extra routine tasks' → Enlargement, and 'Step up vertically with workshops & mentoring' → Enrichment.",
          "Check Y vs Z carefully so you do not swap horizontal chores with vertical leadership.",
        ],
        explanation:
          "**X** switches between same-level posts (**job rotation**), **Y** adds an extra routine chore at the same level (**job enlargement**), and **Z** adds vertical autonomy, client leadership and mentoring (**job enrichment**). The most common student trap is reversing **job enlargement** and **job enrichment**.",
      },
      {
        id: "motivation-organisation-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "organisational-charts",
        question:
          "A distribution warehouse currently employs **72 pickers** supervised equally by **9 Team Leaders** (span of control = 8). Ahead of peak season, the warehouse hires **18 additional pickers** while **3 Team Leaders** leave for promotions and are not replaced. If all pickers are shared equally among the remaining Team Leaders, what is each Team Leader's **new span of control**?",
        options: [
          "10 subordinates",
          "12 subordinates",
          "18 subordinates",
          "15 subordinates",
        ],
        answerIndex: 3,
        hints: [
          "Update BOTH numbers first: new pickers = 72 + 18; remaining Team Leaders = 9 − 3.",
          "Divide total new pickers (90) equally among the remaining Team Leaders (6).",
        ],
        explanation:
          "Total pickers = {{72 + 18 = 90}}; remaining Team Leaders = {{9 - 3 = 6}}. New span of control = {{90 / 6 = 15}} (**15 subordinates** per Team Leader). Common calculation traps include forgetting the 3 departing leaders (90 ÷ 9 = 10) or forgetting the 18 newly hired pickers (72 ÷ 6 = 12).",
      },
    ],
  },
  {
    id: "motivation-organisation-m6",
    title: "MCQ Paper 6 — Centralisation, Leadership & Exam Application",
    questions: [
      {
        id: "motivation-organisation-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "centralisation-leadership",
        question:
          "A fast-food chain requires every UK outlet to follow the exact same menu recipes, uniforms and store signage set by Head Office. Which advantage of a **centralised** structure does this deliver?",
        options: [
          "Rapid local customisation of menus and pricing without Head Office approval",
          "Complete freedom for branch managers to design separate regional store logos",
          "Higher branch-manager motivation through unrestricted local budget autonomy",
          "Strong brand consistency so customers enjoy the same reliable experience at every branch",
        ],
        answerIndex: 3,
        hints: [
          "Think about why a traveller expects identical taste, hygiene and signage at every branch of a major franchise.",
        ],
        explanation:
          "**Centralisation** guarantees **strong brand consistency** across every outlet by setting uniform recipes, service standards and signage from Head Office. Students often mix up centralisation's consistency benefit with decentralisation's local adaptation and branch-autonomy advantages.",
      },
      {
        id: "motivation-organisation-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "centralisation-leadership",
        question:
          "A music festival hires 200 temporary weekend stewards with zero prior event experience to manage crowd barriers and emergency exits. Why is an **autocratic** leadership style most appropriate here?",
        options: [
          "Temporary stewards need unrestricted laissez-faire freedom to invent crowd rules",
          "Unskilled temporary staff need clear, unambiguous one-way safety instructions with minimal delay",
          "Holding democratic committee debates at each barrier speeds up urgent crowd evacuations",
          "Autocratic leadership guarantees weekend stewards receive discounted company share options",
        ],
        answerIndex: 1,
        hints: [
          "Evaluate the task context: safety-critical crowd control staffed by inexperienced temporary workers.",
        ],
        explanation:
          "**Autocratic** leadership excels when supervising **unskilled/temporary workers** or managing **safety-critical operations** where clear, rapid one-way commands prevent dangerous confusion. Avoid the classic exam misconception that autocratic leadership is always poor management regardless of context.",
      },
      {
        id: "motivation-organisation-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "A hospital plans to redesign its outpatient appointment workflow. Why is adopting a **democratic** leadership style likely to make this change more successful than imposing new rules autocratically?",
        options: [
          "It guarantees the revised workflow launches within ten minutes with zero staff meetings",
          "It removes senior directors' ultimate accountability if appointment errors occur later",
          "Frontline nurses and clerks contribute practical operational insights and feel stronger buy-in to changes they helped shape",
          "It replaces all formal hospital procedures with unstructured laissez-faire independence",
        ],
        answerIndex: 2,
        hints: [
          "Think about who actually uses the outpatient booking desk every day and how consultation affects resistance to change.",
          "Remember that democratic consultation improves decision quality and staff buy-in, even though it takes longer upfront.",
        ],
        explanation:
          "**Democratic** leadership uses **two-way communication** to capture frontline operational insights and win **employee buy-in** (**Herzberg recognition**), reducing resistance during organisational change. A common trap is claiming democratic leadership is faster than autocratic command — consultation takes more time upfront.",
      },
      {
        id: "motivation-organisation-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "A marketing agency adopts a **laissez-faire** leadership style for a team of newly recruited junior designers without setting clear project milestones. Which problem is most likely to emerge?",
        options: [
          "Poor coordination, slipping client deadlines and junior staff feeling unsupported by 'absent leadership'",
          "Excessive micromanagement and rigid stopwatch quotas alienating experienced studio directors",
          "Strict one-way downward orders eliminating all creative input from the junior design team",
          "Automatic centralisation of every daily artwork decision back to the agency's Head Office",
        ],
        answerIndex: 0,
        hints: [
          "Recall who laissez-faire leadership actually works for: experienced, self-disciplined experts with clear boundaries.",
          "What happens when *novice* hires receive near-total freedom and no milestones?",
        ],
        explanation:
          "Without self-discipline, high expertise and clear KPIs, **laissez-faire** leadership deteriorates into **collapsed coordination, missed deadlines and 'absent leadership'**. Students sometimes mistakenly equate laissez-faire with micromanagement or rigid one-way orders, which are drawbacks of autocratic control instead.",
      },
      {
        id: "motivation-organisation-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "As a cinema operator expands from 5 sites to 45 cinemas nationwide, the Board decides to **decentralise** local staff rotas and weekday snack promotions to each Cinema Manager. How does this benefit senior Head Office directors?",
        options: [
          "It allows Head Office directors to place smaller, pricier individual film-distribution contracts",
          "It ensures every cinema runs identical weekday deals regardless of local town demographics",
          "It frees senior directors from routine branch admin so they can focus on long-term corporate strategy",
          "It legally shifts final accountability for company insolvency away from the Board of Directors",
        ],
        answerIndex: 2,
        hints: [
          "Think about senior directors' limited time as a chain multiplies from 5 cinemas to 45.",
          "Separate the benefit to local Cinema Managers from the strategic benefit to Head Office executives.",
        ],
        explanation:
          "Delegating operational branch choices via **decentralisation** **frees senior directors** from routine site admin so they can focus on **long-term corporate strategy** such as expansion and financing. Never assume decentralisation removes legal Board accountability or forces identical local promotions.",
      },
      {
        id: "motivation-organisation-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "A fast-growing coffee-shop chain opens 15 new outlets run largely by newly promoted first-time store managers. Why might Head Office keep supplier contracts and pricing **centralised** initially?",
        options: [
          "To maximise duplication of administrative and accounting posts across every branch",
          "To prevent Head Office from securing purchasing economies of scale on coffee beans",
          "To ensure first-time store managers operate under a completely hands-off laissez-faire regime",
          "To stop inexperienced managers making costly pricing or supplier mistakes while protecting brand standards",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at the store managers' experience level: newly promoted first-time managers.",
          "Which advantage of centralisation protects cash flow and quality when branch managers are still learning?",
        ],
        explanation:
          "**Centralisation** prevents **inexperienced branch managers from making costly errors** on pricing or supplier deals while maintaining consistent quality and bulk-buying power. Students often overlook manager competence as a key 'it depends on' factor when evaluating centralisation versus decentralisation.",
      },
      {
        id: "motivation-organisation-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "A 90-store international bakery chain keeps **flour procurement and IT systems centralised** at Head Office, while **decentralising seasonal pastry flavours and shift rotas** to local store managers. Why does this hybrid approach work effectively?",
        options: [
          "Each decision sits where the best information lives — capturing Head Office bulk discounts alongside local customer responsiveness",
          "It avoids employment law because retail businesses must legally blend centralisation and decentralisation equally",
          "It eliminates every formal communication link between Head Office executives and local bakery teams",
          "It lets local bakery managers drop company brand standards while paying higher wholesale flour prices",
        ],
        answerIndex: 0,
        hints: [
          "Think about where the best information exists for bulk flour contracts versus street-level local pastry tastes.",
          "Recall 'Why it works' for centralisation vs decentralisation in real-world chains.",
        ],
        explanation:
          "Decision power works best where the best **information** lives: **Head Office** captures **purchasing economies of scale** on bulk flour and IT, while **local managers** tailor pastries and rotas to street-level demand. Avoid the binary trap of assuming firms must be strictly 100% centralised or 100% decentralised.",
      },
      {
        id: "motivation-organisation-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "centralisation-leadership",
        question:
          "An 8-branch florist chain lets each shop buy cut flowers locally (**decentralised**) for **£2,500 per shop per month**. Moving to a **centralised** wholesale hub would secure a **15% bulk discount**, but refrigerated hub vans would add **£3,600 per month** in total. What would be the monthly financial impact of centralising flower buying?",
        options: [
          "A net monthly saving of £3,000 for the chain",
          "A net monthly cost increase of £600, meaning decentralised buying is currently cheaper",
          "A net monthly saving of £600 because bulk purchasing always reduces total costs",
          "A net monthly cost increase of £6,600 because flower prices and van expenses both rise",
        ],
        answerIndex: 1,
        hints: [
          "Calculate total current monthly spend across all 8 shops (8 × £2,500 = £20,000), then find the 15% gross discount.",
          "Compare the gross bulk discount (£3,000) directly against the £3,600 monthly refrigerated van cost!",
        ],
        explanation:
          "Current monthly spend = {{8 * 2500 = 20000}} (£20,000). Gross 15% bulk saving = {{20000 * 0.15 = 3000}} (£3,000). Subtracting £3,600 van costs yields {{3000 - 3600 = -600}} — a **net monthly cost increase of £600**, so decentralised local buying is cheaper until the chain opens more branches. A classic trap is stopping at £3,000 or assuming bulk buying always saves net money.",
      },
      {
        id: "motivation-organisation-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "When structuring a Grade 9 **AJIM** evaluation for an Edexcel 4BS1 9-mark *Justify* or 12-mark *Evaluate* essay on leadership styles, what does the **'I'** in **AJIM** remind you to explain?",
        options: [
          "Insert extra memorised definitions of every theorist without mentioning the case study",
          "Ignore all counter-arguments so the recommendation reads as completely one-sided",
          "Invent extra financial figures not provided anywhere in the examination extract",
          "'It depends on' — explaining the key contextual factor (such as crisis urgency, staff skill or cash flow) driving success",
        ],
        answerIndex: 3,
        hints: [
          "Recall all four letters of AJIM: Answer → Justify → It depends on → Most important factor.",
          "Why does evaluating leadership style always depend on context like urgency and worker skill?",
        ],
        explanation:
          "In **AJIM**, **'I'** stands for **'It depends on'** — demonstrating Level 3 AO4 evaluation by specifying the decisive contextual contingency (such as **urgency, workforce skill, cash position or Paper 1 vs Paper 2 scale**). Writing one-sided textbook definitions without contextual contingencies caps evaluation marks.",
      },
      {
        id: "motivation-organisation-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A 40-staff care provider records an **8% absenteeism rate** across **10,000 possible working days** in a year. Every absent shift requires an external agency temp costing an extra **£65 per day** above standard wages. What is the care provider's extra **annual agency cover cost**?",
        options: ["£6,500", "£8,000", "£52,000", "£65,000"],
        answerIndex: 2,
        hints: [
          "Find the number of working days lost to absence first: 8% of 10,000 possible working days.",
          "Multiply the 800 absent days by £65 extra agency cost per day.",
        ],
        explanation:
          "Working days lost = {{10000 * 0.08 = 800}} days. Extra annual agency cover cost = {{800 * 65 = 52000}} (**£52,000**). Common calculation errors include misplacing a decimal (100 × £65 = £6,500) or using 10% instead of 8% (1,000 × £65 = £65,000).",
      },
      {
        id: "motivation-organisation-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "When a new distribution depot opens with 50 untrained recruits, the Operations Manager uses a firm **autocratic** leadership style. Eighteen months later, the same team is experienced and dependable, yet morale is dropping. What should the manager do?",
        options: [
          "Intensify autocratic surveillance and shorten rest breaks to reinforce top-down compliance",
          "Transition towards a democratic style, consulting experienced staff on workflow improvements and delegating quality checks",
          "Switch overnight to completely unstructured laissez-faire leadership with zero safety rules or targets",
          "Add three extra layers of middle supervisors to lengthen the depot's vertical chain of command",
        ],
        answerIndex: 1,
        hints: [
          "Notice what changed over 18 months: workers moved from *untrained novices* to *experienced, reliable staff*.",
          "Match experienced teams to the leadership style that unlocks frontline insight and Herzberg motivation.",
        ],
        explanation:
          "Effective leaders adapt style to **workforce skill and experience**: autocratic command suited untrained recruits on Day 1, but once staff are experienced, shifting to **democratic consultation and delegation** restores motivation and harnesses frontline ideas. Avoid the trap of treating leadership style as permanently fixed or jumping straight to rule-free laissez-faire in a warehouse.",
      },
      {
        id: "motivation-organisation-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-rewards",
        question:
          "In Edexcel IGCSE Business (4BS1), why would a **Paper 2** global bank (> 250 staff) pair competitive salaries with structured graduate promotion tracks and share options, whereas a **Paper 1** artisan bakery (< 50 staff) relies on personal praise and recipe creation?",
        options: [
          "Large PLCs have scale, formal tiers and shares to stop rival poaching, whereas cash-tight SMEs use agile low-cost intrinsic motivators",
          "Small Paper 1 businesses are legally barred from paying wages above basic physiological survival levels",
          "Large Paper 2 PLCs are prohibited from offering Herzberg motivators to graduate employees",
          "Fifteen-person artisan bakeries automatically operate taller hierarchies than 40,000-staff global banks",
        ],
        answerIndex: 0,
        hints: [
          "Compare cash budgets, legal ownership (sole trader/partnership vs PLC) and hierarchy depth on Paper 1 vs Paper 2.",
          "Check how Herzberg's theory applies differently in a 15-person bakery versus a global PLC.",
        ],
        explanation:
          "Matching motivation methods to **business scale and ownership** is core to AO2: cash-tight **Paper 1 SMEs** lean on agile, low-cost **esteem and job enrichment** (and cannot issue shares if unincorporated), whereas **Paper 2 PLCs** combine competitive hygiene pay with structured promotion tracks and share options to halt rival poaching. Giving identical generic advice on both papers loses vital application marks.",
      },
      {
        id: "motivation-organisation-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motivation-theories",
        question:
          "Compare two rival garment workshops over one week:\n\n| Workshop | Employees | Total Jackets Sewn | Weekly Wage per Worker |\n|---|---|---|---|\n| *StitchRight* | 15 | 600 | £480 |\n| *ThreadCraft* | 20 | 720 | £450 |\n\nWhich workshop achieves **higher labour productivity** and **lower average labour cost per jacket**?",
        options: [
          "*ThreadCraft* achieves higher productivity (720 jackets) and lower labour cost per jacket (£12.00)",
          "*ThreadCraft* achieves higher productivity (36 jackets/worker) because it pays lower weekly wages (£450)",
          "*StitchRight* achieves higher productivity (40 jackets/worker) and lower labour cost per jacket (£12.00 vs £12.50)",
          "Both workshops have identical labour costs per jacket because *StitchRight* pays higher weekly wages",
        ],
        answerIndex: 2,
        hints: [
          "Calculate productivity (Jackets ÷ Employees) for each workshop: 600 ÷ 15 vs 720 ÷ 20.",
          "Calculate unit labour cost (Weekly Wage ÷ Productivity per Worker): £480 ÷ 40 vs £450 ÷ 36.",
        ],
        explanation:
          "*StitchRight* produces {{600 / 15 = 40}} jackets/worker at {{480 / 40 = 12.00}} (**£12.00**/jacket), whereas *ThreadCraft* produces {{720 / 20 = 36}} jackets/worker at {{450 / 36 = 12.50}} (**£12.50**/jacket). Even though *StitchRight* pays higher weekly wages (£480 vs £450) and sews fewer total jackets (600 vs 720), its superior motivation and productivity yield a lower unit cost — exposing the trap of judging efficiency by raw total output or low wages alone.",
      },
      {
        id: "motivation-organisation-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        question:
          "Beyond higher output speed, how does a highly motivated workforce directly strengthen a business's **gross profit margin** and **customer loyalty**?",
        options: [
          "Engaged staff take pride in zero-defect work, cutting material wastage while generating word-of-mouth repeat custom",
          "Motivated employees automatically lower the central bank's national interest rate on corporate borrowing",
          "High workforce motivation lets managers abolish quality checks and ignore customer feedback entirely",
          "Engaged workers voluntarily waive contracted salaries whenever seasonal sales revenue declines",
        ],
        answerIndex: 0,
        hints: [
          "Recall the fourth measurable performance indicator of high motivation: Quality & Service.",
          "Link defect-free work to raw-material wastage (cost of sales) and customer satisfaction (repeat sales).",
        ],
        explanation:
          "Well-motivated employees take pride in **zero-defect quality and attentive service**, slashing costly **wastage** (lifting gross profit margin) and driving **word-of-mouth repeat loyalty**. Avoid distracting claims about external interest rates or abolishing quality control.",
      },
      {
        id: "motivation-organisation-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "When a business flattens its hierarchy so each line manager's **span of control widens** from 4 to 12 direct reports, which management practice becomes **essential** to prevent managerial burnout?",
        options: [
          "Intense autocratic micromanagement personally checking every routine minor task",
          "Effective delegation backed by clear training so trusted subordinates handle routine operational decisions",
          "Re-centralising every daily shift swap back up to the Chief Executive Officer at Head Office",
          "Inserting four new layers of middle supervisors to restore a long chain of command",
        ],
        answerIndex: 1,
        hints: [
          "Can one manager physically supervise 12 direct subordinates closely on every tiny task?",
          "Connect a wide span of control in a flat structure directly to trust and passing authority downward.",
        ],
        explanation:
          "A **wide span of control** makes close micromanagement physically impossible, so **delegation and trust** (supported by staff training) become essential to empower subordinates and prevent manager overload. Trying to pair wide spans with autocratic micromanagement is a classic management failure.",
      },
      {
        id: "motivation-organisation-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-rewards",
        question:
          "An insurance broker earns a basic monthly salary of **£1,700** plus **4% commission** on monthly policy sales **above £15,000**. In October, her total gross pay is **£2,300**. What were her **total monthly policy sales** in October?",
        options: ["£15,000", "£57,500", "£24,000", "£30,000"],
        answerIndex: 3,
        hints: [
          "Work backwards: first subtract her £1,700 basic salary from £2,300 to find how much commission she earned (£600).",
          "Divide £600 by 0.04 to find sales *above* the threshold (£15,000), then ADD BACK the £15,000 threshold!",
        ],
        explanation:
          "Commission earned = {{2300 - 1700 = 600}} (£600). Sales above threshold = {{600 / 0.04 = 15000}} (£15,000). Adding back the £15,000 threshold gives total October sales = {{15000 + 15000 = 30000}} (**£30,000**). Classic traps are stopping at £15,000 (forgetting to add back the threshold) or dividing all £2,300 by 0.04 (£57,500).",
      },
      {
        id: "motivation-organisation-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        question:
          "An innovative software-design firm employs skilled graduates who need rapid market adaptation and high creative autonomy. Which combination of **structure, decision locus, leadership style and motivation approach** is most internally consistent?",
        options: [
          "Flat hierarchy · Decentralised teams · Democratic leadership · Herzberg job enrichment",
          "Tall hierarchy · Centralised Head Office · Autocratic leadership · Herzberg job enrichment",
          "Flat hierarchy · Centralised micromanagement · Autocratic leadership · Laissez-faire teams",
          "Tall hierarchy · Narrow spans · One-way downward orders · Maslow self-actualisation freedom",
        ],
        answerIndex: 0,
        hints: [
          "Check every component in each quartet to make sure none contradict one another!",
          "Agile, skilled graduate teams thrive on short chains of command, local authority, two-way consultation and vertical enrichment.",
        ],
        explanation:
          "**Flat + Decentralised + Democratic + Herzberg job enrichment** forms a completely consistent empowerment model suited to skilled, fast-moving tech teams. The distractor quartets mix contradictory elements — such as pairing autocratic centralisation with job enrichment or laissez-faire freedom.",
      },
      {
        id: "motivation-organisation-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "organisational-charts",
        question:
          "Six months after **delayering** its regional training managers to cut fixed salary overheads, a national optician chain sees customer-complaint rates climb. Which hidden non-financial cost of delayering best explains this?",
        options: [
          "Removing middle tiers lengthened the chain of command between store opticians and the CEO",
          "Delayering permanently raised recurring annual middle-management salary overheads",
          "Valuable managerial coaching expertise was lost and remaining managers grew too overstretched to maintain quality",
          "Store opticians received excessive one-to-one close supervision under narrow spans of control",
        ],
        answerIndex: 2,
        hints: [
          "Look beyond Year 1 redundancy cash: what human capability left the company when regional training managers were cut?",
          "Also consider how wider spans of control affect remaining store managers' time for quality coaching.",
        ],
        explanation:
          "Delayering does not only incur one-off redundancy bills — it also causes **lost managerial expertise** and **heavier workloads** for survivors, which can erode staff coaching and service quality. Students frequently mistake delayering for lengthening the chain of command or narrowing spans, when it does the exact opposite.",
      },
      {
        id: "motivation-organisation-m6-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motivation-theories",
        question:
          "A snack-food factory already pays competitive hourly wages and provides spotless safety equipment, yet repetitive packing causes boredom and 24% annual staff turnover. How would **F.W. Taylor** and **Frederick Herzberg** differ in their recommendations?",
        options: [
          "Taylor would prescribe autonomous job enrichment, while Herzberg would enforce strict stopwatch piece-rate quotas",
          "Both Taylor and Herzberg would conclude that repainting the staff canteen guarantees lasting intrinsic effort",
          "Herzberg would argue workers respond only to extra cash, while Taylor would emphasise Maslow's social belonging tier",
          "Taylor would set measured output quotas with piece-rate pay, whereas Herzberg would enrich roles with quality-check responsibility",
        ],
        answerIndex: 3,
        hints: [
          "Match each theorist accurately: who believed workers are 'economic man' motivated primarily by piece-rate cash?",
          "Who argued that once hygiene pay and safety are met, only vertical job enrichment creates real motivation?",
        ],
        explanation:
          "**Taylor** viewed money as the primary motivator and recommended stopwatch quotas plus **piece-rate pay**, whereas **Herzberg** would note that fair wages and safety (**hygiene factors**) are already met and prescribe **job enrichment** (meaningful responsibility and recognition). A common exam mistake is reversing Taylor's extrinsic cash focus with Herzberg's intrinsic motivators.",
      },
      {
        id: "motivation-organisation-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "centralisation-leadership",
        question:
          "On an Edexcel IGCSE Business (4BS1) Paper 2 **6-mark 'Analyse'** question about a 600-employee airline introducing **empowerment** for cabin crew, a candidate writes two accurate textbook paragraphs about 'workers in a firm feeling motivated and raising output' without mentioning cabin crew, flights or passengers. What is the exam consequence?",
        options: [
          "The candidate still earns 6/6 because Edexcel 6-mark Analyse questions never require case-study application",
          "Without AO2 application to the airline context, the response is capped in the lower mark band regardless of textbook accuracy",
          "The candidate earns bonus AO4 evaluation marks for keeping theoretical definitions completely general",
          "Generic answers automatically earn full marks on 6-mark Analyse questions whenever Herzberg is named",
        ],
        answerIndex: 1,
        hints: [
          "Recall the critical Edexcel 4BS1 distinction between 3-mark Explain (NO AO2) versus 6-mark Analyse, 9-mark Justify and 12-mark Evaluate.",
          "What happens to marks when AO2 case-study application is completely missing from a 6-mark Analyse answer?",
        ],
        explanation:
          "In Edexcel 4BS1, **6-mark Analyse**, **9-mark Justify** and **12-mark Evaluate** questions explicitly assess **AO2 contextual application**: omitting the business's product, staff role and constraints caps the answer in **Level 1/2** regardless of textbook accuracy. Students often confuse 6-mark Analyse with 3-mark Explain questions, where AO2 context is not required.",
      },
    ],
  },
];
