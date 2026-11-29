import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "motivation-organisation-p3",
    title: "Written Paper 3 — Motivation Theories, Financial & Non-Financial Rewards",
    questions: [
      {
        id: "motivation-organisation-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "motivation-theories",
        marks: 2,
        question:
          "**Case Context:** *Harbour Bakehouse* is a 12-staff coastal artisan bakery whose bakers already earn a fair living wage and hold permanent contracts. **Outline one** way *Harbour Bakehouse* could satisfy its bakers' **esteem needs** under Maslow's Hierarchy of Needs. *(2 marks — AO1 + AO2)*",
        modelAnswer:
          "Harbour Bakehouse could introduce public recognition and status awards by featuring a monthly 'Head Baker's Signature Loaf' board crediting the baker who invented each seasonal sourdough recipe.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies an esteem-tier method such as public recognition, praise, status awards or merit job titles.",
            keywords: ["recognition", "praise", "status", "award", "title", "promotion"],
          },
          {
            point:
              "AO2 (1m): Applies the method concretely to the artisan bakery and its bakers (e.g. crediting a signature sourdough loaf or naming Baker of the Month).",
            keywords: ["sourdough", "loaf", "recipe", "board", "seasonal", "bakery"],
          },
        ],
        hints: [
          "Esteem needs sit at Tier 4 of Maslow's pyramid (recognition, praise, status, promotion) — remember to anchor your idea in *Harbour Bakehouse*'s baking context!",
        ],
        commonError:
          "Suggesting higher basic wages or safer ovens (which target Maslow's Physiological or Safety tiers rather than Esteem) or omitting bakery application (scoring 0 for AO2).",
      },
      {
        id: "motivation-organisation-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "financial-rewards",
        marks: 2,
        question:
          "**Case Context:** *GreenPaws* is a small **sole trader** dog-grooming parlour employing 5 groomers. **Outline one** suitable **fringe benefit** *GreenPaws* could offer to improve staff retention. *(2 marks — AO1 + AO2)*",
        modelAnswer:
          "GreenPaws could provide non-cash staff discounts and complimentary grooming perks, allowing its five employees to book free trims and purchase pet-care shampoos at wholesale prices for their own dogs.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies a valid non-cash fringe benefit (staff discounts, free services, private healthcare, gym pass or subsidised transport).",
            keywords: ["discount", "complimentary", "free", "healthcare", "gym", "perk"],
          },
          {
            point:
              "AO2 (1m): Applies the perk realistically to dog-grooming employees (e.g. free trims for their own pets or discounted pet-care shampoos).",
            keywords: ["trims", "pet-care", "shampoos", "dogs", "pets", "wholesale"],
          },
        ],
        hints: [
          "Fringe benefits are non-cash extras with monetary value — think of a low-cost perk tailored specifically to animal-loving dog groomers.",
        ],
        commonError:
          "Naming direct cash pay such as overtime or sales commission (not fringe benefits) or recommending an employee share scheme to an unincorporated sole trader.",
      },
      {
        id: "motivation-organisation-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "motivation-theories",
        marks: 3,
        question:
          "**Explain one** limitation of trying to motivate employees purely by raising basic hourly wages, using **Herzberg's Two-Factor Theory**. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "In Herzberg's framework, basic pay is classified as a hygiene factor rather than a true motivator. Raising hourly wages therefore removes dissatisfaction and achieves only neutrality, because workers soon treat the higher rate as their normal baseline. As a result, payroll costs increase permanently without generating lasting discretionary effort or productivity gains.",
        markScheme: [
          {
            point:
              "AO1 (1m): States that Herzberg classifies basic wages/pay as a hygiene (maintenance) factor, not a motivator.",
            keywords: ["hygiene", "maintenance", "not a motivator"],
          },
          {
            point:
              "AO3a (1m): Explains that pay rises merely remove dissatisfaction (neutrality) and staff rapidly adapt to the new baseline.",
            keywords: ["dissatisfaction", "neutrality", "baseline", "adapt"],
          },
          {
            point:
              "AO3b (1m): Develops commercial consequence — fixed payroll expenses rise without sustained gains in effort or productivity.",
            keywords: ["payroll", "productivity", "effort", "cost", "lasting"],
          },
        ],
        hints: [
          "Classify basic pay accurately under Herzberg first: is it a hygiene factor or a motivator?",
          "Build a 3-step chain: Hygiene factor → Removes dissatisfaction only (neutrality) → Higher wage bill without sustained extra effort.",
        ],
        commonError:
          "Falsely claiming Herzberg labelled wages a motivator, or stopping after one sentence without explaining neutrality and rising payroll costs.",
      },
      {
        id: "motivation-organisation-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "motivation-theories",
        marks: 3,
        question:
          "**Explain one** negative financial consequence for a business of suffering high **labour turnover**. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "Frequent staff resignations force the business to repeatedly advertise vacancies, interview candidates and fund induction training for replacements. Because new recruits also take time to reach full speed alongside heavy HR agency expenses, operating overheads climb and operating profit margins are squeezed.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies repeated recruitment, selection or induction training requirements (or loss of experienced workers).",
            keywords: ["recruitment", "induction", "vacancies", "resignations", "replacements"],
          },
          {
            point:
              "AO3a (1m): Explains increased HR fees, advertising/interviewing expenses or slower initial output from inexperienced hires.",
            keywords: ["advertise", "interview", "agency", "expenses", "speed", "inexperienced"],
          },
          {
            point:
              "AO3b (1m): Develops final financial impact — higher operating costs, lower productivity or squeezed profit margins.",
            keywords: ["overheads", "profit", "margins", "squeezed", "unit cost"],
          },
        ],
        hints: [
          "Remember: an Edexcel 3-mark Explain needs AO1 (1 mark) + two linked AO3 steps (2 marks) with NO case context required.",
          "Trace the financial chain: Frequent resignations → Repeated recruitment & induction spending → Higher operating expenses and lower profit margins.",
        ],
        commonError:
          "Writing vague statements like 'the business loses good workers' without naming recruitment/induction training costs and profit-margin impact.",
      },
      {
        id: "motivation-organisation-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "financial-rewards",
        marks: 3,
        question:
          "**Explain one** financial advantage to a business of paying sales staff **commission** on top of a modest basic salary. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "Linking part of remuneration to a percentage of sales turns labour expense into a variable cost paid only when revenue is actually earned. Consequently, fixed monthly wage commitments stay lower during quiet trading quarters, easing cash-flow pressure and lowering the business's break-even output.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies turning part of wages into a variable cost (or directly incentivising sales revenue growth).",
            keywords: ["variable cost", "percentage", "incentiv", "revenue"],
          },
          {
            point:
              "AO3a (1m): Explains that extra pay is triggered only when sales occur, keeping fixed payroll commitments lower in quiet periods.",
            keywords: ["fixed", "quiet", "earned", "commitments", "triggered"],
          },
          {
            point:
              "AO3b (1m): Develops financial impact — protects cash flow, lowers break-even output or boosts total profitability.",
            keywords: ["cash-flow", "cash flow", "break-even", "profit"],
          },
        ],
        hints: [
          "Think about how Finance views fixed annual salaries versus percentage sales commission during slow months.",
          "Connect lower fixed costs → reduced break-even output and stronger cash-flow protection.",
        ],
        commonError:
          "Writing only 'staff try harder to sell' without linking commission to variable costs, cash flow or break-even output.",
      },
      {
        id: "motivation-organisation-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "financial-rewards",
        marks: 3,
        question:
          "**Explain one** benefit to a public limited company (PLC) of introducing an **employee share ownership scheme**. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "Granting discounted company shares aligns employees' personal wealth with long-term shareholder value through dividends and rising share prices. Because staff gain financially when the PLC thrives over several years, experienced workers stay longer and reduce wastage, slashing recruitment bills and lifting long-term profit.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies aligning employee goals with shareholders or encouraging multi-year loyalty/retention.",
            keywords: ["align", "shareholder", "loyalty", "retention", "stake"],
          },
          {
            point:
              "AO3a (1m): Explains employees gain from future dividends and share-price appreciation if company performance improves.",
            keywords: ["dividends", "share price", "share-price", "appreciation", "wealth"],
          },
          {
            point:
              "AO3b (1m): Develops business impact — lower labour turnover/recruitment costs or lower wastage boosting long-term profit.",
            keywords: ["wastage", "recruitment", "turnover", "profit", "stay longer"],
          },
        ],
        hints: [
          "Focus on what owning shares actually pays employees (dividends and rising share prices) over several years.",
          "Link employee-shareholder alignment to multi-year retention and lower turnover or wastage.",
        ],
        commonError:
          "Confusing share ownership with annual cash profit-sharing bonuses, or failing to explain how share value motivates multi-year loyalty.",
      },
      {
        id: "motivation-organisation-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        marks: 3,
        question:
          "**Explain one** drawback to a manufacturer of using **job rotation** on a specialist production line. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "Switching operatives periodically between stations sacrifices specialist division-of-labour dexterity and incurs downtime while staff reset tools or adjust to unfamiliar machines. As a result, average hourly output per worker can temporarily fall, pushing up average labour cost per unit and tightening margins.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies loss of division-of-labour specialisation, changeover downtime or extra multi-station training costs.",
            keywords: ["specialis", "division-of-labour", "changeover", "downtime", "training"],
          },
          {
            point:
              "AO3a (1m): Explains that moving stations interrupts work rhythm, requires resetting tools or lowers speed on less familiar tasks.",
            keywords: ["rhythm", "reset", "unfamiliar", "dexterity", "slower"],
          },
          {
            point:
              "AO3b (1m): Develops operational/financial impact — hourly labour productivity dips and unit labour cost rises.",
            keywords: ["productivity", "output per worker", "cost per unit", "unit cost", "margins"],
          },
        ],
        hints: [
          "Compare switching across three workstations against Taylor's specialist division of labour.",
          "Link changeover time and lost muscle-memory speed → lower hourly productivity → higher unit labour cost.",
        ],
        commonError:
          "Confusing job rotation (switching same-level tasks) with job enlargement or job enrichment, or claiming workers dislike variety without explaining the output/unit-cost effect.",
      },
      {
        id: "motivation-organisation-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "motivation-theories",
        marks: 6,
        question:
          "**Case Study (Paper 1 — 24 staff):** *QuickPack Fulfilment Ltd* runs an e-commerce warehouse where casual packers are paid using F.W. Taylor's **piece-rate** system (£0.45 per parcel packed) with strict stopwatch quotas. Order volume has jumped 30%, yet mis-packed parcels and customer returns have doubled. **Analyse** the likely impacts of Taylor's piece-rate system on *QuickPack Fulfilment Ltd*. *(6 marks — balanced AO2 + AO3)*",
        modelAnswer:
          "Paying £0.45 for every e-commerce parcel packed directly incentivises warehouse staff to pick and seal boxes rapidly to maximise daily take-home wages. Higher packing speed raises output per packer, enabling QuickPack to handle its 30% order surge while keeping average labour cost per parcel competitive.\n\nHowever, strict stopwatch quotas encourage packers to rush item checks and tape cartons carelessly, directly explaining why mis-packed parcels and customer returns have doubled. Replacing wrong items inflates refund and re-shipping costs, risks losing key online retail clients, and creates repetitive boredom that drives high warehouse turnover.",
        markScheme: [
          {
            point:
              "AO2 (1m): Applies positive strand to e-commerce warehouse context (£0.45 per parcel / sealing boxes / 30% order surge).",
            keywords: ["£0.45", "boxes", "30%", "e-commerce", "surge"],
          },
          {
            point:
              "AO3 (1m): Explains how monetary piece-rate incentives raise packing speed and individual labour productivity.",
            keywords: ["speed", "rapidly", "productivity", "output per packer", "incentivises"],
          },
          {
            point:
              "AO3 (1m): Develops commercial gain — meets higher order demand while keeping labour cost per parcel low.",
            keywords: ["cost per parcel", "competitive", "handle", "unit cost"],
          },
          {
            point:
              "AO2 (1m): Applies negative strand to doubled mis-packed parcels, careless cartons and customer returns.",
            keywords: ["mis-packed", "doubled", "returns", "cartons", "wrong items"],
          },
          {
            point:
              "AO3 (1m): Links Taylor's stopwatch rushing to sacrificed packing accuracy and repetitive boredom.",
            keywords: ["rush", "accuracy", "carelessly", "boredom", "quality"],
          },
          {
            point:
              "AO3 (1m): Develops business damage — higher refund/re-shipping expenses, lost retail contracts or higher turnover.",
            keywords: ["refund", "re-shipping", "clients", "turnover", "contracts"],
          },
        ],
        hints: [
          "Because the question asks for *likely impacts*, write TWO balanced contextualised chains (1 positive, 1 negative) anchored in parcels, £0.45 rate, 30% surge and doubled returns.",
          "Chain 1: Fast parcel packing → handles 30% surge & lowers cost per parcel. Chain 2: Rushing stopwatch targets → doubled mis-packs → refund/re-shipping costs & lost contracts.",
        ],
        commonError:
          "Writing only one side (ignoring why piece-rate helped handle the 30% order jump or ignoring the doubled returns) or giving generic factory textbook answers with zero parcel/warehouse context.",
      },
      {
        id: "motivation-organisation-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "non-financial-motivation",
        marks: 6,
        question:
          "**Case Study (Paper 2 — 380 staff):** *MedTech Components PLC* manufactures surgical sensors on a repetitive assembly line where absenteeism has climbed to 9%. Management plans to reorganise technicians into small **autonomous workgroups (cell production)** responsible for assembling and testing complete sensor modules. **Analyse** the benefits to *MedTech Components PLC* of introducing autonomous workgroups. *(6 marks — AO2 + AO3)*",
        modelAnswer:
          "Organising surgical-sensor technicians into tight-knit cells satisfies Maslow's social belonging need because colleagues collaborate daily inside a supportive unit rather than working in isolation. Strong peer loyalty makes technicians reluctant to take casual days off and let teammates down, slashing the 9% absenteeism rate and cutting costly overtime and temporary agency cover bills.\n\nFurthermore, giving each cell end-to-end ownership for assembling and testing finished medical sensors builds pride (Maslow's esteem tier) and encourages peer quality checking and continuous improvement (Kaizen). Catching calibration faults inside the cell slashes scrapped sensor wastage and protects safety-critical hospital supply contracts, lifting MedTech's gross profit margin.",
        markScheme: [
          {
            point:
              "AO2 (1m): Applies first strand to surgical-sensor technicians and the 9% absenteeism rate.",
            keywords: ["surgical", "technicians", "9%", "cells", "tight-knit"],
          },
          {
            point:
              "AO3 (1m): Links small-group collaboration to Maslow's social belonging need and peer reluctance to let teammates down.",
            keywords: ["maslow", "social", "belonging", "loyalty", "teammates"],
          },
          {
            point:
              "AO3 (1m): Develops operational/financial benefit — cuts absenteeism, rota disruption, overtime bills or agency cover fees.",
            keywords: ["overtime", "agency", "cover", "slashing", "disruption"],
          },
          {
            point:
              "AO2 (1m): Applies second strand to assembling and testing finished medical sensor modules / hospital contracts.",
            keywords: ["medical", "testing", "calibration", "hospital", "scrapped"],
          },
          {
            point:
              "AO3 (1m): Links module ownership to Maslow's esteem pride and peer quality checking (Kaizen).",
            keywords: ["esteem", "pride", "kaizen", "peer quality", "ownership"],
          },
          {
            point:
              "AO3 (1m): Develops commercial impact — fewer faulty sensors, lower material wastage and stronger profit margins.",
            keywords: ["wastage", "faulty", "contracts", "profit margin", "margins"],
          },
        ],
        hints: [
          "Use TWO distinct contextualised 3-mark chains weaving *surgical sensors, 9% absenteeism, calibration testing and hospital contracts* throughout.",
          "Chain 1: Social belonging & peer accountability → lower 9% absenteeism & agency bills. Chain 2: Module ownership & Kaizen peer checking → zero-defect sensors & lower wastage.",
        ],
        commonError:
          "Describing generic job rotation instead of self-managing autonomous cells, or omitting surgical sensors and the 9% absenteeism figure (losing AO2 marks).",
      },
      {
        id: "motivation-organisation-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "financial-rewards",
        marks: 6,
        question:
          "**Case Study (Paper 2 — 1,200 staff):** *Apex Retail Bank PLC* plans to boost cross-selling of mortgages and insurance across its 85 branches by replacing guaranteed annual pay rises with **Performance-Related Pay (PRP)** bonuses linked to branch managers' annual appraisal ratings. **Analyse** the potential drawbacks of this PRP scheme for *Apex Retail Bank PLC*. *(6 marks — AO2 + AO3)*",
        modelAnswer:
          "Tying cash bonuses directly to annual mortgage and insurance cross-selling targets encourages short-termism among branch advisors trying to hit strict KPI thresholds. Frontline staff may pressure retail savers into unsuitable insurance policies or costly mortgages, triggering misselling complaints, regulatory compensation fines and lost banking customer loyalty across the 85 branches.\n\nIn addition, relying on individual branch managers' subjective appraisal ratings creates inconsistency across regions, where harsher managers award fewer bonuses than lenient peers. Staff who miss payout bands despite diligent customer care feel unfairly treated, fuelling workplace resentment, weaker branch teamwork and higher labour turnover that inflates specialist banking recruitment costs.",
        markScheme: [
          {
            point:
              "AO2 (1m): Applies first strand to mortgage/insurance cross-selling targets across the 85 retail bank branches.",
            keywords: ["mortgage", "insurance", "85", "advisors", "savers"],
          },
          {
            point:
              "AO3 (1m): Links bonus KPI pressure to short-termism and aggressive selling of unsuitable financial policies.",
            keywords: ["short-termism", "pressure", "unsuitable", "kpi", "misselling"],
          },
          {
            point:
              "AO3 (1m): Develops commercial/reputational harm — complaints, regulatory fines or loss of long-term customer loyalty.",
            keywords: ["complaints", "fines", "regulatory", "loyalty", "reputation"],
          },
          {
            point:
              "AO2 (1m): Applies second strand to individual branch managers' subjective appraisal scores across regions.",
            keywords: ["subjective", "inconsistency", "harsher", "lenient", "payout"],
          },
          {
            point:
              "AO3 (1m): Explains perceived favouritism/unfairness sparking resentment and undermining branch teamwork.",
            keywords: ["unfair", "resentment", "teamwork", "favouritism", "bias"],
          },
          {
            point:
              "AO3 (1m): Develops HR/financial damage — rising staff turnover and higher specialist recruitment/training costs.",
            keywords: ["turnover", "recruitment", "training", "resign"],
          },
        ],
        hints: [
          "Focus strictly on **PRP drawbacks** (short-termism/misselling AND subjective appraisals causing resentment) rather than repeating generic salary pros.",
          "Anchor BOTH chains in *Apex Retail Bank*: mortgages, insurance policies, 85 branches and subjective branch-manager ratings.",
        ],
        commonError:
          "Writing about piece-rate factory defects instead of banking PRP appraisals, or failing to develop two separate contextualised analytical chains.",
      },
    ],
  },
  {
    id: "motivation-organisation-p4",
    title: "Written Paper 4 — Organisational Structures, Centralisation & Leadership Styles",
    questions: [
      {
        id: "motivation-organisation-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "organisational-charts",
        marks: 2,
        question:
          "**Case Context:** *SafeBuild Scaffolding Ltd* employs 32 apprentice scaffolders assembling steel frames at height on commercial construction sites. **Outline one** reason why *SafeBuild Scaffolding Ltd* uses a **narrow span of control**. *(2 marks — AO1 + AO2)*",
        modelAnswer:
          "A narrow span of control allows each site supervisor to provide close supervision and tight safety checking over only a few workers, ensuring apprentice scaffolders secure steel joints and harnesses properly at height to prevent dangerous falls.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies close supervision, tighter monitoring or direct coaching of subordinates.",
            keywords: ["close supervision", "tight", "monitoring", "coaching", "checking"],
          },
          {
            point:
              "AO2 (1m): Applies directly to apprentice scaffolders assembling steel frames/harnesses at height on site.",
            keywords: ["harnesses", "falls", "joints", "height", "site supervisor", "steel"],
          },
        ],
        hints: [
          "Remember: a 2-mark Outline requires 1 accurate business point (AO1) applied directly to the apprentice scaffolders working at height (AO2).",
        ],
        commonError:
          "Confusing a narrow span of control with a flat structure, or giving a generic textbook definition without mentioning apprentice scaffolders or height safety.",
      },
      {
        id: "motivation-organisation-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "centralisation-leadership",
        marks: 2,
        question:
          "**Case Context:** *PixelForge Games* is a studio of 18 veteran game designers and software programmers building an original fantasy RPG. **Outline one** reason why a **laissez-faire** leadership style suits *PixelForge Games*. *(2 marks — AO1 + AO2)*",
        modelAnswer:
          "Laissez-faire leadership grants self-motivated specialists wide creative freedom over daily methods within broad project goals, allowing veteran programmers and artists to invent original fantasy storylines and gameplay mechanics without stifling micromanagement.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies near-total freedom/autonomy over methods for highly skilled, self-motivated experts.",
            keywords: ["freedom", "autonomy", "specialists", "self-motivated", "micromanagement"],
          },
          {
            point:
              "AO2 (1m): Applies concretely to the studio's veteran programmers/artists inventing original fantasy storylines and gameplay.",
            keywords: ["storylines", "gameplay", "artists", "mechanics", "invent"],
          },
        ],
        hints: [
          "Link hands-off creative autonomy directly to the studio's *veteran* skill level and *original fantasy RPG* work.",
        ],
        commonError:
          "Claiming laissez-faire means managers set zero deadlines or goals, or forgetting to apply the answer to RPG gameplay/designers.",
      },
      {
        id: "motivation-organisation-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "organisational-charts",
        marks: 3,
        question:
          "**Explain one** benefit to a business of operating a **flat organisational structure**. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "A flat hierarchy has very few management layers, creating a short vertical chain of command between frontline staff and senior leaders. Consequently, customer feedback and executive instructions travel rapidly with far less distortion, allowing the firm to react faster than slower bureaucratic rivals and capture market share.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies few layers / short chain of command OR lower middle-management salary overheads.",
            keywords: ["short", "chain of command", "few", "overheads", "salaries"],
          },
          {
            point:
              "AO3a (1m): Explains faster two-way communication with less message distortion (or lower fixed labour costs).",
            keywords: ["rapidly", "faster", "distortion", "feedback", "fixed"],
          },
          {
            point:
              "AO3b (1m): Develops competitive/financial outcome — agile response beating rivals, higher market share or stronger profit margins.",
            keywords: ["rivals", "market share", "agile", "unit cost", "profit"],
          },
        ],
        hints: [
          "Pick ONE crisp chain: either Short chain of command → Faster, undistorted communication → Agile reaction to rivals, OR Fewer middle managers → Lower fixed salaries → Lower unit costs.",
          "No case-study context is needed on a 3-mark Explain!",
        ],
        commonError:
          "Falsely claiming a flat hierarchy has a narrow span of control (flat = WIDE span!) or stopping after saying 'communication is better' without explaining the competitive impact.",
      },
      {
        id: "motivation-organisation-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "organisational-charts",
        marks: 3,
        question:
          "**Explain one** risk to a business when a manager **delegates** a complex task without providing proper training. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "Passing decision-making authority down to an underprepared subordinate increases the likelihood of operational mistakes because the worker lacks technical competence to execute the brief accurately. Fixing those errors requires costly rework and damages customer trust, yet ultimate accountability still rests with the delegating manager.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies passing authority to an untrained/underprepared subordinate who lacks capability to execute the task.",
            keywords: ["authority", "underprepared", "competence", "untrained", "subordinate"],
          },
          {
            point:
              "AO3a (1m): Explains higher risk of costly operational or client mistakes requiring senior rework.",
            keywords: ["mistakes", "errors", "rework", "inaccurate", "wrong"],
          },
          {
            point:
              "AO3b (1m): Develops commercial/accountability outcome — harms customer trust/profitability while ultimate responsibility stays with the manager.",
            keywords: ["trust", "reputation", "accountability", "responsibility", "profit"],
          },
        ],
        hints: [
          "Remember the Golden Rule of delegation: authority moves down, while ultimate responsibility remains with the manager!",
          "Chain it cleanly: Authority given without training → Mistakes & rework → Customer damage/lower profit (with manager still accountable).",
        ],
        commonError:
          "Stating that delegating passes ultimate responsibility for errors onto the junior employee — a guaranteed mark-losing misconception.",
      },
      {
        id: "motivation-organisation-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        marks: 3,
        question:
          "**Explain one** financial advantage for a multi-branch retailer of using **centralised** purchasing. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "Centralising procurement at Head Office combines stock orders from every store into single high-volume contracts, achieving purchasing economies of scale. Stronger bargaining power secures larger bulk supplier discounts that lower wholesale cost per item, widening gross profit margins or funding more competitive retail prices.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies purchasing economies of scale or bulk-buying discounts negotiated centrally by Head Office.",
            keywords: ["economies of scale", "bulk", "head office", "procurement"],
          },
          {
            point:
              "AO3a (1m): Explains that aggregated order volume boosts bargaining power and reduces wholesale unit purchase costs.",
            keywords: ["bargaining", "discounts", "wholesale", "cost per item", "unit cost"],
          },
          {
            point:
              "AO3b (1m): Develops financial impact — widens gross profit margins or supports lower, more competitive selling prices.",
            keywords: ["gross profit", "margins", "competitive", "prices", "profit"],
          },
        ],
        hints: [
          "Use the exact Edexcel business term for Head Office bulk-buying discounts: *purchasing economies of scale*.",
          "Link bulk discounts → lower wholesale cost per unit → stronger gross profit margins or lower selling prices.",
        ],
        commonError:
          "Stopping at 'buying together is cheaper' without naming purchasing economies of scale and linking lower unit costs to gross profit margins.",
      },
      {
        id: "motivation-organisation-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        marks: 3,
        question:
          "**Explain one** disadvantage to a business of using a **democratic** leadership style. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "Because democratic leaders consult employees and encourage two-way debate before deciding, reaching agreement across teams takes considerable time. During urgent trading crises or sudden competitor price cuts, slow decision-making can delay vital action, resulting in lost sales revenue or severe operational damage.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies slower decision-making resulting from staff consultation and two-way discussion.",
            keywords: ["consult", "two-way", "debate", "slow", "slower"],
          },
          {
            point:
              "AO3a (1m): Explains that gathering viewpoints and reaching consensus consumes valuable time before action starts.",
            keywords: ["time", "agreement", "delay", "consensus", "meetings"],
          },
          {
            point:
              "AO3b (1m): Develops commercial consequence — misses urgent opportunities or worsens crises, cutting sales or profit.",
            keywords: ["crises", "crisis", "competitor", "revenue", "damage", "lost sales"],
          },
        ],
        hints: [
          "Focus on the trade-off of two-way consultation: better buy-in and ideas, but what happens to decision *speed*?",
          "Show why slow consultation hurts performance during urgent emergencies or fast rival moves.",
        ],
        commonError:
          "Confusing democratic with laissez-faire by claiming democratic leaders abandon all control and never make a final decision.",
      },
      {
        id: "motivation-organisation-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "organisational-charts",
        marks: 3,
        question:
          "**Explain one** short-term financial drawback of **delayering** middle management. *(3 marks — AO1 + AO3)*",
        modelAnswer:
          "Removing middle-management posts triggers immediate one-off statutory and contractual redundancy payments to departing staff. This lump-sum cash outflow in Year 1 strains short-term business liquidity and cuts net first-year savings until recurring annual salary reductions eventually pay back the settlement cost.",
        markScheme: [
          {
            point:
              "AO1 (1m): Identifies one-off statutory or contractual redundancy payments to displaced managers.",
            keywords: ["redundancy", "severance", "payout", "settlement"],
          },
          {
            point:
              "AO3a (1m): Explains that large lump-sum settlements create an immediate cash outflow in Year 1.",
            keywords: ["lump-sum", "cash outflow", "year 1", "immediate"],
          },
          {
            point:
              "AO3b (1m): Develops financial impact — strains short-term liquidity/cash flow or reduces net Year 1 savings.",
            keywords: ["liquidity", "cash flow", "net", "pay back", "strains"],
          },
        ],
        hints: [
          "Think about the exact Year 1 delayering formula: Annual Salaries Removed minus One-Off Redundancy Payments.",
          "Connect lump-sum redundancy settlements → immediate Year 1 cash outflow → pressure on short-term liquidity.",
        ],
        commonError:
          "Claiming delayering immediately improves cash flow with zero upfront financial downside, forgetting statutory and contractual redundancy payouts.",
      },
      {
        id: "motivation-organisation-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        marks: 6,
        question:
          "**Case Study (Paper 2 — 2,100 staff):** *BrewNation PLC* operates 140 high-street coffee shops across the UK. Currently every decision on cup sizes, oat-milk suppliers, store posters and weekday discounts is controlled tightly from London Head Office (**centralised**). Branch managers complain they cannot react when rival cafés launch student meal deals nearby. **Analyse** the advantages and disadvantages of this centralised structure for *BrewNation PLC*. *(6 marks — balanced AO2 + AO3)*",
        modelAnswer:
          "Centralising oat-milk and cup procurement across all 140 cafés enables London directors to negotiate huge bulk-buying discounts (purchasing economies of scale) while uniform store posters preserve reliable brand consistency nationwide. Lower wholesale ingredient cost per latte widens gross profit margins, and familiar standards build repeat commuter loyalty.\n\nConversely, blocking local branch managers from launching counter-offers against nearby cafés' student meal deals slows street-level reaction to local competition. Stripping managers of local pricing autonomy also removes Herzberg's responsibility motivator, causing lost weekday footfall to agile rivals and higher store-manager turnover.",
        markScheme: [
          {
            point:
              "AO2 (1m): Applies advantage to 140 cafés, oat-milk/cup procurement and uniform store posters.",
            keywords: ["140", "oat-milk", "cup", "latte", "posters"],
          },
          {
            point:
              "AO3 (1m): Links centralisation to purchasing economies of scale and consistent national brand standards.",
            keywords: ["economies of scale", "bulk", "consistency", "discounts", "uniform"],
          },
          {
            point:
              "AO3 (1m): Develops financial/customer gain — lower unit ingredient cost widening margins and stronger commuter loyalty.",
            keywords: ["margins", "loyalty", "ingredient", "commuter", "wholesale"],
          },
          {
            point:
              "AO2 (1m): Applies disadvantage to branch managers unable to match nearby rivals' student meal deals.",
            keywords: ["student", "meal deals", "counter-offers", "weekday", "footfall"],
          },
          {
            point:
              "AO3 (1m): Explains slow local market reaction and demotivation from losing Herzberg autonomy/responsibility.",
            keywords: ["herzberg", "autonomy", "responsibility", "slow", "demotivat"],
          },
          {
            point:
              "AO3 (1m): Develops business harm — losing local customers to agile rival cafés and higher branch-manager turnover.",
            keywords: ["rivals", "turnover", "agile", "local competition"],
          },
        ],
        hints: [
          "The prompt asks for BOTH advantages and disadvantages — build 1 developed positive chain and 1 developed negative chain (3 marks each).",
          "Weave *140 coffee shops, oat-milk/cups, store posters, student meal deals and rival cafés* into your reasoning!",
        ],
        commonError:
          "Discussing only advantages (or only disadvantages) or writing generic centralisation theory without mentioning coffee shops, oat-milk bulk buying or student meal deals.",
      },
      {
        id: "motivation-organisation-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "centralisation-leadership",
        marks: 6,
        question:
          "**Case Study (Paper 1 — 36 staff):** *ClearSmile Dental Group* operates three private clinics staffed by experienced dentists and hygienists. After expanding, the founder still inspects every receptionist email and chooses new patient-chair software alone (**autocratic** style), creating bottlenecks and causing three experienced hygienists to resign. **Analyse** how shifting to a **democratic** leadership style could benefit *ClearSmile Dental Group*. *(6 marks — AO2 + AO3)*",
        modelAnswer:
          "Consulting experienced dentists, hygienists and receptionists via two-way clinic meetings before buying patient-chair software taps directly into daily frontline clinical insight. Choosing scheduling software that genuinely matches dental workflows cuts booking errors and speeds up patient appointments, strengthening clinic reputation and fee revenue.\n\nAdditionally, inviting clinicians to shape operational choices and delegating routine receptionist emails satisfies Herzberg's recognition and responsibility motivators while freeing the founder from petty bottlenecks. Higher professional trust helps halt hygienist resignations, slashing expensive specialist recruitment bills and giving the founder time to plan future clinic growth.",
        markScheme: [
          {
            point:
              "AO2 (1m): Applies first strand to dentists, hygienists, receptionists and selecting patient-chair software.",
            keywords: ["dentists", "receptionists", "software", "appointments", "dental"],
          },
          {
            point:
              "AO3 (1m): Links democratic two-way consultation to harnessing practical frontline clinical insight.",
            keywords: ["two-way", "consulting", "insight", "workflows", "expertise"],
          },
          {
            point:
              "AO3 (1m): Develops service/commercial gain — fewer booking mistakes, faster patient throughput and stronger fee revenue.",
            keywords: ["booking", "reputation", "revenue", "errors", "faster"],
          },
          {
            point:
              "AO2 (1m): Applies second strand to halting hygienist resignations and ending founder email bottlenecks.",
            keywords: ["hygienist", "emails", "bottlenecks", "clinicians", "resignations"],
          },
          {
            point:
              "AO3 (1m): Links involvement and delegation to Herzberg recognition/responsibility motivators and freed founder time.",
            keywords: ["herzberg", "recognition", "responsibility", "freeing", "trust"],
          },
          {
            point:
              "AO3 (1m): Develops HR/strategic outcome — lower turnover/recruitment costs and better long-term clinic expansion.",
            keywords: ["recruitment", "turnover", "growth", "expansion", "slashing"],
          },
        ],
        hints: [
          "Notice the staff profile: *experienced dentists and hygienists* — ideal for democratic consultation!",
          "Build 2 contextual chains: (1) Better software decision using frontline clinical insight → smoother bookings/revenue; (2) Herzberg motivation & delegation → stops hygienist turnover & removes founder bottlenecks.",
        ],
        commonError:
          "Giving generic textbook praise of democratic leadership without weaving in dentists, hygienists, emails and patient-chair software, or confusing democratic consultation with hands-off laissez-faire.",
      },
      {
        id: "motivation-organisation-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "organisational-charts",
        marks: 6,
        question:
          "**Case Study (Paper 2 — 850 staff):** *SkyLink Couriers PLC* runs a 6-layer **tall** hierarchy across 18 parcel depots. Agile startup couriers are winning express-delivery contracts because *SkyLink*'s depot managers wait four days for regional directors to approve minor route adjustments. Yet the Operations Board fears that flattening the chart could overwhelm depot managers supervising newly hired van drivers. **Analyse** the trade-offs *SkyLink Couriers PLC* faces between keeping its **tall** structure and moving to a **flat** structure. *(6 marks — balanced AO2 + AO3)*",
        modelAnswer:
          "Moving to a flat hierarchy by delayering middle regional tiers would shorten SkyLink's 6-layer chain of command and eliminate recurring middle-management salaries across its 18 depots. Depot managers could approve same-day express route changes instead of waiting four days, helping win back urgent parcel contracts from agile rivals while lowering fixed delivery overheads.\n\nHowever, keeping the tall hierarchy preserves narrow spans of control so supervisors can closely monitor newly hired van drivers on safety and delivery accuracy, while retaining step-up promotion rungs and avoiding lump-sum Year 1 redundancy payouts. Widening spans too abruptly risks overworked depot managers, mis-delivered parcels, driver accidents and higher staff turnover.",
        markScheme: [
          {
            point:
              "AO2 (1m): Applies flat-structure benefit to SkyLink's 6-layer chain, 18 depots and four-day express route wait.",
            keywords: ["18 depots", "four days", "same-day", "express", "6-layer"],
          },
          {
            point:
              "AO3 (1m): Links delayering/flattening to a shorter chain of command and lower recurring middle-management salaries.",
            keywords: ["chain of command", "delayering", "salaries", "shorten", "overheads"],
          },
          {
            point:
              "AO3 (1m): Develops competitive gain — faster route decisions win back express contracts from agile startups at lower unit cost.",
            keywords: ["contracts", "rivals", "win back", "fixed", "agile"],
          },
          {
            point:
              "AO2 (1m): Applies tall-structure retention to closely supervising newly hired van drivers and avoiding Year 1 redundancy costs.",
            keywords: ["van drivers", "redundancy", "parcel", "accidents", "mis-delivered"],
          },
          {
            point:
              "AO3 (1m): Explains narrow spans give tight safety/quality checks and promotion rungs while preventing manager overload.",
            keywords: ["narrow spans", "monitor", "promotion", "overworked", "overload"],
          },
          {
            point:
              "AO3 (1m): Develops risk of flattening too fast — delivery errors, road-safety incidents or rising manager/driver turnover.",
            keywords: ["safety", "accuracy", "turnover", "errors", "risks"],
          },
        ],
        hints: [
          "Structure this as a balanced 2-chain trade-off (3 marks for moving flat vs 3 marks for staying tall), anchored tightly in *SkyLink Couriers*.",
          "Chain 1 (Flat): Cuts 4-day express route delay + removes middle salaries → wins back contracts. Chain 2 (Tall): Narrow spans protect novice van drivers' safety + avoids Year 1 redundancy/overload.",
        ],
        commonError:
          "Listing generic tall vs flat definitions without connecting both sides to the 4-day express-route bottleneck AND the supervision needs of newly hired van drivers.",
      },
    ],
  },
];
