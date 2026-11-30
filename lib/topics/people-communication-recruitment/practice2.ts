import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "people-communication-recruitment-p3",
    title: "Written Paper 3 — Small Business Communication, Recruitment & Training",
    questions: [
      {
        id: "people-communication-recruitment-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "recruitment-selection",
        question:
          "**Case Study — Maple Leaf Vet Clinic (14 employees):** Owner Dr Patel is drafting a **Job Description** for a new full-time Veterinary Receptionist who greets pet owners, books appointments and handles till payments from 8:30 a.m. to 5:00 p.m.\n\n**Outline** one detail Dr Patel should include on the **Job Description** for Maple Leaf Vet Clinic. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Dr Patel should specify the annual salary band, contracted working hours and main responsibilities—such as managing clinic bookings, welcoming pet owners and taking reception payments—along with who the veterinary receptionist reports to.",
        markScheme: [
          {
            point:
              "Identifies a genuine Job Description item (duties, responsibilities, salary/pay, working hours, location or reporting line — NOT qualifications!).",
            keywords: ["duties", "responsibilities", "salary", "pay", "reporting", "hours"],
          },
          {
            point:
              "Applies explicitly to Maple Leaf Vet Clinic context (pet owners, clinic bookings, veterinary receptionist, reception payments).",
            keywords: ["pet", "veterinary", "clinic", "bookings", "payments", "reception"],
          },
        ],
        commonError:
          "Listing qualifications or personal traits (e.g. 'GCSE Maths and friendly personality') — those belong on the **Person Specification**, NOT the Job Description!",
        hints: [
          "Remember the golden split: `Job Description = Role Details (duties, pay, hours, reporting line)`; `Person Specification = Candidate Qualifications & Skills`.",
          "Anchor your chosen Job Description detail in Maple Leaf Vet Clinic's bookings, pet owners or reception till.",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "effective-communication",
        question:
          "**Case Study — Velvet Scissors Hair Salon (9 stylists):** Owner Chloe needs to hold a sensitive annual performance appraisal with a junior stylist whose client rebooking rate has dropped.\n\n**Outline** one reason why a **face-to-face 1-to-1 meeting** is the best communication medium for Velvet Scissors Hair Salon. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "A private 1-to-1 discussion gives Chloe instant two-way feedback and supportive body language so the junior stylist can openly explain why salon clients are not rebooking without feeling humiliated in front of colleagues.",
        markScheme: [
          {
            point:
              "Identifies a core strength of face-to-face 1-to-1 communication (privacy/confidentiality, instant two-way feedback, body language or empathy).",
            keywords: ["private", "confidential", "two-way", "feedback", "body language", "empathy"],
          },
          {
            point:
              "Applies explicitly to Velvet Scissors Hair Salon context (stylist, salon clients, rebooking rate, colleagues).",
            keywords: ["stylist", "salon", "rebooking", "clients", "colleagues"],
          },
        ],
        commonError:
          "Writing 'it is faster and creates an automatic written record' — face-to-face meetings are actually slower and create NO written record unless minuted!",
        hints: [
          "Think about why a sensitive appraisal needs privacy, supportive tone/body language and instant two-way dialogue.",
          "Link directly to the junior stylist's falling salon client rebooking rate.",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "barriers-to-communication",
        question:
          "**Explain** one way **information overload** can harm the performance of a small business. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "When employees are flooded with dozens of routine emails and group-chat notifications every day, critical operational alerts or urgent customer requests get buried and overlooked. Missing those key updates leads to delayed orders, costly rework or safety lapses. Consequently, dissatisfied customers switch to rivals and operating costs rise, reducing overall profit.",
        markScheme: [
          {
            point:
              "AO1: Explains that excessive daily emails/messages bury urgent or critical information.",
            keywords: ["flooded", "buried", "overlooked", "excessive", "missed", "emails"],
          },
          {
            point:
              "AO3 Link 1: Explains operational consequence (delayed orders, mistakes, rework or safety lapses).",
            keywords: ["delayed", "rework", "mistakes", "errors", "safety", "orders"],
          },
          {
            point:
              "AO3 Link 2: Connects to lost repeat customers switching to rivals, higher operating costs or lower profit.",
            keywords: ["rivals", "dissatisfied", "operating costs", "profit", "revenue"],
          },
        ],
        commonError:
          "Stopping after 'staff get too many emails and feel stressed' (1/3) without chaining through missed orders/errors to higher costs or lost sales!",
        hints: [
          "Build a 3-step chain: Too many daily emails/messages → urgent customer or safety alerts get buried → missed orders/rework raise costs and lose customers.",
          "Include clear causal links ('leads to', 'consequently') for full AO3 marks.",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "recruitment-selection",
        question:
          "**Explain** one benefit to a business of using **job sharing** to fill a skilled role. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Job sharing splits one full-time position between two part-time specialists, allowing the firm to retain experienced staff such as working parents who cannot commit to five days a week. Because the employer keeps proven expertise instead of losing them to competitors, labour turnover and repeat recruitment costs remain lower. Additionally, both partners bring combined ideas and can cover each other's holidays, maintaining consistent service quality.",
        markScheme: [
          {
            point:
              "AO1: Explains job sharing as splitting one full-time post between two part-time employees.",
            keywords: ["splits", "two part-time", "part-time", "retains", "retain"],
          },
          {
            point:
              "AO3 Link 1: Explains retention of experienced/skilled staff (e.g. working parents) or holiday cover and combined skills.",
            keywords: ["experienced", "parents", "expertise", "cover", "holidays"],
          },
          {
            point:
              "AO3 Link 2: Connects to lower labour turnover, lower repeat recruitment/training costs or consistent service quality.",
            keywords: ["turnover", "recruitment costs", "service quality", "productivity"],
          },
        ],
        commonError:
          "Confusing **job sharing** (two part-timers splitting one full-time job) with **job rotation** (one worker moving between different tasks as on-the-job training)!",
        hints: [
          "Start by showing what job sharing is: two part-time employees splitting one full-time post.",
          "Chain through retaining experienced working parents/specialists → lower turnover and repeat recruitment bills.",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "training-employment-law",
        question:
          "**Explain** one financial or operational risk a firm faces when funding external **off-the-job training** qualifications for its technicians. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Sending technicians away to external college courses or specialist workshops incurs high direct tuition and travel fees while generating zero workplace output on training days. Furthermore, once technicians gain recognised external qualifications, competing firms may poach them with higher pay. As a result, the business suffers tight short-term cash outflows and risks losing its return on investment.",
        markScheme: [
          {
            point:
              "AO1: Identifies high direct tuition/travel fees, zero workplace output while away, OR poaching risk.",
            keywords: ["tuition", "travel", "zero workplace output", "poach", "poached", "external"],
          },
          {
            point:
              "AO3 Link 1: Explains mechanism (lost daily production/sales while absent OR rivals recruiting newly certified staff).",
            keywords: ["qualifications", "competing", "rivals", "absent", "output"],
          },
          {
            point:
              "AO3 Link 2: Connects to squeezed cash flow, higher short-run costs or lost return on investment.",
            keywords: ["cash", "return on investment", "roi", "costs", "profit"],
          },
        ],
        commonError:
          "Writing 'the experienced colleague passes on bad habits' — passing on bad habits is the drawback of **on-the-job** training, not off-the-job!",
        hints: [
          "Focus on off-the-job risks: high direct course/travel fees + zero live output while away + **poaching risk** once certified!",
          "Connect clearly to short-term cash-flow strain or lost return on investment.",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "recruitment-selection",
        question:
          "**Case Study — CopperKettle Microbrewery (22 staff):** Last year CopperKettle employed an average of **20 staff**, and **5 staff** resigned citing unclear shift changes and limited promotion prospects.\n\n**Calculate** CopperKettle's annual **labour turnover percentage** AND **explain** one financial impact of high labour turnover on the microbrewery. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Labour turnover = (5 leavers ÷ 20 average staff) × 100 = 25%. Replacing a quarter of the microbrewery's workforce every year forces CopperKettle to spend repeatedly on job-board adverts, manager interview hours and Day-1 induction training. Meanwhile, newly hired brewers and bottling assistants work more slowly than departed veterans, raising unit labour costs and squeezing operating profit.",
        markScheme: [
          {
            point: "Shows valid labour turnover working: (5 leavers ÷ 20 average staff) × 100.",
            keywords: ["leavers", "average", "5 ÷ 20", "5/20"],
          },
          {
            point: "States exact calculated labour turnover percentage: 25%.",
            keywords: ["25%", "25 percent"],
          },
          {
            point:
              "Explains contextual financial cost mechanism (repeat job adverts, interviewing or induction for brewers/bottling staff).",
            keywords: ["adverts", "induction", "brewers", "bottling", "microbrewery"],
          },
          {
            point:
              "Links to slower new-hire productivity raising unit labour costs or squeezing operating profit.",
            keywords: ["unit labour", "squeezing", "profit", "slowly", "costs"],
          },
        ],
        commonError:
          "Calculating 75% (the retention rate of staff who stayed) or dividing by current headcount (22) instead of the stated **20 average staff**!",
        hints: [
          "Use the exact formula: `(Number of Staff Leaving ÷ Average Number of Staff) × 100` = `(5 ÷ 20) × 100`.",
          "Then tie the 25% turnover to repeat recruitment adverts, induction time and slower newly hired brewers/bottling staff hurting profit.",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "training-employment-law",
        question:
          "**Case Study — PebbleBeach Café (16 employees):** Owner Liam employs **10 part-time servers** on the statutory minimum wage, each working **20 hours per week** for **50 weeks a year**. The government lifts the minimum wage by **£0.70 per hour**.\n\n**Calculate** the increase in PebbleBeach Café's annual wage bill AND **outline** one lawful way Liam could offset this cost rise. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Total annual server hours = 10 × 20 × 50 = 10,000 hours. Multiplying 10,000 hours by the £0.70 hourly increase lifts PebbleBeach Café's annual wage bill by £7,000. To offset this £7,000 rise lawfully, Liam could provide brief on-the-job speed and upselling coaching so part-time servers prepare seaside coffees faster and sell higher-margin pastries, raising labour productivity and contribution per hour.",
        markScheme: [
          {
            point:
              "Calculates total annual hours correctly (10 × 20 × 50 = 10,000 hours) or weekly cost rise (£140 × 50).",
            keywords: ["10,000", "10000", "140"],
          },
          {
            point: "States exact annual wage-bill increase: £7,000.",
            keywords: ["7,000", "7000"],
          },
          {
            point:
              "Suggests a valid lawful offset (on-the-job training/coaching to lift productivity, upselling, cutting waste or modest menu price rise).",
            keywords: ["training", "coaching", "upselling", "productivity", "menu", "prices"],
          },
          {
            point:
              "Applies explicitly to PebbleBeach Café context (seaside coffees, pastries, servers, contribution).",
            keywords: ["coffees", "pastries", "seaside", "servers", "contribution"],
          },
        ],
        commonError:
          "Giving £140 (one single week's increase) instead of multiplying by 50 weeks, OR suggesting Liam illegally pays cash-in-hand below the statutory wage floor!",
        hints: [
          "Annual hours = 10 servers × 20 hours/week × 50 weeks = 10,000 hours; multiply by £0.70.",
          "For the offset, recommend a lawful productivity boost (e.g. coffee speed/pastry upselling training) or modest menu price adjustment.",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "effective-communication",
        question:
          "**Case Study — Oakridge Joinery Ltd (18 carpenters):** Oakridge crafts bespoke oak staircases for homeowners. Recently, two staircases were built to incorrect dimensions because sales staff passed hasty verbal instructions to workshop joiners instead of using a formal written order sheet with two-way confirmation, costing £3,800 in wasted timber and late-delivery penalties.\n\n**Analyse** the benefits to Oakridge Joinery Ltd of introducing a formal **written order sheet with two-way sign-off** between sales and the workshop. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, replacing hasty verbal messages with a formal written order sheet creates a permanent, unambiguous specification of exact staircase dimensions for Oakridge's 18 carpenters. Requiring workshop joiners to verify measurements via two-way sign-off catches queries before any oak is sawn, directly eliminating the £3,800 timber scrap and late-delivery penalties and protecting operating profit.\n\nSecond, structured horizontal coordination between the sales team and the carpentry workshop prevents conflicting completion promises to homeowners. Completing bespoke staircases right first time strengthens customer satisfaction, generating word-of-mouth referrals and repeat renovation revenue without extra marketing spend.",
        markScheme: [
          {
            point:
              "Benefit 1: Permanent written specification removes ambiguity of verbal staircase measurements.",
            keywords: ["permanent", "unambiguous", "specification", "record", "written"],
          },
          {
            point:
              "Chain 1 developed: Two-way sign-off catches queries before cutting oak, cutting the £3,800 scrap/penalty loss and lifting profit.",
            keywords: ["3,800", "scrap", "sawn", "verify", "profit"],
          },
          {
            point:
              "AO2 context integrated throughout (18 carpenters, bespoke oak staircases, homeowners, timber).",
            keywords: ["carpenters", "oak", "staircases", "homeowners", "timber"],
          },
          {
            point:
              "Benefit 2: Structured horizontal coordination aligns sales promises with workshop production.",
            keywords: ["horizontal", "coordination", "promises", "sales"],
          },
          {
            point:
              "Chain 2 developed: Right-first-time deliveries raise homeowner satisfaction, referrals and repeat revenue.",
            keywords: ["satisfaction", "referrals", "repeat", "reputation", "revenue"],
          },
          {
            point: "Two distinct, well-developed analytical chains sustained cleanly.",
            keywords: ["first", "second", "eliminating", "strengthens"],
          },
        ],
        commonError:
          "Writing a one-sided drawback paragraph about slower paperwork — **Analyse the benefits (6)** awards marks exclusively for two developed positive contextual chains!",
        hints: [
          "Build TWO separate 3-step positive chains anchored in Oakridge Joinery's bespoke oak staircases and £3,800 waste.",
          "Chain 1: Permanent written dimensions + two-way check → catches mistakes before sawing oak → cuts £3,800 scrap/penalties & boosts profit.",
          "Chain 2: Smooth horizontal link between sales & carpenters → accurate delivery promises → stronger homeowner referrals & revenue.",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "training-employment-law",
        question:
          "**Case Study — SparkPlug Auto Centre (11 mechanics):** Owner Priya sees surging local demand for hybrid and electric-vehicle (EV) servicing, yet none of her 11 mechanics hold high-voltage EV safety certification. An external college **off-the-job** 4-day EV course costs **£1,600 per mechanic** plus lost garage bay revenue. Priya must decide whether to send **all 11 mechanics** immediately (£17,600 tuition) or phase training with **two senior mechanics off-the-job** first.\n\n**Justify** whether SparkPlug Auto Centre should fund **off-the-job EV training** for its mechanics and how Priya should manage the risks. *(6 marks — shortened practice; in the 4BS1 exam a Justify question carries 9 marks)*",
        marks: 6,
        modelAnswer:
          "Funding off-the-job college certification is essential because high-voltage EV batteries pose fatal electrocution hazards and none of Priya's 11 mechanics possess EV skills yet—making pure on-the-job shadowing impossible and unlawful under Health and Safety rules. Gaining external EV accreditation lets SparkPlug capture rising local hybrid servicing demand before rival garages take its loyal motorists.\n\nHowever, sending all 11 mechanics away simultaneously costs £17,600 in direct fees plus 44 lost workshop bay-days, crippling short-term cash flow for an 11-staff garage. Moreover, newly certified EV mechanics become highly attractive to larger dealership chains, creating severe poaching risk.\n\nOverall, Priya should definitely fund off-the-job EV training using a phased approach rather than training all 11 at once (**AJIM**): certify two lead mechanics first (£3,200 tuition) so garage bays stay open while launching EV servicing immediately. **It depends on** adding a fair sliding-scale training clawback clause (12–24 months) and competitive pay progression so rivals cannot poach Priya's newly qualified leads before the outlay pays back.",
        markScheme: [
          {
            point:
              "Case FOR off-the-job training: Zero in-house EV skills + high-voltage Health & Safety compliance + captures rising local hybrid/EV demand.",
            keywords: ["electrocution", "safety", "accreditation", "impossible", "health and safety"],
          },
          {
            point:
              "Case AGAINST training all 11 immediately: £17,600 direct tuition plus 44 lost bay-days severely strain small-garage cash flow.",
            keywords: ["17,600", "cash flow", "44", "bay-days", "simultaneously"],
          },
          {
            point:
              "Identifies rival dealership poaching risk once mechanics hold certified EV qualifications.",
            keywords: ["poach", "poaching", "dealership", "rivals"],
          },
          {
            point:
              "Rich AO2 context throughout (Priya, 11 mechanics, £3,200 phased cost, hybrid/EV, garage bays).",
            keywords: ["priya", "mechanics", "3,200", "garage", "hybrid"],
          },
          {
            point:
              "Clear AJIM recommendation choosing phased off-the-job training (two lead mechanics first) so bays stay trading.",
            keywords: ["overall", "phased", "two lead", "definitely"],
          },
          {
            point:
              "'It depends on' managing poaching risk via a sliding-scale training clawback clause and pay/career progression.",
            keywords: ["it depends on", "clawback", "sliding-scale", "progression"],
          },
        ],
        commonError:
          "Suggesting Priya uses pure on-the-job shadowing to save £17,600 — nobody inside SparkPlug holds EV certification yet, so pure on-the-job is both impossible and dangerous!",
        hints: [
          "Spot why pure on-the-job cannot work here: zero existing mechanics have high-voltage EV safety certification.",
          "Weigh the £17,600 cost + 44 lost bay-days + rival dealership poaching risk against losing growing EV customers.",
          "Land an **AJIM** verdict: phase with two lead mechanics off-the-job first (£3,200) + a sliding-scale training clawback clause!",
        ],
      },
      {
        id: "people-communication-recruitment-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "recruitment-selection",
        question:
          "**Case Study — BloomBox Florist Ltd (15 staff):** BloomBox crafts luxury wedding and Mother's Day flower bouquets. Orders triple during February–May and December, while January and August are very quiet. Owner Hannah currently employs all 15 florists on permanent **full-time** contracts, causing cash-flow losses during quiet months. Her accountant urges switching half the team onto **zero-hours contracts**, whereas her shop manager recommends **guaranteed part-time contracts** plus **seasonal** helpers.\n\n**Evaluate** which employment contract mix BloomBox Florist Ltd should adopt. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Moving half the florists onto zero-hours contracts would eliminate idle wage bills during quiet January and August weeks, giving Hannah maximum numerical flexibility and immediate relief from off-peak cash-flow deficits.\n\nHowever, zero-hours income insecurity drives away skilled floral designers—raising labour turnover and threatening the artistic consistency that luxury wedding clients pay premium prices for. In contrast, guaranteed part-time contracts retain loyal trained florists on lower fixed baseline hours, while hiring seasonal helpers specifically for Mother's Day, spring weddings and December surges matches peak labour demand without year-round full-time payroll.\n\nOverall, Hannah should reject heavy zero-hours reliance and adopt a balanced core-and-seasonal model (**AJIM**): retain a core team on guaranteed full-time and part-time contracts to protect luxury bouquet craftsmanship, backed by seasonal temporary helpers for February–May and December peaks. **It depends on** whether skilled seasonal flower-preppers are available locally each spring and whether Hannah provides brief induction training so seasonal helpers maintain BloomBox's premium standards.",
        markScheme: [
          {
            point:
              "Case FOR zero-hours: Eliminates idle January/August wage bills and eases off-peak cash-flow deficits.",
            keywords: ["idle", "january", "august", "flexibility", "deficits"],
          },
          {
            point:
              "Case AGAINST zero-hours: Income insecurity raises skilled florist turnover and harms luxury bouquet consistency.",
            keywords: ["insecurity", "turnover", "consistency", "artistic", "premium"],
          },
          {
            point:
              "Case FOR part-time + seasonal mix: Retains core trained florists on lower fixed hours while covering Mother's Day/wedding/December surges.",
            keywords: ["baseline", "seasonal helpers", "mother's day", "december", "surges"],
          },
          {
            point:
              "Rich AO2 context woven throughout (Hannah, 15 florists, luxury weddings, BloomBox craftsmanship).",
            keywords: ["hannah", "florists", "craftsmanship", "bloombox", "bouquet"],
          },
          {
            point:
              "Decisive AJIM verdict rejecting zero-hours reliance in favour of core permanent/part-time + seasonal helpers.",
            keywords: ["overall", "reject", "core-and-seasonal", "balanced"],
          },
          {
            point:
              "'It depends on' local availability of seasonal staff and quick induction/training to safeguard luxury quality.",
            keywords: ["it depends on", "availability", "induction", "standards"],
          },
        ],
        commonError:
          "Treating part-time and zero-hours contracts as identical, OR recommending zero-hours without noticing that **luxury weddings** depend on consistent skilled craftsmanship!",
        hints: [
          "Compare the trade-offs carefully: zero-hours cuts idle January/August wages, yet drives away skilled wedding florists.",
          "Explain how guaranteed part-time + seasonal helpers fit BloomBox's predictable February–May and December surges.",
          "Close with a clear **AJIM** verdict plus what success *depends on* (local seasonal supply + brief induction for helpers).",
        ],
      },
    ],
  },
  {
    id: "people-communication-recruitment-p4",
    title: "Written Paper 4 — Large Business Global Communication, Selection & Employment Law",
    questions: [
      {
        id: "people-communication-recruitment-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "effective-communication",
        question:
          "**Case Study — MetroRail Catering Plc (1,800 staff):** Train stewards work on moving rail carriages without desktop computers, and regularly miss policy updates emailed to office accounts.\n\n**Outline** one suitable communication channel MetroRail Catering Plc could use to reach its train stewards effectively. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "MetroRail could push brief mobile-app notifications or SMS alerts to stewards' handheld work devices—supported by updated depot noticeboards and 5-minute shift huddles before trains depart—so carriage staff without desks receive policy changes immediately.",
        markScheme: [
          {
            point:
              "Identifies an appropriate channel for deskless mobile staff (mobile app/intranet, SMS alerts, depot noticeboards or short shift huddles).",
            keywords: ["mobile", "app", "sms", "noticeboards", "huddles", "intranet"],
          },
          {
            point:
              "Applies explicitly to MetroRail Catering context (stewards, carriages, depots, trains, without desks).",
            keywords: ["stewards", "carriage", "depot", "trains", "desks"],
          },
        ],
        commonError:
          "Suggesting 'send longer emails' — the case study explicitly notes train stewards have no desktop computers on moving carriages!",
        hints: [
          "Match the channel to deskless workers on the move: think handheld mobile intranet/SMS alerts, depot noticeboards or pre-shift huddles.",
          "Tie your recommendation directly to train stewards, depots or moving carriages for 2/2 marks.",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "training-employment-law",
        question:
          "**Case Study — SteelForge Manufacturing Plc (950 employees):** Management invests £65,000 annually in machine guards, steel-toe boots and safety goggles for factory metalworkers.\n\n**Outline** one benefit to SteelForge Manufacturing Plc of complying strictly with **Health and Safety legislation**. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Supplying protective footwear, goggles and guards cuts severe metalworking injuries, saving SteelForge far more than £65,000 in reduced sick pay, legal fines, compensation claims and unplanned factory line shutdowns.",
        markScheme: [
          {
            point:
              "Identifies a concrete business benefit (fewer injuries/accidents, lower sick pay, avoiding fines/lawsuits or preventing downtime).",
            keywords: ["injuries", "accidents", "sick pay", "fines", "shutdowns", "claims"],
          },
          {
            point:
              "Applies explicitly to SteelForge Manufacturing context (metalworking, £65,000, factory line, goggles/guards/footwear).",
            keywords: ["metalworking", "65,000", "factory", "goggles", "guards", "footwear"],
          },
        ],
        commonError:
          "Writing 'it makes workers happy' generically without linking to fewer metalworking injuries, sick pay or factory shutdowns.",
        hints: [
          "Think about the financial upside of preventing factory accidents: lower sick pay, insurance, legal fines and zero line shutdowns.",
          "Reference SteelForge's metalworkers, £65,000 PPE spend or factory lines for full AO2 credit.",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "barriers-to-communication",
        question:
          "**Explain** one way **delayering** an excessively tall hierarchy can improve internal communication in a large public limited company. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Delayering removes unnecessary middle-management tiers, directly shortening the vertical chain of command between senior directors and frontline workers. With fewer human handoffs along the chain, messages suffer far less delay and 'Chinese whispers' distortion. As a result, instructions reach branches accurately on time while upward staff feedback reaches decision-makers faster.",
        markScheme: [
          {
            point:
              "AO1: States that delayering removes middle-management layers and shortens the chain of command.",
            keywords: ["middle-management", "tiers", "chain of command", "shortening", "shortens"],
          },
          {
            point:
              "AO3 Link 1: Explains that fewer sequential handoffs reduce transmission delay and message distortion.",
            keywords: ["handoffs", "distortion", "chinese whispers", "delay", "delays"],
          },
          {
            point:
              "AO3 Link 2: Connects to faster, more accurate downward instructions or quicker upward frontline feedback.",
            keywords: ["accurately", "upward", "feedback", "decision-makers", "faster"],
          },
        ],
        commonError:
          "Confusing **delayering** (removing management layers from the hierarchy) with **delegation** (passing authority for a task to a subordinate)!",
        hints: [
          "Chain 3 steps: Removing middle tiers → shorter chain of command with fewer human handoffs → less delay/distortion and faster upward & downward accuracy.",
          "Name the exact terms: *chain of command* and *distortion*!",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "recruitment-selection",
        question:
          "**Explain** one reason why a large employer uses **aptitude tests** and **reference checks** before offering a job to a shortlisted candidate. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Aptitude tests objectively measure practical job competence—such as coding or financial modelling—revealing whether a charismatic interviewee can actually perform the role, while references independently verify past honesty and attendance from former employers. Combining both tools dramatically lowers the risk of making an expensive bad hire. Consequently, the business avoids wasted induction costs, quality mistakes and having to restart external recruitment.",
        markScheme: [
          {
            point:
              "AO1: Identifies what aptitude tests (practical job skill) and/or references (independent verification of past honesty/attendance) check.",
            keywords: ["practical", "competence", "verify", "honesty", "attendance", "former"],
          },
          {
            point:
              "AO3 Link 1: Explains reduction in hiring risk / spotting charismatic interviewees who lack real job ability.",
            keywords: ["bad hire", "charismatic", "risk", "objectively"],
          },
          {
            point:
              "AO3 Link 2: Connects to avoiding repeat recruitment costs, wasted induction/training or operational mistakes.",
            keywords: ["induction", "restart", "mistakes", "wasted", "costs"],
          },
        ],
        commonError:
          "Confusing **aptitude tests** (practical task skill) with **psychometric tests** (personality traits) or omitting the final financial consequence of avoiding a bad hire!",
        hints: [
          "Show how aptitude tests verify real technical skill while references verify past reliability/honesty.",
          "Finish the chain: fewer expensive 'bad hires' → saves wasted induction and repeat recruitment expenses.",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "training-employment-law",
        question:
          "**Explain** one risk to a large business of failing to follow fair procedures under **unfair dismissal legislation**. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Sacking a permanent employee arbitrarily without lawful grounds—such as documented performance warnings, gross misconduct or genuine redundancy—enables the worker to take the firm to an employment tribunal. Losing a tribunal exposes the business to substantial compensation payouts and legal defence fees. Furthermore, adverse media headlines damage employer reputation, making it harder and costlier to attract skilled applicants in future.",
        markScheme: [
          {
            point:
              "AO1: Identifies arbitrary dismissal without fair disciplinary warnings/lawful grounds leading to an employment tribunal claim.",
            keywords: ["tribunal", "warnings", "misconduct", "redundancy", "arbitrary", "arbitrarily"],
          },
          {
            point:
              "AO3 Link 1: Explains direct financial penalties (compensation payouts and legal defence fees).",
            keywords: ["compensation", "payouts", "legal", "fees", "fines"],
          },
          {
            point:
              "AO3 Link 2: Connects to damaged employer reputation/brand hurting future recruitment or staff morale.",
            keywords: ["reputation", "headlines", "attract", "applicants", "morale"],
          },
        ],
        commonError:
          "Claiming businesses can NEVER legally dismiss permanent staff — dismissal IS lawful when backed by fair grounds (capability, gross misconduct, genuine redundancy) and documented warnings!",
        hints: [
          "Chain 3 steps: Unlawful sacking without fair warnings/grounds → employment tribunal claim → compensation payouts, legal bills & bad press hurting future hiring.",
          "Include specific employment-law terms (*tribunal*, *compensation*, *warnings*).",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "recruitment-selection",
        question:
          "**Case Study — CloudCart Logistics Plc (2,600 staff):** A regional fulfilment hub (where full-time = **40 hours/week**) employs **40 part-time evening pickers** contracted for **15 hours/week** each, plus **35 full-time pickers**.\n\n**Calculate** the hub's total **Full-Time Equivalent (FTE)** headcount AND **explain** one operational advantage of this mixed workforce for CloudCart Logistics Plc. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Part-time weekly hours = 40 × 15 = 600 hours, which equals 600 ÷ 40 = 15 FTE. Adding the 35 full-time staff gives a total workforce of 50 FTE. Deploying 40 part-time evening pickers lets CloudCart surge packing capacity during late-afternoon next-day delivery cut-offs without paying idle daytime wages, while the 35 full-time core pickers maintain consistent warehouse leadership and low turnover.",
        markScheme: [
          {
            point: "Correct part-time FTE conversion: (40 × 15) ÷ 40 = 600 ÷ 40 = 15 FTE.",
            keywords: ["600", "15 fte", "15"],
          },
          {
            point: "Correct total FTE headcount: 15 + 35 = 50 FTE.",
            keywords: ["50 fte", "50"],
          },
          {
            point:
              "Contextual operational advantage: 40 evening pickers boost packing capacity for peak order cut-offs without paying idle daytime wages.",
            keywords: ["packing", "cut-offs", "idle", "daytime", "surge"],
          },
          {
            point:
              "Links to full-time core leadership/low turnover or lower fulfilment costs at CloudCart.",
            keywords: ["core", "leadership", "turnover", "cloudcart", "consistent"],
          },
        ],
        commonError:
          "Giving 75 (raw headcount: 40 + 35) OR giving 15 FTE while forgetting to add the 35 full-time pickers!",
        hints: [
          "Convert the 40 part-timers into FTE first: `(40 × 15 hours) ÷ 40 hours = 15 FTE`.",
          "Add the 35 full-time pickers for total FTE (50 FTE), then explain why evening part-timers + full-time core staff suit warehouse cut-offs.",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "barriers-to-communication",
        question:
          "**Case Study — HorizonTech Plc (5,200 staff across London, Tokyo and New York):** UK software directors announce an urgent security patch using colloquial UK idioms during a live 2:00 p.m. London call (`11:00 p.m. Tokyo`), leaving Japanese engineers exhausted and unclear on the deadline.\n\n**Explain** two distinct communication barriers occurring at HorizonTech Plc and recommend a targeted fix for each. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "First, geographical time-zone distance means a 2:00 p.m. London briefing forces Tokyo engineers onto an exhausting 11:00 p.m. call; HorizonTech should share concise recorded asynchronous video updates and a live cloud dashboard alongside rotating overlap slots. Second, cultural and language barriers caused by colloquial British idioms obscure the security-patch deadline; directors should switch to plain international English backed by written milestone summaries requiring two-way sign-off.",
        markScheme: [
          {
            point:
              "Barrier 1 identified in context: time-zone distance (2:00 p.m. London = 11:00 p.m. Tokyo exhausting Japanese engineers).",
            keywords: ["time-zone", "time zone", "11:00", "tokyo", "exhausting"],
          },
          {
            point:
              "Targeted fix for Barrier 1: asynchronous recorded video updates, shared cloud dashboard or rotating overlap windows.",
            keywords: ["asynchronous", "recorded", "dashboard", "rotating", "overlap"],
          },
          {
            point:
              "Barrier 2 identified in context: cultural/language barrier caused by UK idioms obscuring the security-patch deadline.",
            keywords: ["cultural", "language", "idioms", "british", "security"],
          },
          {
            point:
              "Targeted fix for Barrier 2: plain international English, cross-cultural training and explicit written confirmations with two-way sign-off.",
            keywords: ["plain", "written", "sign-off", "confirmations", "two-way"],
          },
        ],
        commonError:
          "Giving two vague remedies ('communicate better and send emails') instead of pairing EACH specific barrier (time zones + cultural idioms) with its exact remedy!",
        hints: [
          "Spot BOTH barriers planted in the case study: (1) 2 p.m. London = 11 p.m. Tokyo (`time-zone barrier`), and (2) UK idioms (`cultural/language barrier`).",
          "Pair each barrier with its exact guide fix: asynchronous briefings/rotating overlap slots + plain English with written two-way sign-off.",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "effective-communication",
        question:
          "**Case Study — FreshWave Supermarkets Plc (14,000 staff across 180 stores):** Directors are negotiating a store-restructuring plan, yet have remained completely silent for six weeks while rumours of 40 store closures race along the staffroom **grapevine**. Store sickness absences have jumped 18% and six experienced Store Managers have resigned to join rivals.\n\n**Analyse** the consequences for FreshWave Supermarkets Plc of allowing informal grapevine rumours to replace formal two-way communication. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, leaving 14,000 supermarket workers in an information vacuum fuels exaggerated redundancy panic across the grapevine, directly driving the 18% spike in sickness absences and prompting six experienced Store Managers to quit for competing chains. Replacing senior store leaders across 180 branches forces FreshWave into expensive external agency fees, slower store induction and disrupted daily shift rotas.\n\nSecond, anxious and demotivated store teams lose focus on shelf replenishment and checkout hospitality, causing service standards to slide during a delicate restructuring. Frustrated grocery shoppers switch to rival supermarkets, cutting revenue and squeezing operating profit margins at the exact moment directors need stable cash flow.",
        markScheme: [
          {
            point:
              "Consequence 1 (Morale & talent flight): Unchecked closure rumours spark anxiety, lifting sickness absences (18%) and driving six experienced Store Managers to resign.",
            keywords: ["anxiety", "panic", "18%", "absences", "quit"],
          },
          {
            point:
              "Chain 1 developed (HR & operating costs): Replacing Store Managers across 180 branches incurs high external agency fees, induction time and disrupted shift rotas.",
            keywords: ["agency", "replacement", "180", "rotas", "induction"],
          },
          {
            point:
              "AO2 context integrated throughout (FreshWave, 14,000 staff, grapevine, supermarkets, grocery).",
            keywords: ["freshwave", "14,000", "grapevine", "supermarkets", "grocery"],
          },
          {
            point:
              "Consequence 2 (Store service): Distracted, demotivated teams provide weaker shelf stocking and checkout service.",
            keywords: ["demotivated", "focus", "shelf", "checkout", "service"],
          },
          {
            point:
              "Chain 2 developed (Revenue & profit): Dissatisfied shoppers defect to rival chains, cutting sales revenue and squeezing profit margins.",
            keywords: ["shoppers", "rival", "revenue", "margins", "cash flow"],
          },
          {
            point: "Two distinct, well-developed analytical chains sustained cleanly.",
            keywords: ["first", "second", "squeezing", "competing"],
          },
        ],
        commonError:
          "Repeating 'staff feel sad and leave' twice instead of splitting into TWO distinct analytical chains (Chain 1: HR replacement/absence costs; Chain 2: weaker store service losing grocery customers & revenue).",
        hints: [
          "Use every figure in the stem: *14,000 staff*, *180 stores*, *18% sickness jump*, *6 Store Managers quitting*!",
          "Chain 1: Panic & 18% sickness + 6 Store Managers quitting → costly agency replacement & disrupted branch rotas.",
          "Chain 2: Anxious store teams → poor shelf/checkout standards → shoppers switch to rivals, squeezing margins.",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "recruitment-selection",
        question:
          "**Case Study — AeroParts Plc (3,800 employees):** AeroParts' long-serving Head of Sustainability has retired, and strict new EU aircraft-emissions regulations require specialist carbon-accounting software nobody inside AeroParts has used before. The board can either **promote a loyal internal Operations Manager** (£0 agency fee, knows all 4 factories, needs lengthy external training) OR **recruit externally** via an executive headhunter (20% fee on a £90,000 salary = £18,000, bringing immediate carbon-accounting expertise).\n\n**Justify** whether AeroParts Plc should appoint the Head of Sustainability via **internal** or **external** recruitment. *(6 marks — shortened practice; in the 4BS1 exam a Justify question carries 9 marks)*",
        marks: 6,
        modelAnswer:
          "Promoting the internal Operations Manager saves the £18,000 executive headhunter fee, ensures deep knowledge of AeroParts' four aircraft-component factories, and motivates senior managers by showcasing internal progression. However, internal promotion leaves a difficult knock-on Operations Manager vacancy to backfill and cannot deliver immediate mastery of the new EU carbon-accounting software.\n\nRecruiting externally via a specialist headhunter injects rare, ready-made carbon-accounting expertise and fresh industry best practices straight into the boardroom, avoiding crippling EU regulatory penalties—though external candidates cost £18,000 upfront, need thorough induction and carry culture-clash risk as an unknown quantity.\n\nOverall, AeroParts Plc should **recruit externally** (**AJIM**), because £18,000 is tiny relative to a 3,800-employee PLC's turnover whereas non-compliance with mandatory EU aircraft-emissions law risks far costlier fines and lost airline contracts. **It depends on** rigorous panel interviews, technical aptitude screening and structured induction across all four factories so the external appointee integrates smoothly without clashing with factory leaders.",
        markScheme: [
          {
            point:
              "Case FOR Internal: Saves £18,000 headhunter fee, understands all 4 factories and motivates existing managers via promotion.",
            keywords: ["18,000", "four", "factories", "motivates", "progression"],
          },
          {
            point:
              "Drawbacks of Internal: Creates a knock-on Operations Manager vacancy AND lacks immediate EU carbon-accounting software mastery.",
            keywords: ["knock-on", "backfill", "carbon-accounting", "mastery", "lacks"],
          },
          {
            point:
              "Case FOR External (and trade-offs): Injects ready-made specialist software skill & fresh ideas, weighed against £18k cost and culture-clash risk.",
            keywords: ["fresh", "culture-clash", "unknown quantity", "penalties", "specialist"],
          },
          {
            point:
              "Rich AO2 context throughout (AeroParts, 3,800 staff, EU aircraft-emissions, airline contracts).",
            keywords: ["aeroparts", "3,800", "aircraft", "airline", "emissions"],
          },
          {
            point:
              "Decisive AJIM verdict choosing external recruitment justified by PLC scale and mandatory EU legal compliance.",
            keywords: ["overall", "recruit externally", "mandatory", "fines"],
          },
          {
            point:
              "'It depends on' mitigating external culture-clash risk via structured panel interviews, aptitude checks and factory induction.",
            keywords: ["it depends on", "panel", "induction", "integrates", "aptitude"],
          },
        ],
        commonError:
          "Defaulting to 'promote internally because it saves £18,000' — for a 3,800-employee PLC facing mandatory EU emissions law with zero internal software expertise, saving £18,000 is false economy!",
        hints: [
          "Diagnose the strategic gap first: NOBODY inside AeroParts knows the mandatory EU carbon-accounting software!",
          "Compare £18,000 against a 3,800-staff aerospace PLC's regulatory fines and lost airline contracts—plus note the knock-on Operations Manager vacancy!",
          "Close with **AJIM**: recommend **external** recruitment, *depending on* structured screening and 4-factory induction to prevent culture clash.",
        ],
      },
      {
        id: "people-communication-recruitment-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "training-employment-law",
        question:
          "**Case Study — BudgetStay Hotels Plc (7,500 employees across 120 hotels):** Two-thirds of BudgetStay's workforce are housekeepers and receptionists earning near the statutory National Minimum Wage, while the government announces an **8% minimum wage rise** next April. Meanwhile, high staff turnover (48%/year) already costs BudgetStay £3.2m annually in recruitment and rushed induction. The Finance Director proposes offsetting the 8% wage rise by cutting all training budgets to zero and moving receptionists onto zero-hours contracts.\n\n**Evaluate** how BudgetStay Hotels Plc should respond to the 8% National Minimum Wage rise. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Because BudgetStay is highly labour-intensive—with roughly 5,000 of its 7,500 hotel staff near the statutory wage floor—an 8% minimum-wage rise sharply inflates total payroll costs (plus wage-differential pressure from supervisors), squeezing thin budget-hotel margins. Cutting training and switching receptionists onto zero-hours contracts might trim short-term cash outflows on paper.\n\nHowever, slashing training and imposing zero-hours income insecurity will worsen BudgetStay's already crippling 48% labour turnover, inflating the £3.2m annual recruitment bill while slower, inexperienced staff hurt room cleanliness and online hotel reviews across its 120 sites. In contrast, investing in structured induction and on-the-job multi-skilling raises labour productivity (rooms cleaned per hour), cutting unit labour cost even at higher hourly wages.\n\nOverall, BudgetStay should **reject** the Finance Director's zero-hours and zero-training cuts (**AJIM**) and instead offset the wage rise through productivity-focused induction/on-the-job training plus modest dynamic room-price increases. **It depends on** how price-sensitive budget travellers are—though because rival UK budget hotel chains face the exact same 8% legal wage floor, industry-wide modest price adjustments are realistic without losing market share.",
        markScheme: [
          {
            point:
              "Analyses wage-floor pressure in context: labour-intensive hotel chain (~5,000 of 7,500 staff near minimum pay) + supervisor differential pressure squeezing margins.",
            keywords: ["labour-intensive", "5,000", "differential", "margins", "payroll"],
          },
          {
            point:
              "Evaluates why Finance Director's plan backfires: zero-hours insecurity & zero training worsen 48% turnover (£3.2m bill) and damage cleanliness/reviews.",
            keywords: ["48%", "3.2m", "insecurity", "cleanliness", "reviews"],
          },
          {
            point:
              "Explains constructive productivity alternative: structured induction and on-the-job multi-skilling raise output per hour, lowering unit labour cost.",
            keywords: ["multi-skilling", "productivity", "unit labour cost", "induction", "on-the-job"],
          },
          {
            point:
              "Rich AO2 context integrated throughout (BudgetStay, 120 hotels, housekeepers, receptionists, 8%).",
            keywords: ["budgetstay", "120", "housekeepers", "receptionists", "8%"],
          },
          {
            point:
              "Decisive AJIM verdict rejecting training/zero-hours cuts in favour of productivity training plus modest room-price rises.",
            keywords: ["overall", "reject", "dynamic", "offset"],
          },
          {
            point:
              "'It depends on' guest price sensitivity and rival UK budget chains facing the exact same 8% legal wage floor.",
            keywords: ["it depends on", "price-sensitive", "rival", "identical", "market share"],
          },
        ],
        commonError:
          "Agreeing uncritically with the Finance Director's zero-hours and zero-training cuts without noticing BudgetStay ALREADY loses £3.2m/year from 48% staff turnover!",
        hints: [
          "Quantify the exposure: two-thirds of 7,500 = **5,000 staff** near the wage floor + supervisor pay-differential pressure!",
          "Show why zero-hours & zero training worsen the existing **48% turnover (£3.2m/yr)** and hurt hotel cleanliness/reviews.",
          "Close with **AJIM**: lift labour productivity via induction/multi-skilling + modest room-price tweaks (*depends on* rivals facing the identical 8% statutory hike!).",
        ],
      },
    ],
  },
];
