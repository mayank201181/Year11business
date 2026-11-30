import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "business-activity-p3",
    title: "Written Paper 3 — Investigating Small Business (<50 Employees)",
    questions: [
      {
        id: "business-activity-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "business-objectives",
        question:
          "**Case Study — Copper Kettle Roasters (11 employees):** Copper Kettle Roasters supplies freshly roasted espresso beans to independent cafés in York. Its founder previously told staff simply to *'sell more coffee'*, but roasting staff often over-ordered green beans while marketing ran out of funds.\n\n**Outline** one way setting a **SMART** sales target helps Copper Kettle Roasters manage its operations. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "A quantified, time-bound target allows the founder to compare monthly sales against plan, spot variances early and align green espresso-bean purchases with York café marketing spend so neither team overspends.",
        markScheme: [
          {
            point: "Identifies a clear management benefit of SMART objectives (monitoring monthly performance, spotting variances early or aligning departmental budgets).",
            keywords: ["variances", "compare", "monthly", "align", "budgets", "benchmark"],
          },
          {
            point: "Applies explicitly to Copper Kettle Roasters' context (espresso beans, roasting, York cafés or over-ordering).",
            keywords: ["espresso", "beans", "york", "roasting", "overspends"],
          },
        ],
        commonError:
          "Defining the five letters of SMART generically without applying the benefit to espresso-bean purchasing or York café budgets (capped at 1/2!).",
        hints: [
          "Recall Edexcel's 2-mark *Outline* rule: 1 clear business point + 1 explicit link to Copper Kettle Roasters!",
          "Connect comparing monthly actuals against plan directly to stopping espresso-bean over-ordering.",
        ],
      },
      {
        id: "business-activity-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "stakeholders-conflicts",
        question:
          "**Case Study — Maple Dental Practice (16 employees):** Maple Dental Practice in Bristol plans to stay open until 21:00 three evenings a week to attract busy office commuters without hiring extra receptionists or dental nurses.\n\n**Outline** one stakeholder conflict this schedule change creates at Maple Dental Practice. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Commuter patients gain convenient evening check-ups after work, whereas existing dental nurses and receptionists face longer unsociable shifts and fatigue without extra colleagues to share the Bristol clinic workload.",
        markScheme: [
          {
            point: "Identifies a direct clash between two stakeholder groups (customers/patients gaining convenience or owners gaining fees vs employees losing work-life balance).",
            keywords: ["patients", "convenient", "nurses", "receptionists", "shifts", "fatigue"],
          },
          {
            point: "Applies directly to Maple Dental Practice's context (evening dental check-ups, commuters, dental nurses/receptionists or Bristol).",
            keywords: ["dental", "commuter", "evening", "bristol", "check-ups"],
          },
        ],
        commonError:
          "Writing 'customers are happy and workers are tired' with zero mention of evening dental appointments, commuters or dental nurses (caps at 1/2!).",
        hints: [
          "Identify which group benefits (commuter patients or practice owners) and which internal group loses out (receptionists/nurses).",
          "Include specific Bristol dental-practice context for the full 2/2 marks.",
        ],
      },
      {
        id: "business-activity-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "unincorporated-incorporated",
        question:
          "**Explain** one drawback to an entrepreneur of remaining a **sole trader** when trying to expand their business. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "A sole trader cannot issue shares to outside investors and faces unlimited personal liability for unpaid debts. This makes commercial banks view the unincorporated firm as high risk, so lenders often refuse large loans or charge steep interest rates. Consequently, the owner lacks sufficient expansion capital and may miss profitable growth opportunities.",
        markScheme: [
          {
            point: "AO1 Knowledge: Identifies a valid expansion drawback of being a sole trader (cannot issue shares / unlimited liability / limited personal finance or skills / no continuity).",
            keywords: ["issue shares", "unlimited", "personal finance", "continuity", "skills"],
          },
          {
            point: "AO3 Link 1: Explains the immediate consequence (banks perceive high lending risk, refuse big loans or demand high interest; or heavy personal stress/risk).",
            keywords: ["banks", "high risk", "interest", "lenders", "refuse"],
          },
          {
            point: "AO3 Link 2: Develops the final business impact (insufficient capital slows growth or forces the owner to miss profitable market opportunities).",
            keywords: ["capital", "growth", "opportunities", "miss", "slows"],
          },
        ],
        commonError:
          "Listing three separate undeveloped sole-trader flaws (unlimited liability, long hours, no continuity) instead of building ONE 3-step logical chain — which caps you at 1/3!",
        hints: [
          "Generic 3-mark *Explain* = 1 drawback + 2 linked cause-and-effect steps (*this means... therefore...*).",
          "Focus on inability to issue shares + unlimited liability → banks see high risk / steep rates → lacks capital to expand.",
        ],
      },
      {
        id: "business-activity-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "franchises-social-public",
        question:
          "**Explain** one disadvantage to a local entrepreneur of buying a **franchise** (acting as a **franchisee**) instead of launching an independent business. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "A franchisee must pay ongoing royalties calculated as a fixed percentage of total revenue rather than profit. This means royalties remain legally payable even during quiet trading months when local expenses already exceed sales. As a result, branch cash flow tightens sharply and operating losses deepen compared with owning an independent outlet.",
        markScheme: [
          {
            point: "AO1 Knowledge: Identifies a valid franchisee drawback (ongoing revenue royalties, high upfront fee, strict menu/pricing rules or mandatory franchisor suppliers).",
            keywords: ["royalties", "revenue", "upfront", "rules", "independence", "suppliers"],
          },
          {
            point: "AO3 Link 1: Explains the mechanism (royalties must still be paid in quiet/loss-making months, OR rules stop adapting to local tastes).",
            keywords: ["quiet", "exceed", "payable", "loss-making", "local tastes"],
          },
          {
            point: "AO3 Link 2: Connects to final financial impact (squeezes branch cash flow, deepens losses or lowers profit margins).",
            keywords: ["cash flow", "losses", "deepen", "margins", "tightens"],
          },
        ],
        commonError:
          "Writing a drawback for the *franchisor* (such as sharing profits or auditing branches) — always check `-EE` vs `-OR` before writing!",
        hints: [
          "Check the perspective: **franchisee** = local buyer paying fees and royalties!",
          "Build a 3-step chain: royalties charged on *revenue* (not profit) → still payable in quiet months → squeezes branch cash flow and worsens losses.",
        ],
      },
      {
        id: "business-activity-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sectors-and-success",
        question:
          "**Explain** why **annual net profit** is NOT a reliable metric when comparing the **size** of two businesses. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Profit measures short-term financial efficiency rather than physical scale or output capacity. A giant airline or factory with thousands of staff can record a temporary loss during a fuel-price shock or heavy reinvestment year, while a tiny specialist firm earns high profit. Therefore, comparing size requires reliable indicators such as employee headcount, revenue, capital employed or market share.",
        markScheme: [
          {
            point: "AO1 Knowledge: States that profit measures performance/efficiency rather than business scale.",
            keywords: ["efficiency", "performance", "scale", "capacity"],
          },
          {
            point: "AO3 Link 1: Explains how profit fluctuates wildly (a huge firm can suffer a temporary loss during cost shocks or heavy investment while a tiny firm earns high profit).",
            keywords: ["temporary loss", "loss", "shock", "reinvestment", "tiny"],
          },
          {
            point: "AO3 Link 2: Names valid textbook size alternatives (employees, revenue, capital employed or market share).",
            keywords: ["headcount", "employees", "revenue", "capital employed", "market share"],
          },
        ],
        commonError:
          "Saying 'profit is bad because companies hide it' instead of contrasting performance vs scale and citing valid alternatives (employees, revenue, capital employed, market share).",
        hints: [
          "Ask: if a 25,000-staff airline loses £100m in a bad fuel year, does it suddenly become a tiny business?",
          "Finish your 3-link chain by naming the valid metrics examiners accept for measuring size.",
        ],
      },
      {
        id: "business-activity-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "business-objectives",
        question:
          "**Case Study — Willow & Loom (8 employees):** Ten months ago, designer Isla left a corporate job to launch Willow & Loom, a hand-woven cashmere scarf workshop in Edinburgh. Now that boutique orders cover her monthly bills, Isla has rejected a venture-capital offer to mass-produce polyester scarves overseas.\n\n**Explain two** non-financial objectives influencing Isla's decision at Willow & Loom. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "First, Isla values personal satisfaction and creative challenge from crafting luxury hand-woven cashmere scarves in her Edinburgh workshop; switching to cheap polyester mass production would destroy the artistic passion that motivated her to leave corporate life.\n\nSecond, Isla prioritises independence and strategic control over Willow & Loom. Turning down external venture capitalists ensures outsiders cannot outvote her or force cost-cutting changes onto her 8-staff studio.",
        markScheme: [
          {
            point: "Non-financial Objective 1 identified: Personal satisfaction / creative passion / challenge (or ethical craftsmanship).",
            keywords: ["satisfaction", "challenge", "passion", "creative", "ethical"],
          },
          {
            point: "AO2 context linked to Objective 1 (cashmere scarves, hand-woven, Edinburgh, polyester mass production).",
            keywords: ["cashmere", "scarves", "edinburgh", "polyester", "artistic"],
          },
          {
            point: "Non-financial Objective 2 identified: Independence and control over business decisions.",
            keywords: ["independence", "control", "outvote", "autonomy"],
          },
          {
            point: "AO2 context linked to Objective 2 (rejecting venture capital / protecting her 8-staff studio from outside interference).",
            keywords: ["venture", "capitalists", "8-staff", "studio", "outsiders"],
          },
        ],
        commonError:
          "Giving financial security or profit as one of the two objectives — read carefully: the stem explicitly asks for **non-financial** objectives!",
        hints: [
          "Recall the syllabus non-financial objectives: *personal satisfaction & challenge*, *independence & control*, and *social/ethical impact*.",
          "Write two distinct 2-mark points, weaving in *cashmere scarves*, *Edinburgh* and *venture capital*.",
        ],
      },
      {
        id: "business-activity-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "stakeholders-conflicts",
        question:
          "**Case Study — BakeRight Wholesalers Ltd (28 employees):** BakeRight supplies artisan gluten-free loaves to 35 independent cafés in Bristol. Facing higher energy bills, directors plan to substitute cheaper synthetic preservatives into the dough and stretch invoice payments to local stoneground flour mills from 30 days to 75 days.\n\n**Explain** how this plan could trigger damaging reactions from **two external stakeholder groups** at BakeRight Wholesalers Ltd. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "First, Bristol café customers who buy premium gluten-free bread expect natural ingredients; discovering synthetic preservatives could trigger negative online reviews, boycotts and café buyers switching to rival local bakeries, slashing BakeRight's wholesale orders.\n\nSecond, stoneground flour-mill suppliers depend on prompt 30-day cash receipts to manage working capital. Being forced to wait 75 days may lead the mills to withdraw trade credit, demand cash on delivery or prioritise faster-paying competitors, halting BakeRight's flour deliveries.",
        markScheme: [
          {
            point: "External Group 1 identified: Customers (Bristol cafés / consumers) reacting to lower quality / synthetic preservatives.",
            keywords: ["customers", "café", "boycotts", "reviews", "switching"],
          },
          {
            point: "Context & impact for Group 1: Switching to rival bakeries / falling gluten-free wholesale orders.",
            keywords: ["gluten-free", "preservatives", "wholesale", "bristol", "rival"],
          },
          {
            point: "External Group 2 identified: Suppliers (local flour mills) harmed by 75-day delayed payment / tight working capital.",
            keywords: ["suppliers", "mills", "working capital", "75", "30-day"],
          },
          {
            point: "Context & impact for Group 2: Refusing trade credit, demanding cash on delivery, raising prices or halting flour supplies.",
            keywords: ["withdraw", "trade credit", "cash on delivery", "prioritise", "flour"],
          },
        ],
        commonError:
          "Writing about BakeRight's employees or shareholders — the stem strictly specifies **external** stakeholder groups (customers and suppliers)!",
        hints: [
          "Check the constraint: both groups MUST be **external** stakeholders (e.g. café customers + local flour-mill suppliers).",
          "Show not just *why* each group is unhappy, but the exact *action* they can take against BakeRight.",
        ],
      },
      {
        id: "business-activity-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "unincorporated-incorporated",
        question:
          "**Case Study — Peak Physio Partnership (14 employees):** Three physiotherapists operate an unincorporated sports-injury clinic in Sheffield without a Deed of Partnership. They want to buy £70,000 of specialist hydrotherapy pools and bring in a fourth private investor, while safeguarding their personal homes from potential patient-injury lawsuits.\n\n**Analyse** two benefits to the physiotherapists of converting Peak Physio into a **Private Limited Company (`Ltd`)**. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, incorporating as Peak Physio Ltd establishes a separate corporate legal identity granting the three clinicians limited liability. If an expensive patient-injury claim exceeds insurance cover and forces the Sheffield clinic into liquidation, creditors can only seize company assets such as treatment tables and hydrotherapy tanks rather than the founders' personal houses. Consequently, each physiotherapist caps their financial downside strictly at their invested share capital and avoids the harsh joint unlimited liability of an ordinary partnership.\n\nSecond, converting to an Ltd enables the clinic to sell a minority equity stake privately to the fourth investor to fund the £70,000 hydrotherapy pool without taking high-interest bank debt. Because private limited shares require existing board approval before transfer, outsiders cannot mount a hostile takeover, allowing the three Sheffield clinicians to retain majority voting control while also gaining perpetual business continuity if one co-founder retires.",
        markScheme: [
          {
            point: "Benefit 1 identified: Separate legal identity and limited liability replacing joint unlimited partnership liability.",
            keywords: ["limited liability", "separate", "legal identity", "joint"],
          },
          {
            point: "AO2 context in Strand 1: Patient-injury lawsuits, Sheffield sports clinic, personal houses protected.",
            keywords: ["patient-injury", "sheffield", "houses", "clinicians", "liquidation"],
          },
          {
            point: "Developed chain 1: Personal loss capped at invested share capital so only corporate clinic assets face creditors.",
            keywords: ["capped", "share capital", "corporate", "downside"],
          },
          {
            point: "Benefit 2 identified: Raising private share equity (and/or board control over share sales + perpetual continuity).",
            keywords: ["minority", "equity", "private", "continuity", "board approval"],
          },
          {
            point: "AO2 context in Strand 2: Fourth investor funding the £70,000 hydrotherapy equipment without steep bank loan interest.",
            keywords: ["70,000", "hydrotherapy", "fourth", "interest", "debt"],
          },
          {
            point: "Developed chain 2: Blocks hostile outsiders while keeping majority voting control among the founders.",
            keywords: ["hostile", "majority", "voting", "control"],
          },
        ],
        commonError:
          "Recommending a Stock Exchange PLC flotation for a 14-staff Sheffield clinic, or writing generic `Ltd` facts with zero mention of the £70,000 hydrotherapy pool or clinical claims.",
        hints: [
          "6-mark *Analyse* = **2 separate, fully developed chains in context** (no counter-arguments needed!).",
          "Chain 1: Limited liability + separate legal identity → protects personal houses against Sheffield patient-injury lawsuits.",
          "Chain 2: Private share issue to the fourth investor → raises £70,000 for hydrotherapy pools interest-free while board approval blocks outsiders.",
        ],
      },
      {
        id: "business-activity-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sectors-and-success",
        question:
          "**Case Study — ThreadBox Apparel (6 employees):** Founder Kai launched ThreadBox, an online streetwear start-up in Manchester, ten months ago with £15,000 of savings. Wholesale hoodie orders from independent boutiques tripled over the past quarter on 60-day credit invoices, yet Kai spent nearly all his remaining cash printing bulk hoodies upfront and committed to a £3,000-per-month city-centre studio lease.\n\n**Analyse** two internal reasons why ThreadBox Apparel faces a high risk of failure despite booming orders. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, ThreadBox is suffering severe cash-flow strain from overtrading as wholesale hoodie orders tripled far faster than its working capital can support. Kai pays screen-printers and fabric suppliers immediately in cash while waiting 60 days for independent boutiques to settle invoices. This timing mismatch creates an acute liquidity gap where ThreadBox may become insolvent and unable to pay Manchester staff wages even while showing healthy paper profits.\n\nSecond, Kai demonstrates management inexperience and weak fixed-cost control by locking a 10-month-old online brand into a £3,000-per-month city-centre studio lease on top of a thin £15,000 capital buffer. Committing £36,000 a year to prime rent strips away the low-overhead advantage of e-commerce, exhausting start-up cash reserves rapidly if even one major boutique pays late or cancels a streetwear delivery.",
        markScheme: [
          {
            point: "Internal Cause 1 identified: Overtrading / poor cash-flow management despite strong paper sales.",
            keywords: ["overtrading", "cash-flow", "working capital", "liquidity"],
          },
          {
            point: "AO2 context in Strand 1: Tripled hoodie orders, 60-day boutique invoices vs upfront printing/fabric cash payments.",
            keywords: ["hoodie", "60", "boutiques", "invoices", "screen-printers"],
          },
          {
            point: "Developed chain 1: Timing gap causes cash-flow insolvency / inability to pay immediate wages despite paper profits.",
            keywords: ["mismatch", "insolvent", "paper profits", "wages"],
          },
          {
            point: "Internal Cause 2 identified: Poor cost control / management inexperience / under-capitalisation.",
            keywords: ["inexperience", "fixed-cost", "buffer", "cost control", "reserves"],
          },
          {
            point: "AO2 context in Strand 2: £3,000/month Manchester studio lease draining the £15,000 start-up savings of an online brand.",
            keywords: ["3,000", "15,000", "lease", "manchester", "e-commerce"],
          },
          {
            point: "Developed chain 2: High fixed rent erodes low-overhead e-commerce resilience so one late customer forces closure.",
            keywords: ["fixed rent", "low-overhead", "exhausting", "cancels"],
          },
        ],
        commonError:
          "Blaming external causes (recession or interest rates) when the stem asks strictly for **internal** causes, or claiming ThreadBox has 'low sales' when orders actually tripled!",
        hints: [
          "Read carefully: we need **two INTERNAL causes of failure** — and remember orders *tripled*, so lack of demand is NOT the cause!",
          "Chain 1: **Overtrading / cash-flow insolvency** (paying upfront for hoodies while waiting 60 days on boutique invoices).",
          "Chain 2: **Under-capitalisation & poor cost control** (£3,000/month city lease burning through £15,000 savings).",
        ],
      },
      {
        id: "business-activity-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "franchises-social-public",
        question:
          "**Case Study — ReCycle Kitchen (19 employees):** Founder Mei operates ReCycle Kitchen in Cardiff as a commercial **social enterprise**, turning surplus supermarket vegetables into affordable lunches while reinvesting 75% of profits into chef apprenticeships for unemployed youth. Last year it earned £240,000 revenue and £28,000 net surplus. A national chain offers to convert the café into a **`FreshWrap` franchise** (forecast £380,000 revenue, 9% revenue royalty, mandatory centrally supplied fillings).\n\n**Justify** whether Mei should convert ReCycle Kitchen into a **`FreshWrap` franchisee** rather than remaining an independent **social enterprise**. *(6 marks — shortened practice; in the 4BS1 exam a Justify question carries 9 marks)*",
        marks: 6,
        modelAnswer:
          "Becoming a FreshWrap franchisee could boost Cardiff revenue sharply from £240,000 to £380,000 thanks to recognised national branding and marketing. Higher customer volume and proven operational systems could improve financial security and reduce the risk of cash-flow failure if local food inflation worsens.\n\nHowever, converting destroys ReCycle Kitchen's core social and environmental mission. Paying a 9% revenue royalty (£34,200 annually!) immediately absorbs a massive slice of turnover even during slow months, while mandatory centrally supplied fillings prevent Mei from rescuing surplus supermarket vegetables. Furthermore, strict franchisor rules would remove her independence to train disadvantaged youth apprentices and risk alienating loyal ethical Cardiff diners.\n\nOverall, Mei should **reject** the FreshWrap franchise and remain an independent social enterprise (**AJIM**), because the café is already commercially solvent with a £28,000 annual surplus while achieving its primary social objective. **It depends on** whether ReCycle Kitchen's surplus stays positive against rising Cardiff rent: only if chronic losses threatened closure and all 19 jobs would switching to a commercial model make financial sense.",
        markScheme: [
          {
            point: "Case FOR Franchisee route: National brand pull / proven model lifting sales toward £380,000 and aiding financial security.",
            keywords: ["brand", "380,000", "marketing", "proven", "security"],
          },
          {
            point: "Quantitative & AO2 context woven throughout (Cardiff, £240,000, £28,000 surplus, 9% royalty = £34,200, surplus vegetables, youth apprentices).",
            keywords: ["cardiff", "34,200", "28,000", "vegetables", "apprentices"],
          },
          {
            point: "Case AGAINST Franchisee route: 9% revenue royalty squeezes profit + mandatory central fillings & rules destroy social/environmental mission and independence.",
            keywords: ["royalty", "mandatory", "mission", "independence", "alienating"],
          },
          {
            point: "Maintains strict FRANCHISEE vs SOCIAL ENTERPRISE accuracy (acknowledges social enterprise already trades commercially).",
            keywords: ["franchisee", "solvent", "social enterprise", "commercially"],
          },
          {
            point: "Decisive AJIM verdict choosing to stay a social enterprise (no fence-sitting).",
            keywords: ["overall", "reject", "remain"],
          },
          {
            point: "Contextual 'It depends on' contingency (e.g. whether rising Cardiff rent turns the £28,000 surplus into unsustainable losses threatening all 19 jobs).",
            keywords: ["it depends on", "losses", "19", "rent"],
          },
        ],
        commonError:
          "Treating ReCycle Kitchen as a non-trading charity reliant on donations (it earns £240,000 commercial revenue!) or calculating the 9% royalty on profit rather than £380,000 revenue (£34,200).",
        hints: [
          "Calculate the 9% revenue royalty on £380,000 first: 9% × £380,000 = **£34,200 per year**!",
          "Weigh FreshWrap's higher brand-driven turnover against losing surplus-veg sourcing, youth apprenticeships and £34,200 in royalties.",
          "Conclude using **AJIM**: make a clear recommendation plus an *'It depends on...'* condition tied to Cardiff solvency.",
        ],
      },
    ],
  },
  {
    id: "business-activity-p4",
    title: "Written Paper 4 — Investigating Large Business (>250 Employees)",
    questions: [
      {
        id: "business-activity-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "business-objectives",
        question:
          "**Case Study — NovaAir Plc (6,200 employees):** Following a sudden 35% surge in aviation jet-fuel prices and rising borrowing rates, NovaAir Plc cancels orders for ten new passenger aircraft and introduces strict route cost controls.\n\n**Outline** one reason why NovaAir Plc's primary business objective has shifted. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "An external macroeconomic shock from 35% costlier jet fuel and steeper debt interest squeezes airline profit margins, forcing NovaAir Plc to pause fleet expansion and revert temporarily to cost control and cash survival.",
        markScheme: [
          {
            point: "Identifies the shift from growth/expansion back to survival and cost control driven by an external economic shock.",
            keywords: ["external", "shock", "expansion", "survival", "cost control", "revert"],
          },
          {
            point: "Applies explicitly to NovaAir Plc's context (35% jet fuel, borrowing/interest rates, cancelled aircraft or airline margins).",
            keywords: ["jet fuel", "35%", "airline", "fleet", "interest"],
          },
        ],
        commonError:
          "Saying 'objectives change because markets change' without naming NovaAir's 35% jet-fuel surge or fleet cancellation (caps at 1/2!).",
        hints: [
          "Contrast what NovaAir was doing before (ordering 10 new jets = expansion) with what it is doing now (cutting route costs = survival/cost control).",
          "Quote NovaAir's specific context (*35% jet fuel*, *fleet*) for full 2/2 marks.",
        ],
      },
      {
        id: "business-activity-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "unincorporated-incorporated",
        question:
          "**Case Study — ApexPharma Plc (5,200 employees):** A rival multinational pharmaceutical giant quietly buys 54% of ApexPharma Plc's shares on the London Stock Exchange despite public opposition from ApexPharma's founding directors.\n\n**Outline** why ApexPharma's directors cannot legally block this **hostile takeover**. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Because PLC shares trade freely on the London Stock Exchange without board permission, accumulating 54% gives the pharmaceutical rival over 50% majority voting control to outvote the founding directors at an AGM.",
        markScheme: [
          {
            point: "Explains that PLC shares are freely traded on a stock exchange without board approval AND >50% grants majority voting control.",
            keywords: ["freely", "permission", "50%", "majority", "voting", "outvote"],
          },
          {
            point: "Applies directly to ApexPharma Plc's context (London Stock Exchange, 54% stake, pharmaceutical rival or founding directors).",
            keywords: ["54%", "london stock exchange", "pharmaceutical", "agm"],
          },
        ],
        commonError:
          "Saying 'the rival bought 100% of the company' or forgetting to explain WHY crossing the >50% threshold hands over legal control.",
        hints: [
          "Focus on two legal facts about a `Plc`: shares trade freely without board veto + crossing >50% (here 54%) secures voting control.",
          "Include ApexPharma's *54%* pharmaceutical context for the second mark.",
        ],
      },
      {
        id: "business-activity-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "unincorporated-incorporated",
        question:
          "**Explain** one disadvantage to the founding directors of a large company when it converts from a Private Limited Company (`Ltd`) to a **Public Limited Company (`Plc`)** via an IPO. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Floating as a Plc creates a divorce between ownership and control as millions of external institutional investors buy freely traded shares. These outside shareholders frequently demand rising short-term dividends rather than patient multi-year reinvestment, while any rival acquiring over 50% of shares can launch a hostile takeover. Consequently, the original founders risk being outvoted or removed from running the business they built.",
        markScheme: [
          {
            point: "AO1 Knowledge: Identifies a valid `Ltd → Plc` drawback (divorce of ownership & control, hostile takeover risk, short-term dividend pressure, heavy IPO fees or full public disclosure).",
            keywords: ["divorce", "hostile takeover", "short-term", "dividends", "underwriting", "disclosure"],
          },
          {
            point: "AO3 Link 1: Explains the mechanism (freely traded stock-exchange shares allow external institutions to pressure directors or rivals to cross 50%).",
            keywords: ["institutional", "freely", "50%", "pressure", "reinvestment"],
          },
          {
            point: "AO3 Link 2: Develops the impact on founding directors (loss of strategic control, being outvoted or replaced from the board).",
            keywords: ["outvoted", "removed", "control", "replaced"],
          },
        ],
        commonError:
          "Claiming a disadvantage is 'losing limited liability' — BOTH `Ltd` and `Plc` have limited liability!",
        hints: [
          "Remember: NEVER mention limited liability as a difference between `Ltd` and `Plc` — both have it!",
          "Chain 3 steps: IPO sells shares to outside institutions → divorce of ownership & control / >50% takeover threat → founders lose control or face short-term dividend pressure.",
        ],
      },
      {
        id: "business-activity-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "stakeholders-conflicts",
        question:
          "**Explain** how awarding a fair pay rise to employees at a large business can conflict with shareholders' objectives in the **short run** yet **align** with shareholder interests in the **long run**. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "In the short run, raising wages directly increases operating expenses, which lowers immediate operating profit and cuts funds available for shareholder dividends. However, better pay boosts staff motivation and sharply reduces labour turnover, saving repeated recruitment and retraining bills over time. Higher productivity and superior customer service then lift repeat sales, growing sustainable long-run shareholder value.",
        markScheme: [
          {
            point: "Short-run conflict explained: Higher wages raise operating expenses, reducing immediate profit and dividends.",
            keywords: ["short run", "expenses", "immediate", "dividends"],
          },
          {
            point: "Transmission mechanism: Fair pay lifts employee motivation and cuts labour turnover / recruitment costs (or boosts productivity).",
            keywords: ["motivation", "turnover", "recruitment", "productivity"],
          },
          {
            point: "Long-run alignment concluded: Stronger customer service and lower hiring waste grow long-term profits and shareholder value.",
            keywords: ["long-run", "repeat", "sustainable", "value"],
          },
        ],
        commonError:
          "Writing ONLY about the short-run cost hit without explaining the productivity/turnover channel that aligns stakeholders in the long run.",
        hints: [
          "Use a clear two-time-frame structure: Short run (higher wage bill → lower immediate dividends) vs Long run.",
          "Explain HOW motivated workers repay the pay rise: lower staff turnover, lower recruitment waste and better customer service!",
        ],
      },
      {
        id: "business-activity-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sectors-and-success",
        question:
          "**Explain** why **de-industrialisation** typically occurs alongside rapid **tertiary-sector** expansion as a country becomes highly developed. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "As a developed economy grows richer, household spending on basic food and physical manufactured items saturates while demand for healthcare, finance, software, travel and leisure rises much faster than GDP. Simultaneously, factory automation and cheaper overseas manufacturing reduce domestic industrial employment share. Labour and capital therefore migrate out of secondary plants into higher-value tertiary services, pushing services above 75% of national output.",
        markScheme: [
          {
            point: "Demand-side driver: Rising household incomes saturate basic goods and fuel faster demand for services (healthcare, finance, IT, travel).",
            keywords: ["incomes", "saturates", "healthcare", "finance", "travel", "software"],
          },
          {
            point: "Supply-side / secondary decline driver: Factory automation or lower-cost overseas competition shrinks domestic manufacturing employment share.",
            keywords: ["automation", "overseas", "manufacturing", "industrial"],
          },
          {
            point: "Structural outcome: Workers and investment shift into tertiary services, which dominate developed-economy GDP (often 75%+).",
            keywords: ["migrate", "shift", "tertiary", "75%"],
          },
        ],
        commonError:
          "Claiming de-industrialisation means a developed country produces zero manufactured goods — factory dollar output can still grow through automation even while its *percentage share* of GDP declines!",
        hints: [
          "Recall the 'Why it works' mechanism: what do wealthier households spend extra income on once basic food and appliances are covered?",
          "Link rising service demand + factory automation/overseas shifts → labour moves from secondary to tertiary (75%+ of GDP).",
        ],
      },
      {
        id: "business-activity-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "sectors-and-success",
        question:
          "**Case Study — GlobalBrew Plc (4,500 employees):** GlobalBrew Plc owns coffee plantations in Colombia, automated bean-roasting factories in Belgium, and 600 high-street coffee shops across Europe.\n\n**Explain** how **interdependence** across all three economic sectors affects GlobalBrew Plc if severe flooding destroys 40% of its Colombian harvest. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "GlobalBrew Plc is vertically integrated across primary farming (Colombian plantations), secondary manufacturing (Belgian roasting plants) and tertiary retail (600 European cafés), meaning every stage relies on the previous link in the chain of production. Losing 40% of primary green-bean supply immediately leaves Belgium's automated roasters operating below capacity, forcing GlobalBrew to buy expensive replacement beans on world markets.\n\nHigher secondary roasting unit costs then ripple downstream into the tertiary sector: the 600 European cafés face either coffee shortages or steep menu price increases, risking lost commuter footfall and squeezed corporate profit margins.",
        markScheme: [
          {
            point: "Correctly maps GlobalBrew's three operations to primary (plantations), secondary (roasting factories) and tertiary (600 cafés).",
            keywords: ["primary", "secondary", "tertiary", "chain of production"],
          },
          {
            point: "Traces Primary → Secondary impact: 40% Colombian bean shortfall leaves Belgian roasters under-utilised or paying steeper spot prices.",
            keywords: ["belgium", "belgian", "roasters", "capacity", "replacement"],
          },
          {
            point: "Traces Secondary → Tertiary impact: Higher roasted-bean costs or shortages hit the 600 European cafés.",
            keywords: ["600", "european", "shortages", "menu", "downstream"],
          },
          {
            point: "Links to commercial consequence: Higher latte prices or empty shelves cut commuter footfall and squeeze GlobalBrew Plc's margins.",
            keywords: ["footfall", "margins", "squeezed", "commuter"],
          },
        ],
        commonError:
          "Classifying bean roasting as primary or coffee shops as secondary, or only describing farm losses without tracing the ripple through Belgium's factories into European cafés.",
        hints: [
          "Label all three sectors explicitly: Colombian farms (**primary**) → Belgian roasting factories (**secondary**) → 600 European shops (**tertiary**).",
          "Trace the domino effect step by step from the 40% flood loss to factory costs and retail coffee prices.",
        ],
      },
      {
        id: "business-activity-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "franchises-social-public",
        question:
          "**Case Study — VoltDrive Plc & SinoCell Corp (12,000 employees):** European carmaker VoltDrive Plc and Chinese battery specialist SinoCell Corp are negotiating a 50:50 **joint venture** to manufacture solid-state electric-vehicle batteries in Poland.\n\n**Explain two** potential drawbacks to VoltDrive Plc of using a **joint venture** rather than building the Polish battery factory alone. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "First, combining a European carmaker with a Chinese battery producer under a 50:50 split risks clashing corporate cultures and slow decision-making. Disagreements over factory quality standards, Polish staffing or how to divide future battery profits can cause deadlock because neither parent holds an outright majority.\n\nSecond, VoltDrive Plc must share future battery profits equally with SinoCell Corp rather than keeping 100% of returns, and collaborating closely risks leaking proprietary electric-vehicle software or chassis secrets to a partner that could later supply rival automakers.",
        markScheme: [
          {
            point: "Drawback 1 identified: Cultural / management clashes and slow decision-making or 50:50 voting deadlock.",
            keywords: ["cultures", "clashing", "deadlock", "disagreements", "slow"],
          },
          {
            point: "AO2 context linked to Drawback 1 (European carmaker vs Chinese battery partner, Polish factory, 50:50 split).",
            keywords: ["polish", "european", "chinese", "50:50", "battery"],
          },
          {
            point: "Drawback 2 identified: Sharing potential profits AND/OR risk of leaking proprietary technology/trade secrets.",
            keywords: ["profits", "share", "proprietary", "leaking", "secrets"],
          },
          {
            point: "AO2 context linked to Drawback 2 (giving up half of solid-state EV battery returns or exposing EV designs to a rival supplier).",
            keywords: ["solid-state", "software", "automakers", "rival", "equally"],
          },
        ],
        commonError:
          "Confusing a joint venture with a full merger (claiming VoltDrive loses its entire brand) or writing *advantages* instead of *drawbacks*.",
        hints: [
          "Notice the 50:50 ownership split between two companies from different business cultures — what happens when they disagree?",
          "Think about both profit sharing and sharing confidential electric-vehicle engineering secrets.",
        ],
      },
      {
        id: "business-activity-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "business-objectives",
        question:
          "**Case Study — CloudMart Plc (9,500 employees):** CloudMart Plc is a large UK online electronics retailer locked in fierce competition with two global giants. Its board sets a SMART objective to expand UK laptop **market share** from **11% to 16% within 18 months** by cutting laptop retail prices by 15%.\n\n**Analyse** one benefit and one drawback to CloudMart Plc of pursuing this aggressive **market-share** objective. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "A major benefit of growing market share from 11% to 16% within 18 months is stronger purchasing economies of scale and bargaining power over overseas laptop manufacturers. Ordering vastly higher laptop volumes lets CloudMart Plc negotiate lower wholesale unit prices and priority stock allocations ahead of seasonal peaks, strengthening long-term competitiveness against its two global rivals.\n\nHowever, slashing laptop prices by 15% immediately compresses contribution per unit on every machine sold. If CloudMart's giant rivals match the 15% discount in a retaliatory price war, volume may fail to offset thinner margins — slashing operating profit and triggering angry pension-fund shareholders at CloudMart Plc to protest falling dividends.",
        markScheme: [
          {
            point: "Benefit identified: Greater bargaining power over suppliers and purchasing economies of scale from larger sales volume.",
            keywords: ["bargaining power", "economies of scale", "wholesale", "volumes"],
          },
          {
            point: "AO2 context in Benefit strand: Expanding from 11% to 16% in 18 months on UK online laptops against two global rivals.",
            keywords: ["11%", "16%", "18 months", "laptop", "rivals"],
          },
          {
            point: "Developed Benefit chain: Lower wholesale unit cost / priority stock strengthens long-run competitive position.",
            keywords: ["priority", "unit prices", "competitiveness", "negotiate"],
          },
          {
            point: "Drawback identified: Heavy price cuts erode unit contribution and short-run profitability (or trigger a retaliatory price war).",
            keywords: ["contribution", "price war", "margins", "compresses"],
          },
          {
            point: "AO2 context in Drawback strand: Cutting laptop prices by 15% while giant rivals retaliate.",
            keywords: ["15%", "discount", "retaliatory", "match"],
          },
          {
            point: "Developed Drawback chain: Falling operating profit threatens shareholder dividends at CloudMart Plc.",
            keywords: ["operating profit", "shareholders", "dividends", "pension-fund"],
          },
        ],
        commonError:
          "Assuming higher market share automatically raises total profit — remember a 15% price cut can crush unit contribution and spark a rival price war!",
        hints: [
          "Structure cleanly into 2 developed contextual paragraphs: Paragraph 1 = Benefit; Paragraph 2 = Drawback.",
          "Benefit chain: 11% → 16% share → bulk orders → stronger bargaining power over laptop suppliers.",
          "Drawback chain: 15% price cut → lower contribution per laptop + rival retaliation → falling operating profit & unhappy PLC shareholders.",
        ],
      },
      {
        id: "business-activity-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "stakeholders-conflicts",
        question:
          "**Case Study — Atlas Steel Plc (3,800 employees):** Atlas Steel Plc operates a 50-year-old coal blast furnace in South Wales. To cut carbon emissions by 70% and avoid escalating government carbon fines, directors plan a £180 million investment into modern electric arc furnaces — which will cut 900 steelworker jobs and suspend shareholder dividends for two years.\n\n**Justify** whether Atlas Steel Plc should go ahead with its electric-furnace plan, weighing its effects on **internal and external stakeholders** across the short run and long run. *(6 marks — shortened practice; in the 4BS1 exam a Justify question carries 9 marks)*",
        marks: 6,
        modelAnswer:
          "In the short run, the £180 million upgrade creates fierce conflict for internal stakeholders: 900 Welsh steelworkers lose job security (risking trade-union strikes), while institutional shareholders suffer two years of zero dividends as cash funds new electric arc equipment. Local South Wales town shops also lose spending power from redundant workers.\n\nConversely, external stakeholders gain substantially: central government achieves national decarbonisation goals without imposing carbon fines, while nearby residents enjoy cleaner air from a 70% drop in coal emissions. In the long run, lower energy waste and exemption from future carbon penalties can restore profitability, securing the remaining 2,900 skilled jobs and rebuilding shareholder share-price growth.\n\nOverall, the electric-furnace transition is strategically essential despite painful short-run clashes (**AJIM**), because keeping a 50-year-old coal furnace risks crippling government fines that would eventually destroy all 3,800 jobs. **It depends on** whether Atlas Steel secures government green subsidies and retrains affected workers into electrical maintenance, softening short-run union opposition and dividend strain.",
        markScheme: [
          {
            point: "Short-run internal stakeholder conflict: 900 steelworkers face redundancy/strikes AND shareholders lose two years of dividends.",
            keywords: ["900", "redundancy", "redundant", "strikes", "dividends", "zero"],
          },
          {
            point: "External stakeholder positive impact: Government meets climate targets (avoiding carbon fines) and local community breathes cleaner air (70% lower emissions).",
            keywords: ["government", "cleaner air", "70%", "residents", "decarbonisation"],
          },
          {
            point: "Rich AO2 context woven throughout (South Wales, £180m, coal blast furnace, electric arc, 2,900 remaining jobs).",
            keywords: ["wales", "180 million", "coal", "electric arc", "2,900"],
          },
          {
            point: "Long-run alignment analysis: Avoiding escalating carbon penalties restores profits, protects remaining 2,900 jobs and lifts long-run shareholder value.",
            keywords: ["long run", "penalties", "profitability", "share-price", "remaining"],
          },
          {
            point: "Clear AJIM verdict judging why long-run survival outweighs short-run stakeholder conflict.",
            keywords: ["overall", "essential", "crippling", "3,800"],
          },
          {
            point: "'It depends on' contingency (e.g. winning government green grants/subsidies or retraining staff to reduce strike disruption).",
            keywords: ["it depends on", "subsidies", "retrains", "union"],
          },
        ],
        commonError:
          "Discussing only internal stakeholders (workers/shareholders) or ignoring the short-run vs long-run shift required by the prompt.",
        hints: [
          "Cover BOTH **internal** (900 redundant workers + shareholders losing 2 years of dividends) AND **external** (government + Welsh residents).",
          "Show how short-run pain transforms into long-run alignment (saving the remaining 2,900 jobs + avoiding carbon fines).",
          "Close with **AJIM** including a specific *'It depends on...'* factor like government green grants or staff retraining!",
        ],
      },
      {
        id: "business-activity-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "franchises-social-public",
        question:
          "**Case Study — AquaFlow Public Water Authority (5,400 employees):** AquaFlow is a state-owned **public corporation** supplying clean drinking water to 4 million households. Lack of competition has contributed to slow bureaucratic decision-making and a £320 million pipe-leak repair backlog funded by taxpayers. Ministers propose **privatising** AquaFlow via a Stock Exchange IPO as `AquaFlow Plc`.\n\n**Evaluate** whether the government should **privatise** AquaFlow into a **`Plc`** rather than retaining it as a **public corporation**. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Privatising AquaFlow via an IPO raises immediate treasury revenue for the government and unlocks huge private institutional share capital to tackle the £320 million pipe-leak backlog without raising household taxes. Shifting into the private sector also injects a profit motive and shareholder accountability, incentivising directors to cut bureaucratic waste and upgrade water-treatment efficiency faster.\n\nHowever, clean drinking water is an essential natural monopoly where the 4 million households cannot switch to a rival pipe network. Once owned by private shareholders chasing high annual dividends, `AquaFlow Plc` may hike household water bills sharply, cut unprofitable rural pipe maintenance or load the utility with debt rather than reinvesting in long-term reservoirs — directly harming low-income families.\n\nOverall, the government should **retain** AquaFlow as a reformed public corporation rather than full privatisation (**AJIM**), because natural monopolies lack genuine competition to stop private shareholders exploiting 4 million captive households. **It depends on** the strength of independent price and leak-penalty regulation: privatisation could only succeed if a tough regulator strictly capped water bills and banned dividend payouts until the £320 million leak backlog is fixed.",
        markScheme: [
          {
            point: "Case FOR Privatisation: Raises private IPO capital for the £320m leak backlog, cuts taxpayer burden and introduces efficiency/profit incentives against bureaucracy.",
            keywords: ["ipo", "320 million", "bureaucratic", "efficiency", "profit motive", "taxpayer"],
          },
          {
            point: "Rich AO2 context throughout (4 million households, drinking water, pipe-leak backlog, rural maintenance, 5,400 staff).",
            keywords: ["4 million", "water", "pipe", "rural", "households"],
          },
          {
            point: "Case AGAINST Privatisation: Natural monopoly means captive consumers cannot switch, risking higher bills, rural service cuts or short-term dividend extraction.",
            keywords: ["monopoly", "switch", "bills", "dividends", "captive"],
          },
          {
            point: "Distinguishes public sector (public corporation universal service aim) cleanly from private sector (`Plc` shareholder profit aim).",
            keywords: ["private sector", "public corporation", "shareholders", "essential"],
          },
          {
            point: "Decisive AJIM verdict taking a clear stance (no 50/50 fence-sitting).",
            keywords: ["overall", "retain", "rather than"],
          },
          {
            point: "High-level 'It depends on' condition (strict independent regulator capping bills and tying dividends to leak-repair targets).",
            keywords: ["it depends on", "regulator", "capped", "banned"],
          },
        ],
        commonError:
          "Confusing `AquaFlow Plc` with the public sector because of the word *Public* — privatisation explicitly moves AquaFlow FROM the public sector INTO the private sector!",
        hints: [
          "Weigh private IPO capital + cutting bureaucracy against natural monopoly risks (higher water bills, rural cuts, dividends before repairs).",
          "Remember: households cannot switch water-pipe suppliers like they switch coffee shops!",
          "Deliver a firm **AJIM** verdict plus an *'It depends on...'* regulatory condition!",
        ],
      },
    ],
  },
];
