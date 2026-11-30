import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "marketing-and-operations-p3",
    title: "Written Paper 3 — Marketing & SME Operations (Paper 1 Focus)",
    questions: [
      {
        id: "marketing-and-operations-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "market-research-segmentation",
        question:
          "**Case Study — MeadowGlow Honey (6 employees):** MeadowGlow Honey plans to launch lavender-infused honey jars across regional farm shops. Its founder is weighing free national household-food reports against hiring interviewers for local street surveys.\n\n**Outline** one advantage to MeadowGlow Honey of using **secondary market research** before launching its new jars. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Existing published food-trend reports are quick and inexpensive to obtain, preserving cash for a tiny six-staff apiary while revealing broad regional demand for artisan honey jars.",
        markScheme: [
          {
            point: "Identifies a valid advantage of secondary research (quick/fast to gather, cheap/free or reveals macro industry trends).",
            keywords: ["quick", "inexpensive", "cheap", "free", "fast", "macro"],
          },
          {
            point: "Applies directly to MeadowGlow Honey's context (six-staff apiary, honey jars, preserving cash or regional farm-shop demand).",
            keywords: ["apiary", "honey", "six-staff", "cash", "artisan"],
          },
        ],
        commonError:
          "Writing 'secondary research is cheap and fast' generically without mentioning MeadowGlow's tiny six-employee budget or artisan honey launch (capped at 1/2 on an Outline question!).",
        hints: [
          "Edexcel 2-mark *Outline* rule: 1 clear business point + 1 explicit AO2 link to MeadowGlow Honey!",
          "Connect fast, low-cost existing reports directly to protecting cash flow for a 6-person honey business.",
        ],
      },
      {
        id: "marketing-and-operations-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "marketing-mix-4ps",
        question:
          "**Case Study — Harbour Roast Coffee (9 employees):** Harbour Roast Coffee is a Cornish micro-roastery introducing chilled cold-brew cans to surfers and beachgoers on a £600 promotional budget.\n\n**Outline** one reason why **Below-the-Line (BTL) promotion** is more suitable than **Above-the-Line (ATL) promotion** for Harbour Roast Coffee. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Targeted BTL tactics such as beachside free samples and local Instagram surfer reels fit comfortably inside the £600 limit, whereas costly mass-media television adverts waste funds reaching distant non-customers outside Cornwall.",
        markScheme: [
          {
            point: "Explains why BTL beats ATL (lower cost/fits tight budget, tightly targeted, or avoids mass-media wastage).",
            keywords: ["targeted", "samples", "waste", "tight", "budget", "costly"],
          },
          {
            point: "Applies explicitly to Harbour Roast Coffee's context (£600 limit, Cornish beachgoers/surfers, cold-brew cans or roastery).",
            keywords: ["£600", "cornwall", "surfer", "beachside", "reels"],
          },
        ],
        commonError:
          "Simply defining BTL and ATL without linking to Harbour Roast's £600 budget or Cornish surfer audience (loses the compulsory AO2 Outline mark!).",
        hints: [
          "Match the £600 budget and local Cornish beach audience to specific BTL tools (free tastings, local Instagram reels, loyalty stamps).",
          "Briefly contrast why expensive national ATL mass media would waste money on non-buyers.",
        ],
      },
      {
        id: "marketing-and-operations-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "markets-ped-competition",
        question:
          "**Explain** one way building a strong brand image and **Unique Selling Point (USP)** affects a business's **Price Elasticity of Demand (PED)** and profit margins. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "A distinctive brand identity differentiates the product so shoppers view rival offerings as poor substitutes. Because loyalty rises, quantity demanded becomes less sensitive to price hikes, making demand more price inelastic. Consequently, the firm can charge a premium price with minimal sales loss, widening its gross profit margin.",
        markScheme: [
          {
            point: "AO1 Knowledge: Identifies that strong branding/USP differentiates the product and reduces perceived substitutes.",
            keywords: ["differentiates", "substitutes", "distinctive", "loyalty"],
          },
          {
            point: "AO3 Link 1: Explains the PED shift — demand becomes more price inelastic (less sensitive to price rises).",
            keywords: ["inelastic", "less sensitive", "insensitive"],
          },
          {
            point: "AO3 Link 2: Connects inelastic demand to charging premium prices and widening Gross/Operating Profit Margins.",
            keywords: ["premium", "gross profit margin", "widening", "higher price"],
          },
        ],
        commonError:
          "Saying strong branding makes demand 'more price elastic' — reversing elasticity! Strong loyalty makes `%ΔQ < %ΔP`, which is **price inelastic** (`|PED| < 1`).",
        hints: [
          "Build a crisp 3-step logical chain: *USP reduces perceived substitutes → PED becomes more inelastic → premium pricing widens profit margin*.",
          "Double-check the direction of elasticity: loyal buyers who tolerate price hikes have **inelastic** demand!",
        ],
      },
      {
        id: "marketing-and-operations-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "production-lean-jit",
        question:
          "**Explain** one drawback to a small workshop of relying on **Job production** when customer orders grow rapidly. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Crafting every bespoke item individually from start to finish relies heavily on scarce skilled craftspeople and prevents bulk purchasing of standardised materials. As a result, output remains slow while average unit costs stay very high compared with batch methods. Consequently, long waiting lists build up and impatient buyers may defect to faster competitors.",
        markScheme: [
          {
            point: "AO1 Knowledge: Identifies a core Job production constraint (heavy reliance on expensive skilled labour, one-by-one slow assembly or zero bulk-buying economies).",
            keywords: ["skilled", "individually", "bespoke", "standardised", "scarce"],
          },
          {
            point: "AO3 Link 1: Explains the operational/cost consequence (slow output capacity and very high average unit cost).",
            keywords: ["average unit cost", "unit costs", "slow", "high cost"],
          },
          {
            point: "AO3 Link 2: Develops the commercial impact (long waiting lists, missed orders or impatient customers switching to rivals).",
            keywords: ["waiting lists", "defect", "competitors", "impatient", "switch"],
          },
        ],
        commonError:
          "Writing 'Job production has changeover downtime between runs' — machine resetting downtime is a **Batch production** drawback, NOT Job production!",
        hints: [
          "Focus on ONE drawback of making single one-off items (e.g. high skilled-labour cost and slow output).",
          "Trace the 3-step chain: *one-off skilled craft → slow capacity & high unit cost → waiting lists / lost buyers*.",
        ],
      },
      {
        id: "marketing-and-operations-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "market-research-segmentation",
        question:
          "**Case Study — TrailPaw Gear (14 employees):** TrailPaw Gear manufactures waterproof dog hiking coats in Sheffield. Currently it runs identical generic online adverts across all UK dog owners, but click-through rates are low and marketing costs are rising.\n\n**Analyse** one benefit to TrailPaw Gear of using **market segmentation** when designing its marketing mix. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Dividing UK dog owners by lifestyle and geographic region lets TrailPaw Gear focus directly on active hill-walking owners living in rainy upland counties like Yorkshire and Cumbria. Tailoring durable coat designs and geo-targeted outdoor adverts to this exact group cuts wasted promotional spend on indoor city lapdog owners. Higher ad relevance lifts conversion rates and strengthens brand loyalty, improving overall profitability.",
        markScheme: [
          {
            point: "Identifies a valid segmentation basis or targeting principle (lifestyle/behavioural, geographic, income or demographic).",
            keywords: ["lifestyle", "geographic", "upland", "dividing", "focus"],
          },
          {
            point: "Applies explicitly to TrailPaw Gear's context (hill-walking dog owners, rainy counties, waterproof coats or Sheffield).",
            keywords: ["hill-walking", "rainy", "lapdog", "yorkshire", "cumbria"],
          },
          {
            point: "Explains how tailoring the 4Ps cuts 'spray-and-pray' advertising wastage.",
            keywords: ["wasted", "tailoring", "relevance", "geo-targeted"],
          },
          {
            point: "Develops the commercial impact (higher conversion/sales, stronger loyalty or improved profitability).",
            keywords: ["conversion", "loyalty", "profitability", "sales"],
          },
        ],
        commonError:
          "Merely listing all four segmentation bases (demographic, geographic, income, behavioural) without applying ONE deeply to TrailPaw's waterproof dog coats and marketing spend.",
        hints: [
          "Pick specific bases that fit dog hiking coats (e.g. **lifestyle** hikers + **geographic** rainy rural regions).",
          "Trace the chain: *targeted segment → tailored coat & ads → stops wasting ad budget on indoor lapdog owners → higher conversion & profit*.",
        ],
      },
      {
        id: "marketing-and-operations-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "markets-ped-competition",
        question:
          "**Case Study — Dockside Bike Hire (8 employees):** Dockside Bike Hire rents leisure bicycles beside a tourist ferry pier where three competing hire kiosks stand 30 metres away charging £18 per day. Research estimates demand is price elastic (`|PED| = 2.2`).\n\n**Analyse** the likely impact on Dockside Bike Hire's **Total Revenue** if it raises daily rental fees by 15%. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Because three rival cycle kiosks operate just 30 metres away offering identical £18 rentals, tourists face abundant close substitutes and highly price elastic demand. With a magnitude of 2.2, hiking daily prices by 15% causes rental volume to plunge by 33% as day-trippers walk straight to cheaper pier rivals. Since the 33% drop in bike hires far outweighs the 15% fee increase, Total Revenue falls sharply.",
        markScheme: [
          {
            point: "Links close local substitutes (three nearby kiosks) to high price sensitivity / elastic demand.",
            keywords: ["substitutes", "rivals", "identical", "sensitive"],
          },
          {
            point: "Calculates the exact percentage fall in quantity demanded: `2.2 × 15% = 33%`.",
            keywords: ["33%", "plunge", "2.2"],
          },
          {
            point: "Applies explicitly to Dockside Bike Hire's context (day-trippers, ferry pier, bike hires or £18 kiosks).",
            keywords: ["tourists", "day-trippers", "kiosks", "hires", "pier"],
          },
          {
            point: "Concludes clearly that Total Revenue falls because `%ΔQ` (33%) outweighs `%ΔP` (15%).",
            keywords: ["outweighs", "falls", "drops", "decreases"],
          },
        ],
        commonError:
          "Claiming a 15% hire-fee increase raises Total Revenue because each bike earns more — forgetting that with `|PED| = 2.2`, volume crashes by 33%!",
        hints: [
          "Calculate `%ΔQ` first: `|PED| × %ΔP = 2.2 × 15% = 33%` drop in bike hires!",
          "Explain *why* tourists defect (three £18 kiosks 30 metres away = close substitutes) and compare `−33%` volume against `+15%` price.",
        ],
      },
      {
        id: "marketing-and-operations-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "economies-scale-quality",
        question:
          "**Case Study — Cotswold Oak Furniture (18 employees):** Cotswold Oak Furniture makes solid-oak dining tables in batches. Its carpenters are paid **piece-rate wages** per completed table. Management wants to introduce **Quality Assurance** by asking carpenters to self-inspect every joint before passing tables to varnishing.\n\n**Analyse** one challenge Cotswold Oak Furniture may face when introducing **Quality Assurance**. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Under piece-rate wages, carpenters earn strictly according to how many oak tables they finish each week, so pausing to inspect joints slows output and directly lowers their take-home pay. Without reforming payment methods and funding formal inspection training, skilled woodworkers are likely to resent the extra duties and skip checks. Consequently, faulty joints will still reach varnishing, undermining the entire assurance transition and wasting workshop training outlays.",
        markScheme: [
          {
            point: "Identifies a genuine QA implementation challenge (piece-rate pay conflict, worker resistance or upfront staff training cost).",
            keywords: ["take-home", "training", "resent", "resistance", "slows"],
          },
          {
            point: "Applies explicitly to Cotswold Oak Furniture's context (carpenters, oak tables, joints, varnishing or woodworkers).",
            keywords: ["woodworkers", "joints", "varnishing", "oak", "carpenters"],
          },
          {
            point: "Explains the behavioural mechanism (workers rush or skip self-checking to protect weekly piece-rate earnings).",
            keywords: ["skip", "rush", "earnings", "reforming", "wages"],
          },
          {
            point: "Develops the operational/financial consequence (faulty tables continue slipping through or training investment is wasted).",
            keywords: ["faulty", "undermining", "wasting", "slipping"],
          },
        ],
        commonError:
          "Explaining why Quality Assurance is *good* (less scrap) instead of answering the question asked — a **challenge** of implementing QA with piece-rate carpenters!",
        hints: [
          "Notice the deliberate clue in the case study: carpenters earn **piece-rate wages**!",
          "Trace the clash: *self-checking takes extra time → cuts piece-rate earnings → resistance & skipped checks unless pay/training changes*.",
        ],
      },
      {
        id: "marketing-and-operations-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "economies-scale-quality",
        question:
          "**Case Study — BakeHouse 24 (12 employees):** BakeHouse 24 is an independent artisan sourdough bakery located 100 metres from a national supermarket superstore that sells factory-baked loaves for £1.10 using massive purchasing and technical economies of scale.\n\n**Analyse** one way BakeHouse 24 can remain competitive against the supermarket giant. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Rather than fighting an unwinnable price war against £1.10 mass-produced bread, BakeHouse 24 can differentiate inside a high-margin niche through slow-fermented specialty loaves, warm personal counter service and rapid seasonal recipe tweaks. Offering unique heritage-grain breads that factory flow lines cannot easily match makes local customer demand more price inelastic. Loyal shoppers willingly pay £4.50 per loaf, protecting gross margins despite higher small-batch flour costs.",
        markScheme: [
          {
            point: "Identifies a realistic SME survival lever (niche differentiation, personal service, artisan quality or agility — NOT competing on bulk price).",
            keywords: ["differentiate", "niche", "personal", "agility", "specialty"],
          },
          {
            point: "Applies directly to BakeHouse 24's bakery context (sourdough/heritage-grain loaves, £1.10 supermarket bread, seasonal recipes).",
            keywords: ["loaves", "£1.10", "bread", "flour", "heritage-grain", "fermented"],
          },
          {
            point: "Explains the competitive mechanism (reduces direct substitutability and makes demand more price inelastic).",
            keywords: ["inelastic", "substitut", "match", "loyal"],
          },
          {
            point: "Links to financial survival (sustaining premium prices and wide gross profit margins despite higher unit costs).",
            keywords: ["premium", "gross margins", "margins", "unit costs"],
          },
        ],
        commonError:
          "Suggesting BakeHouse 24 should 'buy flour in bulk to beat the supermarket on price' — a 12-person bakery can NEVER match a national supermarket chain's purchasing economies of scale!",
        hints: [
          "Rule out beating a giant supermarket on price or TV ads — think about what a 12-person bakery does *better* than a factory!",
          "Link artisan product differentiation + personal service → inelastic niche demand → sustainable premium margins.",
        ],
      },
      {
        id: "marketing-and-operations-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "marketing-mix-4ps",
        question:
          "**Case Study — PureDrift Skincare (22 employees):** PureDrift Skincare spent £95,000 formulating a patented reef-safe seaweed sunscreen (total unit cost £12). Directors must decide between **price skimming** (£38 via luxury eco-boutiques) and **penetration pricing** (£16 via budget chemist chains).\n\n**Evaluate** which pricing strategy PureDrift Skincare should adopt. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Price skimming at £38 aligns with PureDrift's patented reef-safe USP, earning a generous £26 unit margin from eco-conscious early adopters with price inelastic demand so the £95,000 lab outlay is recouped quickly. Conversely, penetration pricing at £16 could grab fast mass-market share across chemist chains, yet a slim £4 unit margin delays R&D recovery, clashes with premium eco-positioning and risks capacity overload for a 22-staff firm. Overall, PureDrift should adopt price skimming first to protect boutique brand equity and finance batch growth; however, it depends on whether rival cosmetics giants launch cheaper reef-safe substitutes quickly, which would force later selective markdowns.",
        markScheme: [
          {
            point: "Analyses Price Skimming upside: patented USP + inelastic early adopters deliver £26/unit margin to recoup £95,000 R&D rapidly.",
            keywords: ["£26", "recoup", "early adopters", "inelastic", "£95,000"],
          },
          {
            point: "Analyses Penetration Pricing upside: £16 chemist price builds rapid volume and mass market share.",
            keywords: ["volume", "market share", "chemist", "mass-market"],
          },
          {
            point: "Evaluates Penetration drawback in context: slim £4 unit margin, 4Ps positioning clash or 22-staff SME capacity strain.",
            keywords: ["£4", "22-staff", "overload", "clashes", "capacity"],
          },
          {
            point: "Applies consistently to PureDrift's skincare context (patented seaweed sunscreen, eco-boutiques, £38 vs £16, £12 unit cost).",
            keywords: ["seaweed", "boutique", "eco-conscious", "reef-safe"],
          },
          {
            point: "Delivers a decisive AJIM verdict choosing price skimming (no fence-sitting).",
            keywords: ["overall", "adopt price skimming", "first", "brand equity"],
          },
          {
            point: "Provides a contextual 'It depends on' contingency (speed of rival imitation or patent enforcement).",
            keywords: ["it depends on", "rivals", "substitutes", "markdowns"],
          },
        ],
        commonError:
          "Picking penetration pricing for a 22-person patented biotech start-up without checking unit margins (£4 vs £26) or whether a tiny workshop can even supply national budget chemist chains!",
        hints: [
          "Calculate unit profit margins first: Skimming (`£38 − £12 = £26/unit`) vs Penetration (`£16 − £12 = £4/unit`) against the £95,000 R&D bill!",
          "Check **4Ps consistency** and **SME capacity** (22 employees): can they handle mass chemist volume?",
          "Conclude with **AJIM**: clear Answer + Justification + *It depends on* rival entry speed.",
        ],
      },
      {
        id: "marketing-and-operations-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "production-lean-jit",
        question:
          "**Case Study — PeakFrame Eyewear (28 employees):** PeakFrame Eyewear crafts acetate spectacles in Bristol using labour-intensive bench assembly (400 frames/week across 20 craftspeople). Orders have surged to 650 frames/week. Directors can either invest £140,000 in **capital-intensive CNC cutting machines** (lifting output to 700 frames/week with existing staff) or hire 12 extra craftspeople.\n\n**Evaluate** whether PeakFrame Eyewear should switch to more **capital-intensive production**. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Investing £140,000 in CNC cutters raises labour productivity from 20 to 35 frames per worker per week, meeting the 650-frame surge without permanently expanding payroll wages while cutting long-run average unit cost and improving precision. However, spending £140,000 strains SME cash flow, increases fixed maintenance expenses if fashion orders later dip, and risks eroding the handmade Bristol craft story prized by boutique opticians. Overall, PeakFrame should invest in CNC machinery to capture surging demand sustainably without severe wage inflation — keeping hand-finishing for bespoke hinges — though it depends on securing affordable finance and confirming the 650-frame demand is durable rather than a brief trend.",
        markScheme: [
          {
            point: "Quantifies or analyses productivity upside: rises from 20 (`400÷20`) to 35 (`700÷20`) frames/worker, lowering long-run average unit cost.",
            keywords: ["20", "35", "productivity", "average unit cost", "precision"],
          },
          {
            point: "Contrasts payroll advantage vs hiring 12 extra skilled craftspeople (avoids ongoing wage inflation and recruitment delays).",
            keywords: ["payroll", "wages", "recruitment", "inflation"],
          },
          {
            point: "Evaluates capital-intensive financial risks: £140,000 cash-flow strain and higher fixed maintenance/depreciation if demand dips.",
            keywords: ["cash flow", "fixed", "maintenance", "£140,000", "dip"],
          },
          {
            point: "Evaluates marketing/operations trade-off in context: potential dilution of handmade Bristol acetate craft USP for boutique opticians.",
            keywords: ["handmade", "bristol", "opticians", "craft", "hand-finishing"],
          },
          {
            point: "Reaches a decisive AJIM recommendation (adopt CNC automation — ideally hybrid with hand-finishing).",
            keywords: ["overall", "should invest", "sustainably", "hybrid"],
          },
          {
            point: "Adds a contextual 'It depends on' condition (durability of 650-frame demand or affordable loan/lease finance).",
            keywords: ["it depends on", "durable", "finance", "trend"],
          },
        ],
        commonError:
          "Forgetting to compute the productivity jump (`400 ÷ 20 = 20` → `700 ÷ 20 = 35` frames/worker) or ignoring the short-term £140,000 cash-flow and handmade-USP risks!",
        hints: [
          "Calculate productivity before (`400 ÷ 20 = 20`) and after CNC (`700 ÷ 20 = 35` frames per worker)!",
          "Weigh lower long-run unit cost and consistent cuts against £140,000 upfront cash outflow, higher fixed costs and handmade USP risk.",
          "Finish with **AJIM**: clear recommendation + *It depends on* whether the 650-frame surge lasts!",
        ],
      },
    ],
  },
  {
    id: "marketing-and-operations-p4",
    title: "Written Paper 4 — Portfolio Strategy, Scale & Global Operations (Paper 2 Focus)",
    questions: [
      {
        id: "marketing-and-operations-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "market-research-segmentation",
        question:
          "**Case Study — NordTech Audio Plc (1,800 employees):** Before launching noise-cancelling earbuds in Brazil, NordTech runs a 2,000-person online questionnaire alongside six in-depth listener focus groups in São Paulo.\n\n**Outline** one advantage to NordTech Audio Plc of gathering **qualitative data** alongside quantitative survey numbers. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Listener focus groups uncover the deeper reasons and emotions behind why São Paulo commuters prefer particular earbud comfort fits or bass profiles, explaining motivations that raw questionnaire percentages alone miss.",
        markScheme: [
          {
            point: "Identifies the core strength of qualitative data (explains *why*, uncovers in-depth feelings, attitudes or motivations).",
            keywords: ["why", "motivations", "emotions", "reasons", "attitudes", "feelings"],
          },
          {
            point: "Applies directly to NordTech Audio Plc's context (São Paulo listeners, earbud comfort/bass or Brazilian commuters).",
            keywords: ["são paulo", "commuters", "bass", "comfort", "earbud"],
          },
        ],
        commonError:
          "Saying qualitative data is 'easy to plot on graphs and statistically representative' — that describes **quantitative** data, NOT qualitative opinions!",
        hints: [
          "Remember: Quantitative = *how many / what %*; Qualitative = *why* (feelings, comfort, style attitudes)!",
          "Anchor your answer in São Paulo earbud listeners for the mandatory AO2 mark.",
        ],
      },
      {
        id: "marketing-and-operations-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "production-lean-jit",
        question:
          "**Case Study — SwiftBottle Plc (950 employees):** SwiftBottle Plc runs continuous 24/7 automated bottling lines filling 4 million standardised sparkling-water bottles every week for European supermarkets.\n\n**Outline** one disadvantage to SwiftBottle Plc of using **flow production**. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Because every station on the 24/7 sparkling-water conveyor is tightly interdependent, a single capping-machine jam halts all 4 million weekly bottles instantly, risking missed European supermarket delivery penalties.",
        markScheme: [
          {
            point: "Identifies a valid flow production drawback (single breakdown halts entire line, rigid/zero customisation, massive capital start-up cost or repetitive worker boredom).",
            keywords: ["breakdown", "halts", "jam", "rigid", "repetitive", "boredom", "capital"],
          },
          {
            point: "Applies explicitly to SwiftBottle Plc's context (sparkling-water conveyor/capping, 4 million bottles or European supermarkets).",
            keywords: ["sparkling-water", "capping", "conveyor", "supermarket", "4 million"],
          },
        ],
        commonError:
          "Claiming flow production creates 'high average unit cost' — flow production yields the *lowest* unit cost; focus instead on breakdown vulnerability, rigidity or staff monotony!",
        hints: [
          "Pick ONE sharp drawback (e.g. a single machine breakdown stopping the whole line, OR zero flexibility to customise bottle shapes).",
          "Apply directly to SwiftBottle's sparkling-water conveyor and supermarket deliveries for 2/2.",
        ],
      },
      {
        id: "marketing-and-operations-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "markets-ped-competition",
        question:
          "**Explain** why reducing selling price on a **price elastic** product does not automatically guarantee higher **Operating Profit** even when **Total Revenue** rises. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Cutting price when demand is price elastic triggers a larger percentage jump in units sold, expanding Total Revenue. However, manufacturing and dispatching all those extra units raises Total Variable Costs substantially while shrinking the contribution margin earned on every single unit. If total extra variable costs exceed the revenue gain, Operating Profit actually declines.",
        markScheme: [
          {
            point: "AO1 Knowledge: Confirms elastic price cut boosts volume and Total Revenue (`%ΔQ > %ΔP`).",
            keywords: ["larger", "units sold", "volume", "expanding"],
          },
          {
            point: "AO3 Link 1: Explains that producing extra units raises Total Variable Costs while narrowing unit contribution margin.",
            keywords: ["variable costs", "contribution", "shrinking", "narrowing"],
          },
          {
            point: "AO3 Link 2: Concludes that if added variable costs outstrip added revenue, Operating Profit falls.",
            keywords: ["exceed", "declines", "falls", "drops", "outstrip"],
          },
        ],
        commonError:
          "Confusing **Total Revenue** (`P × Q`) with **Operating Profit** (`Revenue − Total Costs`) — examiners specifically test whether you spot rising Total Variable Costs!",
        hints: [
          "Separate **Total Revenue** (`P × Q`) from **Profit** (`Total Revenue − Total Costs`).",
          "Trace the 3-step chain: *price cut boosts elastic volume & revenue → extra units raise Total Variable Costs & squeeze unit margin → profit can fall*.",
        ],
      },
      {
        id: "marketing-and-operations-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "economies-scale-quality",
        question:
          "**Explain** the difference between **internal economies of scale** and **external economies of scale**. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Both lower average cost per unit, yet internal economies arise directly from one individual business expanding its own output — such as winning bulk purchasing discounts or borrowing at cheaper interest rates. By contrast, external economies arise when an entire regional industry cluster expands, lowering unit costs for every local firm regardless of individual size. For example, nearby specialist component suppliers and tailored university courses reduce recruitment and transport expenses across the whole cluster.",
        markScheme: [
          {
            point: "Defines the shared outcome accurately: falling **average cost per unit** (NOT 'total costs fall').",
            keywords: ["average cost per unit", "unit costs", "average unit"],
          },
          {
            point: "Explains internal economies accurately: stem from an individual firm's own growth (with valid example like bulk buying, financial, technical or managerial).",
            keywords: ["individual", "own output", "bulk", "interest rates", "own growth"],
          },
          {
            point: "Contrasts external economies accurately: stem from the whole regional industry cluster growing, benefiting all local firms (with example like specialist suppliers, university courses or regional transport).",
            keywords: ["cluster", "whole", "university", "regional", "specialist component"],
          },
        ],
        commonError:
          "Writing 'total costs fall' instead of **average cost per unit falls**, OR calling external economies 'selling to overseas export markets'!",
        hints: [
          "Start with the golden wording: **average cost per unit** falls!",
          "Contrast *one firm growing* (Internal: PT-MF-MR) against *the whole industry cluster/region growing* (External: local suppliers, colleges, transport).",
        ],
      },
      {
        id: "marketing-and-operations-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "market-research-segmentation",
        question:
          "**Case Study — VeloSport Plc (3,400 employees):** VeloSport Plc historically let engineers invent aerodynamic cycling helmets before consulting riders, resulting in two expensive product flops. Its new CEO wants to shift to a **market-orientated** approach.\n\n**Analyse** one benefit to VeloSport Plc of becoming more **market-orientated**. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Conducting ongoing primary research with commuter and road cyclists before tooling factories identifies exact consumer priorities such as ventilation, night-visibility LEDs and comfortable weight. Designing helmets directly around verified rider wants dramatically cuts the danger of repeating costly launch failures and unsold warehouse inventory. Better product-market fit strengthens brand loyalty and supports healthier returns on R&D expenditure across global cycling markets.",
        markScheme: [
          {
            point: "Explains core feature of market orientation: researching evolving consumer wants *before* designing and manufacturing products.",
            keywords: ["before", "research", "wants", "priorities", "verified"],
          },
          {
            point: "Applies explicitly to VeloSport Plc's cycling-helmet context (commuter/road cyclists, ventilation, weight, LEDs or tooling factories).",
            keywords: ["cyclists", "ventilation", "weight", "visibility", "tooling"],
          },
          {
            point: "Explains the risk-reduction mechanism (slashes launch failure risk and avoids costly unsold helmet stock).",
            keywords: ["failure", "unsold", "inventory", "danger"],
          },
          {
            point: "Develops the commercial/financial payoff (stronger loyalty, higher sales or improved return on R&D).",
            keywords: ["loyalty", "returns", "r&d", "profit", "sales"],
          },
        ],
        commonError:
          "Describing market orientation vaguely as 'advertising more heavily' — market orientation means researching customer needs *first* to guide product design!",
        hints: [
          "Contrast VeloSport's old inward engineering flops against researching cyclist needs *before* designing helmets.",
          "Trace: *research cyclist wants first → design right ventilation/weight → lower flop & unsold stock risk → higher sales & R&D return*.",
        ],
      },
      {
        id: "marketing-and-operations-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "markets-ped-competition",
        question:
          "**Case Study — SunCoast Airlines Plc (4,100 employees):** Last year SunCoast's annual ticket sales rose by 12% (from £400m to £448m), yet total European holiday-flight spending expanded by 28%, causing SunCoast's market share to fall from 16% to 14%.\n\n**Analyse** one risk to SunCoast Airlines Plc of losing **market share** despite achieving 12% revenue growth. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Dropping from 16% to 14% proves rival budget carriers grew far faster than SunCoast and captured the bulk of new European holiday flyers. As faster-growing competitors overtake its passenger scale, those rivals unlock steeper purchasing discounts on aircraft leases, fuel hedging and prime airport landing slots. Eroding relative bargaining power squeezes SunCoast's competitiveness and threatens further route losses once holiday growth slows.",
        markScheme: [
          {
            point: "Identifies accurately that falling share means competitors grew faster and captured new market demand.",
            keywords: ["faster", "rivals", "captured", "overtake"],
          },
          {
            point: "Applies explicitly to SunCoast Airlines Plc's context (16% to 14%, European holiday flyers, aircraft leases, fuel or airport slots).",
            keywords: ["14%", "aircraft", "slots", "flyers", "budget carriers"],
          },
          {
            point: "Explains loss of market-leader / scale power (weaker supplier/airport bargaining power or smaller economies of scale relative to rivals).",
            keywords: ["bargaining", "economies of scale", "discounts", "scale"],
          },
          {
            point: "Develops the longer-term strategic impact (weaker competitiveness, margin squeeze or lost routes when market growth slows).",
            keywords: ["competitiveness", "squeezes", "routes", "slows"],
          },
        ],
        commonError:
          "Arguing 'SunCoast has no problem because its sales grew by £48m (12%)' — missing that losing relative share weakens bargaining power and lets rivals gain scale economies!",
        hints: [
          "Focus on *relative* position: rival airlines captured most of the +28% holiday boom!",
          "Link shrinking relative share → rivals win better aircraft/airport bargaining power & economies of scale → long-run squeeze on SunCoast.",
        ],
      },
      {
        id: "marketing-and-operations-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "marketing-mix-4ps",
        question:
          "**Case Study — HearthBrew Plc (2,200 employees):** HearthBrew's traditional black tea bags sit at the **Maturity** stage of the Product Life Cycle in the UK, with flat 0.5% annual growth and fierce supermarket own-label price pressure.\n\n**Analyse** one **extension strategy** HearthBrew Plc could use to prevent its tea range entering **Decline**. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "HearthBrew Plc could launch flavour and format extensions such as cold-infusion fruit tea bags aimed at younger gym-goers alongside biodegradable pyramid packaging. Repositioning the mature tea brand for chilled on-the-go hydration attracts new demographic segments that rarely brew hot black tea, reducing direct competition against cheap supermarket own-label boxes. Renewed sales momentum prolongs profitable maturity and protects HearthBrew's Cash Cow inflows.",
        markScheme: [
          {
            point: "Identifies a specific valid extension strategy (new flavours/variations, repackaging/rebranding, finding new uses or entering new export markets).",
            keywords: ["flavour", "infusion", "repackaging", "repositioning", "export", "new uses"],
          },
          {
            point: "Applies explicitly to HearthBrew Plc's context (black tea bags, chilled hydration, biodegradable packaging, supermarket own-label).",
            keywords: ["chilled", "pyramid", "hydration", "own-label", "brew"],
          },
          {
            point: "Explains how the tactic attracts fresh customer segments or differentiates from budget supermarket rivals.",
            keywords: ["younger", "segments", "differentiates", "attracts"],
          },
          {
            point: "Links to extending the Product Life Cycle (reviving sales growth, delaying Decline or protecting Cash Cow surplus).",
            keywords: ["prolongs", "cash cow", "momentum", "delay", "reviv"],
          },
        ],
        commonError:
          "Suggesting HearthBrew should 'discontinue the tea range immediately' — discontinuing is a *Decline* divestment decision, NOT an extension strategy at Maturity!",
        hints: [
          "Choose ONE concrete extension tactic (e.g. cold-infusion flavours/eco packaging OR exporting British heritage tea to Asia).",
          "Trace: *extension tactic → fresh target segment / non-price differentiation → delays Decline & protects Cash Cow cash flow*.",
        ],
      },
      {
        id: "marketing-and-operations-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "economies-scale-quality",
        question:
          "**Case Study — Helios Solar Plc (5,600 employees):** Helios Solar Plc plans to double quarterly output at its Cardiff gigafactory from 100,000 to 200,000 photovoltaic panels by installing high-speed robotic laminators and signing bulk silicon-wafer supply contracts.\n\n**Analyse** one **internal economy of scale** Helios Solar Plc is likely to gain from this expansion. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Doubling quarterly production lets Helios Solar Plc unlock purchasing economies of scale by negotiating steep bulk-buying discounts per silicon wafer from global raw-material suppliers. Because silicon accounts for a large slice of each photovoltaic panel, lower input prices per unit reduce average cost per panel substantially. Helios can then either undercut rival solar manufacturers in price-elastic utility tenders or hold prices steady to widen its operating profit margin.",
        markScheme: [
          {
            point: "Correctly names ONE specific internal economy matching the case (purchasing/bulk-buying OR technical economies of scale).",
            keywords: ["purchasing", "bulk-buying", "technical", "discounts"],
          },
          {
            point: "Applies explicitly to Helios Solar Plc's context (200,000 panels, silicon wafers, Cardiff gigafactory or robotic laminators).",
            keywords: ["silicon", "wafer", "laminators", "photovoltaic", "cardiff"],
          },
          {
            point: "States precisely that **average cost per unit / panel falls** (NOT 'total costs fall').",
            keywords: ["average cost per panel", "average unit cost", "unit cost", "per unit"],
          },
          {
            point: "Develops the strategic payoff (undercutting rivals in competitive tenders OR widening Gross/Operating Profit Margin).",
            keywords: ["undercut", "profit margin", "tenders", "widen"],
          },
        ],
        commonError:
          "Writing 'buying silicon in bulk causes Helios Solar's total costs to fall' — producing 200,000 panels ALWAYS raises Total Cost; you MUST write **average cost per panel (unit)** falls!",
        hints: [
          "Pick ONE internal economy explicitly cued in the case: **Purchasing** (bulk silicon wafers) OR **Technical** (high-speed robotic laminators).",
          "Use the Grade 9 wording **average cost per panel falls**, then link to sharper tender pricing or wider profit margins!",
        ],
      },
      {
        id: "marketing-and-operations-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "marketing-mix-4ps",
        question:
          "**Case Study — ApexRun Plc (4,800 employees):** ApexRun Plc currently sells performance running shoes worldwide through sports **wholesalers and high-street retail chains** who keep a 45% retail profit margin. Directors propose shifting 70% of sales to **direct-to-consumer e-commerce** via the ApexRun app and website.\n\n**Evaluate** whether ApexRun Plc should make this **Place** channel shift. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Shifting 70% of footwear sales onto the ApexRun app cuts out retail middlemen, allowing the Plc to capture the 45% margin previously surrendered to sports chains while collecting direct real-time runner purchase data for targeted promotion. However, cutting back high-street distribution forfeits vital physical try-on footfall, invites retaliation from angry retail chains dropping ApexRun shelves, and burdens the Plc with costly individual parcel shipping and high footwear size-return rates. Overall, ApexRun should pursue a phased omnichannel transition — growing direct app sales gradually alongside key flagship try-on stores — rather than an abrupt 70% cut; ultimately, success depends on whether app brand loyalty is strong enough to drive organic traffic without crippling digital customer-acquisition and returns expenses.",
        markScheme: [
          {
            point: "Analyses direct e-commerce financial upside: bypasses intermediaries to retain the 45% retail profit margin.",
            keywords: ["middlemen", "45%", "retain", "capture", "margin"],
          },
          {
            point: "Analyses marketing/data upside: captures direct first-party runner data and 24/7 global brand control.",
            keywords: ["data", "targeted", "control", "real-time"],
          },
          {
            point: "Evaluates operational drawback in context: individual parcel logistics and heavy shoe size-return costs without try-on.",
            keywords: ["try-on", "parcel", "return", "size-return", "logistics"],
          },
          {
            point: "Evaluates channel conflict / commercial risk: losing high-street footfall or retail chains retaliating by delisting ApexRun.",
            keywords: ["footfall", "retaliation", "shelves", "delisting"],
          },
          {
            point: "Delivers a decisive AJIM recommendation (phased omnichannel shift rather than abrupt 70% cut).",
            keywords: ["overall", "phased", "omnichannel", "flagship"],
          },
          {
            point: "Includes a contextual 'It depends on' factor (strength of direct brand pull vs digital marketing & returns costs).",
            keywords: ["depends on", "acquisition", "organic", "loyalty"],
          },
        ],
        commonError:
          "Assuming direct e-commerce increases profit by the entire 45% margin — forgetting individual parcel courier fees, high footwear sizing returns, website tech costs and lost high-street browsing!",
        hints: [
          "Weigh keeping the 45% retail margin + customer app data against try-on loss, shoe-return shipping bills and angry retail chains!",
          "Can a large global Plc run a smarter **phased omnichannel** balance (flagship try-on + direct app)?",
          "Close with **AJIM**: clear judgement + *It depends on* brand loyalty & returns control.",
        ],
      },
      {
        id: "marketing-and-operations-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "production-lean-jit",
        question:
          "**Case Study — EuroMotor Plc (8,500 employees):** EuroMotor Plc assembles electric delivery vans in Birmingham. It imports lithium battery packs by container ship from South Korea (6-week sea transit), while sourcing pressed steel body panels from suppliers 15 miles away in the West Midlands. Directors propose switching the entire factory from **buffer stocks** to **Just-in-Time (JIT)** inventory control to release £18 million of working capital.\n\n**Evaluate** whether EuroMotor Plc should adopt **JIT** across all components. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Switching to Just-in-Time slashes warehouse rent, insurance and obsolescence while freeing £18 million of working capital that can fund EV software R&D or reduce bank debt. However, applying pure JIT to South Korean lithium batteries travelling six weeks by sea leaves the Birmingham assembly line defenceless against port strikes or shipping delays, where a single stoppage halts all 8,500 staff and forfeits bulk sea-freight discounts. Overall, EuroMotor should reject factory-wide pure JIT and adopt a selective hybrid strategy: run lean JIT for bulky West Midlands steel panels 15 miles away while retaining strategic buffer stocks of imported Korean batteries. Ultimately, its success depends on contractual delivery reliability with local Midlands suppliers and embedding zero-defect TQM so incoming steel panels never halt production.",
        markScheme: [
          {
            point: "Analyses JIT financial upside: frees £18 million of working capital and cuts warehouse rent/insurance waste.",
            keywords: ["£18 million", "working capital", "warehouse", "insurance", "rent"],
          },
          {
            point: "Analyses severe supply-chain risk for Korean batteries: 6-week sea transit + zero buffer means port delays halt the Birmingham line.",
            keywords: ["six weeks", "port", "stoppage", "halts", "defenceless"],
          },
          {
            point: "Identifies additional JIT drawback: loss of bulk-buying / sea-freight economies or massive idle-labour cost across 8,500 workers.",
            keywords: ["bulk", "8,500", "freight", "discounts"],
          },
          {
            point: "Distinguishes local vs overseas component suitability explicitly (West Midlands steel 15 miles away vs South Korean sea-freighted batteries).",
            keywords: ["15 miles", "midlands", "hybrid", "selective"],
          },
          {
            point: "Delivers a clear AJIM verdict rejecting pure factory-wide JIT in favour of selective JIT for local steel + buffer stock for imported batteries.",
            keywords: ["overall", "reject", "retaining", "strategic buffer"],
          },
          {
            point: "Adds a sharp 'It depends on' operations link (local supplier reliability and zero-defect TQM quality standards).",
            keywords: ["depends on", "reliability", "tqm", "zero-defect"],
          },
        ],
        commonError:
          "Treating all van parts identically and recommending 100% JIT — failing to contrast reliable local West Midlands steel (15 miles) against vulnerable 6-week sea-freighted South Korean batteries!",
        hints: [
          "Spot the hidden Edexcel Paper 2 distinction: **West Midlands steel (15 miles)** vs **South Korean batteries (6-week sea freight)**!",
          "Weigh freeing £18m working capital against catastrophic line stoppages across 8,500 workers + lost bulk discounts.",
          "Deploy **AJIM**: recommend selective **hybrid** JIT + link *It depends on* supplier reliability and TQM!",
        ],
      },
    ],
  },
];
