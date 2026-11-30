import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "location-globalisation-external-p3",
    title: "Written Paper 3 — Location, Globalisation & Trade Extended Practice",
    questions: [
      {
        id: "location-globalisation-external-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "location-decisions",
        question:
          "**Case Study — PeakFibre Digital Ltd (14 employees):** PeakFibre Digital Ltd builds cloud accounting software in Leeds and is considering relocating from a £42,000/yr city-centre office to a rural barn with gigabit fibre broadband (£14,000/yr rent).\n\n**Outline** one reason why PeakFibre Digital Ltd can relocate to the rural barn without losing clients. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Because PeakFibre is a footloose cloud agency, gigabit broadband enables remote online delivery of its accounting software to clients anywhere, slashing annual rent by £28,000 without needing passing high-street shoppers.",
        markScheme: [
          {
            point: "Identifies footloose nature / digital infrastructure allowing remote service delivery without walk-in footfall.",
            keywords: ["footloose", "remote", "online delivery", "high-street", "walk-in"],
          },
          {
            point: "Applies explicitly to PeakFibre's context (cloud accounting software, gigabit broadband, £28,000 rent saving or Leeds barn).",
            keywords: ["accounting", "broadband", "28,000", "peakfibre", "cloud"],
          },
        ],
        commonError:
          "Writing 'the rent is cheaper' without explaining WHY a digital software firm does not depend on walk-in city-centre footfall.",
        hints: [
          "Recall the key term for a business that relies on fast broadband rather than walk-in shoppers or heavy raw materials.",
          "Tie your point directly to cloud accounting software and the £28,000 rent saving for full 2/2 marks.",
        ],
      },
      {
        id: "location-globalisation-external-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "globalisation-mncs",
        question:
          "**Case Study — Solstice Tea Ltd (19 employees):** Solstice Tea Ltd blends loose-leaf herbal teas at its single York warehouse and ships 45% of orders to online shoppers in Canada and Australia.\n\n**Outline** why Solstice Tea Ltd is classified as an **exporter** rather than a **Multinational Corporation (MNC)**. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "An MNC must own and operate production or service facilities in at least two countries, whereas Solstice Tea operates exclusively from one York warehouse and merely ships herbal tea overseas.",
        markScheme: [
          {
            point: "States accurately that an MNC owns/operates production or service bases in more than one country.",
            keywords: ["two countries", "more than one country", "facilities", "operates"],
          },
          {
            point: "Applies explicitly to Solstice Tea's single York warehouse / herbal tea shipments.",
            keywords: ["york", "herbal", "solstice", "exclusively", "warehouse"],
          },
        ],
        commonError:
          "Wrongly claiming that selling products to Canada and Australia makes a business an MNC — exporting alone does not qualify!",
        hints: [
          "Check how many countries Solstice Tea physically operates production or warehouse sites in.",
          "State the exact MNC definition (2+ countries) and contrast it with Solstice's single York site.",
        ],
      },
      {
        id: "location-globalisation-external-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "**Explain** one way an import **quota** on foreign footwear can affect domestic shoe retailers in the importing country. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "An import quota places a strict physical cap on the volume of overseas shoes permitted into the country each year. This artificial scarcity drives up wholesale buying prices and limits stock variety on shop floors. Consequently, domestic shoe retailers suffer higher Cost of Sales and squeezed profit margins, or lose price-sensitive shoppers if they raise retail prices.",
        markScheme: [
          {
            point: "AO1: Defines an import quota as a physical limit/cap on imported footwear volume.",
            keywords: ["physical cap", "physical limit", "volume", "maximum quantity"],
          },
          {
            point: "AO3 Link 1: Explains that restricted foreign supply creates scarcity, pushing wholesale prices up or limiting stock choice.",
            keywords: ["scarcity", "wholesale", "variety", "restricted"],
          },
          {
            point: "AO3 Link 2: Connects to squeezed retailer profit margins, higher Cost of Sales, or falling consumer sales after price hikes.",
            keywords: ["margins", "cost of sales", "squeezed", "price-sensitive"],
          },
        ],
        commonError:
          "Confusing a quota with a tariff by claiming the retailer pays a percentage customs tax to the government.",
        hints: [
          "Remember a quota is a PHYSICAL VOLUME CAP (not a customs tax!).",
          "Chain 3 steps: Physical cap restricts foreign shoes → scarcity raises wholesale prices/cuts range → retailer margins or sales drop.",
        ],
      },
      {
        id: "location-globalisation-external-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "**Explain** one way an increase in **corporation tax** can affect a private limited manufacturing company's long-term competitiveness. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Corporation tax is a direct tax deducted from company net profits, so a higher rate immediately shrinks after-tax retained profit. With less internal finance available, directors must delay investment in modern R&D and factory automation. Over time, older machinery leaves the manufacturer with higher unit costs than foreign rivals, weakening long-term competitiveness.",
        markScheme: [
          {
            point: "AO1: Identifies that higher corporation tax takes a bigger share of company net profits, lowering retained profit.",
            keywords: ["retained profit", "net profits", "after-tax", "direct tax"],
          },
          {
            point: "AO3 Link 1: Explains reduced internal finance available to reinvest in R&D, new equipment or automation.",
            keywords: ["reinvest", "automation", "r&d", "internal finance", "delay investment"],
          },
          {
            point: "AO3 Link 2: Connects slower innovation/older machinery to higher unit costs or lost market share against rivals.",
            keywords: ["unit costs", "rivals", "older machinery", "market share"],
          },
        ],
        commonError:
          "Confusing corporation tax with income tax (talking about falling household disposable income) or VAT (higher checkout prices).",
        hints: [
          "Corporation tax hits COMPANY NET PROFITS — never household take-home wages!",
          "Chain 3 steps: Less retained profit → less internal funding for R&D/automation → weaker efficiency and higher unit costs vs rivals.",
        ],
      },
      {
        id: "location-globalisation-external-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "**Explain** one risk to a branded sportswear business if it engages in **greenwashing** in its advertising campaigns. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Greenwashing involves exaggerating eco-friendly claims without genuine supply-chain reform, which can be exposed by journalists or environmental activists. Once uncovered, furious shoppers lose brand trust and switch to rival labels during social-media boycotts, while regulators may impose fines for misleading adverts. This causes a sharp fall in sportswear revenue and lasting damage to brand equity.",
        markScheme: [
          {
            point: "AO1: Explains greenwashing as misleading/exaggerated sustainability claims unsupported by real environmental reform.",
            keywords: ["exaggerating", "misleading", "unverified", "genuine", "exposed"],
          },
          {
            point: "AO3 Link 1: Connects exposure to consumer backlash, boycotts, loss of brand trust or regulatory fines.",
            keywords: ["boycotts", "backlash", "trust", "fines", "activists"],
          },
          {
            point: "AO3 Link 2: Connects backlash to falling sales revenue, lost market share or eroded brand equity.",
            keywords: ["revenue", "brand equity", "switch to rival", "sharp fall"],
          },
        ],
        commonError:
          "Defining greenwashing vaguely as 'polluting rivers' instead of specifically naming deceptive/exaggerated eco-marketing claims.",
        hints: [
          "State precisely what greenwashing is (exaggerated or unverified eco-claims in marketing).",
          "Chain 3 steps: Misleading eco-claims exposed → consumer boycott + regulatory fines → falling sales & damaged brand equity.",
        ],
      },
      {
        id: "location-globalisation-external-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "**Case Study — Celtic Linen Ltd (28 employees):** Celtic Linen Ltd weaves hotel bedding in Belfast using raw Belgian flax invoiced at **€12,000** per shipment. Last month **£1 = €1.20**; this month the pound **appreciates** to **£1 = €1.50**.\n\nCalculate the sterling (£) saving per shipment and **explain** how this appreciation affects Celtic Linen Ltd's domestic **Gross Profit Margin**. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "At £1 = €1.20, the flax invoice cost £10,000 (€12,000 ÷ 1.20). Following appreciation to £1 = €1.50, the same invoice costs only £8,000 (€12,000 ÷ 1.50), saving £2,000 per shipment under SPICED (Strong Pound Imports Cheaper). Because raw flax is a direct variable input, lower sterling import bills reduce Celtic Linen's Cost of Sales per bedding set. Provided UK hotel selling prices stay unchanged, its domestic Gross Profit Margin increases.",
        markScheme: [
          {
            point: "Correctly converts both invoices by dividing (€12,000 ÷ 1.20 = £10,000 and €12,000 ÷ 1.50 = £8,000).",
            keywords: ["10,000", "8,000", "10000", "8000"],
          },
          {
            point: "Correctly states the sterling saving of £2,000 per shipment (SPICED: imports cheaper).",
            keywords: ["2,000", "2000", "spiced"],
          },
          {
            point: "Explains that cheaper Belgian flax lowers direct variable Cost of Sales for bedding.",
            keywords: ["cost of sales", "variable", "bedding", "flax"],
          },
          {
            point: "Concludes that Gross Profit Margin rises if domestic UK hotel selling prices remain unchanged.",
            keywords: ["increases", "rises", "unchanged", "margin"],
          },
        ],
        commonError:
          "Multiplying €12,000 by 1.20 and 1.50 instead of dividing, or stopping at £8,000 without stating the £2,000 saving and GPM rise.",
        hints: [
          "Convert Foreign (€) → Home (£) by DIVIDING: 12,000 ÷ 1.20 = £10,000 and 12,000 ÷ 1.50 = £8,000.",
          "Link the £2,000 saving (SPICED) directly to lower Cost of Sales → higher Gross Profit Margin!",
        ],
      },
      {
        id: "location-globalisation-external-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "**Case Study — MetroBuild Ltd (65 employees):** MetroBuild Ltd is a regional civil-engineering contractor bidding for bridge repairs and road widening across northern England.\n\n**Explain** two ways increased **government infrastructure spending** could benefit MetroBuild Ltd. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "First, expanded public capital budgets generate lucrative state contracts for bridge repairs and highway widening, enabling MetroBuild to bid for large guaranteed orders that boost annual sales revenue and keep its 65 engineers busy. Second, newly upgraded motorways and freight routes cut road congestion across northern England, shortening delivery times for MetroBuild's heavy concrete lorries and lowering fuel and logistics overheads.",
        markScheme: [
          {
            point: "Benefit 1 (Demand side): Creates direct public-sector construction contracts/tenders for bridge and road projects.",
            keywords: ["contracts", "tenders", "orders", "bid"],
          },
          {
            point: "Benefit 1 developed in context: Lifts MetroBuild's revenue and workforce utilisation (65 engineers/bridge repairs).",
            keywords: ["revenue", "65", "engineers", "bridge"],
          },
          {
            point: "Benefit 2 (Supply side): Upgraded roads/motorways reduce traffic congestion and transport bottlenecks.",
            keywords: ["congestion", "motorways", "freight", "bottlenecks"],
          },
          {
            point: "Benefit 2 developed in context: Speeds up heavy lorry deliveries and lowers fuel/logistics overheads.",
            keywords: ["delivery times", "fuel", "logistics", "overheads", "lorries"],
          },
        ],
        commonError:
          "Writing only about winning government contracts twice instead of developing two distinct channels (direct contracts + lower transport/logistics costs).",
        hints: [
          "Channel 1 (Demand side): What happens to order books when the government commissions bridge and highway upgrades?",
          "Channel 2 (Supply side): How do smoother upgraded roads help MetroBuild's own lorries and logistics afterwards?",
        ],
      },
      {
        id: "location-globalisation-external-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "location-decisions",
        question:
          "**Case Study — HarbourCatch Foods Ltd (48 employees):** HarbourCatch Foods Ltd processes fresh mackerel caught off Cornwall into tinned fillets for national supermarkets. The board is choosing between a factory directly beside Newlyn fishing harbour and an inland motorway depot 190 miles east near Bristol.\n\n**Analyse** two location factors HarbourCatch Foods Ltd should weigh before choosing its factory site. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, HarbourCatch must weigh proximity to perishable raw materials. Freshly landed Cornish mackerel spoils quickly and includes heavy heads and bones discarded during filleting, making canning a bulk-reducing process. Locating right beside Newlyn harbour preserves fish quality and avoids expensive refrigerated haulage of raw waste 190 miles inland, keeping variable processing costs low.\n\nSecond, the board must analyse transport infrastructure and proximity to national supermarket distribution hubs. Bristol sits beside major M4/M5 motorway links serving nationwide grocery depots; locating near Bristol slashes outward freight times and diesel bills for finished tins compared with remote Cornish roads, speeding replenishment for major retail contracts.",
        markScheme: [
          {
            point: "Factor 1 identified: Proximity to perishable / bulk-reducing raw materials (fresh mackerel).",
            keywords: ["perishable", "bulk-reducing", "raw materials", "spoils"],
          },
          {
            point: "Factor 1 AO2 context: Fresh Cornish mackerel, Newlyn harbour, filleting waste or 190 miles.",
            keywords: ["mackerel", "newlyn", "filleting", "cornish", "190 miles"],
          },
          {
            point: "Factor 1 AO3 chain: Preserves freshness and cuts chilled haulage of discarded weight, lowering variable costs.",
            keywords: ["refrigerated", "waste", "variable", "freshness", "quality"],
          },
          {
            point: "Factor 2 identified: Transport infrastructure / motorway proximity to supermarket buyers.",
            keywords: ["motorway", "transport infrastructure", "distribution", "links"],
          },
          {
            point: "Factor 2 AO2 context: Bristol M4/M5 depot, tinned fillets, national supermarket contracts.",
            keywords: ["bristol", "tins", "grocery", "supermarket", "m4"],
          },
          {
            point: "Factor 2 AO3 chain: Cuts outward freight lead times and fuel bills, improving nationwide delivery reliability.",
            keywords: ["freight", "diesel", "replenishment", "reliability", "outward"],
          },
        ],
        commonError:
          "Discussing high-street walk-in footfall — HarbourCatch sells tinned mackerel to supermarkets, NOT directly to passing pedestrians!",
        hints: [
          "Factor 1: Why does fresh fish canning behave like a perishable, bulk-reducing industry favouring Newlyn harbour?",
          "Factor 2: What logistics advantage does Bristol's motorway network offer when distributing finished tins to national supermarkets?",
          "Develop TWO complete 3-mark contextual chains (Factor → Context → Cost/Quality/Logistics consequence).",
        ],
      },
      {
        id: "location-globalisation-external-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "globalisation-mncs",
        question:
          "**Case Study — NovaThread Plc (14,000 employees):** NovaThread Plc, a European fashion multinational, opens a large cut-and-sew garment plant in a developing economy, employing 1,800 machinists while importing Italian fabrics and repatriating 75% of profits to Milan.\n\n**Analyse** two **negative** impacts NovaThread Plc's factory could have on the **host country**. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, heavy profit repatriation drains long-term wealth out of the host economy. Because NovaThread sends 75% of after-tax earnings back to Milan shareholders while importing Italian cloth instead of buying local textiles, far less capital remains inside the developing nation to fund domestic investment, schools or local supplier growth.\n\nSecond, NovaThread's huge scale can squeeze small local tailoring SMEs and create footloose exit vulnerability. Exploiting global purchasing economies, NovaThread undercuts domestic garment workshops and pushes smaller rivals out of business; furthermore, if host wages later climb, the MNC may abruptly shut its low-skill stitching plant and relocate, leaving 1,800 machinists suddenly unemployed.",
        markScheme: [
          {
            point: "Negative Impact 1: Profit repatriation drains after-tax profits back to the MNC's home country.",
            keywords: ["repatriation", "drains", "after-tax", "shareholders"],
          },
          {
            point: "Impact 1 AO2 context: 75% sent to Milan + importing Italian fabrics instead of sourcing locally.",
            keywords: ["75%", "milan", "italian", "cloth", "local textiles"],
          },
          {
            point: "Impact 1 AO3 chain: Leaves less capital reinvested locally for host infrastructure or domestic supplier expansion.",
            keywords: ["reinvested", "capital", "domestic investment", "supplier"],
          },
          {
            point: "Negative Impact 2: Squeezing local SMEs via economies of scale OR footloose exit risk / labour exploitation.",
            keywords: ["squeeze", "economies", "footloose", "exploitation", "undercuts"],
          },
          {
            point: "Impact 2 AO2 context: Local garment workshops/tailors, 1,800 machinists, low-skill stitching plant.",
            keywords: ["1,800", "machinists", "tailoring", "workshops", "stitching"],
          },
          {
            point: "Impact 2 AO3 chain: Drives local rivals out of business or causes mass regional unemployment if NovaThread exits.",
            keywords: ["out of business", "unemployed", "relocate", "abruptly"],
          },
        ],
        commonError:
          "Writing about disadvantages for NovaThread Plc (like transport costs) instead of negative impacts on the **host country**!",
        hints: [
          "Focus 100% on drawbacks suffered by the **developing host country** — zero marks for NovaThread's own internal costs!",
          "Chain 1: Spot the planted clues — 75% profit repatriation to Milan AND imported Italian fabrics!",
          "Chain 2: Analyse squeezing local garment SMEs OR footloose exit risk for the 1,800 machinists if wages rise.",
        ],
      },
      {
        id: "location-globalisation-external-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "external-pestle-ethics",
        question:
          "**Case Study — BeanStreet Coffee Plc (420 cafés):** BeanStreet Coffee Plc faces a viral social-media boycott from a Fairtrade pressure group after journalists revealed low farm-gate bean prices in its supply chain. Switching to certified Fairtrade beans would raise variable cost by **£0.14 per cup** across **18 million cups/year**.\n\n**Justify** whether BeanStreet Coffee Plc should switch to 100% Fairtrade-certified coffee beans. *(6 marks — shortened practice; in the 4BS1 exam a Justify question carries 9 marks)*",
        marks: 6,
        modelAnswer:
          "Switching to 100% Fairtrade beans neutralises the pressure group's viral boycott across BeanStreet's 420 cafés, where commuters have dozens of rival coffee shops next door and zero switching costs. Credible third-party certification prevents greenwashing accusations, strengthens brand differentiation and motivates barista staff, allowing BeanStreet to add a modest £0.15–£0.20 ethical price premium per cup to protect contribution.\n\nHowever, paying £0.14 more per cup across 18 million cups adds £2.52 million to annual Cost of Sales. If cost-of-living pressures leave everyday commuter demand price elastic, raising café menu prices could reduce customer visits and squeeze Operating Profit Margin.\n\nOverall, BeanStreet **should switch** to certified Fairtrade beans because an escalating boycott poses a far larger revenue threat to a visible high-street chain than £2.52m in extra bean costs. **It depends on** whether BeanStreet can pass on most of the £0.14 via a small menu adjustment without losing price-sensitive commuters while highlighting audited farmer pay transparently.",
        markScheme: [
          {
            point: "Case FOR switching: Halts the viral boycott across a high-profile café chain with close substitutes and builds credible USP/morale.",
            keywords: ["boycott", "substitutes", "certification", "differentiation", "greenwashing"],
          },
          {
            point: "Quantitative AO2 application: Calculates £2.52 million extra annual cost (£0.14 × 18m cups) and uses 420 cafés context.",
            keywords: ["2.52", "0.14", "18 million", "420", "barista"],
          },
          {
            point: "Case AGAINST switching: Higher Cost of Sales squeezes margins if price-elastic commuters reject higher menu prices.",
            keywords: ["cost of sales", "price elastic", "margin", "squeeze", "menu"],
          },
          {
            point: "Weighed comparison contrasting £2.52m bean cost against catastrophic boycott revenue loss.",
            keywords: ["far larger", "threat", "premium", "commuters"],
          },
          {
            point: "Clear AJIM judgement recommending the switch rather than sitting on the fence.",
            keywords: ["overall", "should switch"],
          },
          {
            point: "'It depends on' contingency (customer PED / ability to pass on £0.14 + transparent third-party verification).",
            keywords: ["it depends on", "pass on", "audited", "transparently"],
          },
        ],
        commonError:
          "Forgetting to multiply £0.14 × 18 million = £2.52 million, or failing to explain WHY a high-street coffee chain is uniquely vulnerable to boycotts!",
        hints: [
          "Do the 3-second calculation first: £0.14 × 18,000,000 cups = **£2.52 million** extra annual variable cost!",
          "Ask why a 420-store branded café chain faces extreme boycott risk (high visibility + close substitutes on every corner).",
          "Land a balanced **AJIM** verdict: switch, *depending on* commuter Price Elasticity of Demand when passing on £0.14/cup.",
        ],
      },
    ],
  },
  {
    id: "location-globalisation-external-p4",
    title: "Written Paper 4 — Policy, External Shocks & Synoptic Evaluation",
    questions: [
      {
        id: "location-globalisation-external-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "location-decisions",
        question:
          "**Case Study — AutoRow Dealerships (32 employees):** AutoRow Dealerships plans to open a new electric-car showroom on a busy ring-road motor park right beside four rival car brands rather than on an isolated rural plot.\n\n**Outline** one advantage to AutoRow Dealerships of **clustering** beside rival car dealerships. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Clustering on the ring-road motor park creates a destination hub for comparison-shopping motorists browsing electric vehicles, drawing far more showroom visitors than an isolated rural site could attract alone.",
        markScheme: [
          {
            point: "Identifies destination hub / comparison-shopping clustering attracting greater total buyer traffic.",
            keywords: ["destination", "comparison", "visitors", "traffic", "footfall"],
          },
          {
            point: "Applies explicitly to AutoRow's context (motor park, electric vehicles, showroom or ring-road).",
            keywords: ["electric", "motorists", "showroom", "motor park", "ring-road"],
          },
        ],
        commonError:
          "Writing 'less competition' — clustering places you *closer* to rivals, winning because total destination buyer traffic expands!",
        hints: [
          "Think about how families buy an electric car — do they visit one isolated field or a motor park where they can compare several brands in one afternoon?",
          "Link comparison-shopping destination footfall directly to electric-car showroom visitors for 2/2 marks.",
        ],
      },
      {
        id: "location-globalisation-external-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "external-pestle-ethics",
        question:
          "**Case Study — VitaBite Ltd (40 employees):** VitaBite Ltd produces chilled ready meals for UK supermarkets as the national population ages and plant-based eating expands.\n\n**Outline** one way a **Social** PESTLE trend could create an opportunity for VitaBite Ltd. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Rising consumer demand for vegan and plant-based diets allows VitaBite to launch a high-margin meat-free chilled meal range, expanding supermarket listings and growing annual sales revenue.",
        markScheme: [
          {
            point: "Identifies a specific Social demographic/lifestyle opportunity (ageing population easy-cook portions OR growing vegan/plant-based health demand).",
            keywords: ["vegan", "meat-free", "senior", "elderly", "health", "nutritious"],
          },
          {
            point: "Links explicitly to VitaBite's chilled ready-meal range / supermarket listings or higher revenue.",
            keywords: ["meal range", "listings", "revenue", "vitabite", "high-margin"],
          },
        ],
        commonError:
          "Naming an Economic factor (interest rates) or Technological factor (robots) instead of a Social demographic/lifestyle trend!",
        hints: [
          "Pick ONE of the Social trends in the extract (ageing population OR plant-based wellness diets).",
          "Show how VitaBite adapts its chilled ready meals to win new supermarket sales.",
        ],
      },
      {
        id: "location-globalisation-external-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "**Explain** one reason why a large manufacturer might build a factory inside a foreign **trade bloc** rather than exporting finished goods from its home country. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Trade blocs such as the EU abolish internal customs barriers between members while charging steep external tariffs on outsiders. By assembling products inside a member country, the manufacturer bypasses those import tariffs completely and cuts cross-border shipping delays. Consequently, its finished goods remain price-competitive across every member nation, boosting sales volume and market share.",
        markScheme: [
          {
            point: "AO1: States that producing inside a trade bloc avoids external import tariffs or customs barriers.",
            keywords: ["bypasses", "avoids", "external tariffs", "import tariffs", "customs"],
          },
          {
            point: "AO3 Link 1: Explains lower landed unit costs (and/or faster delivery times) across member states.",
            keywords: ["shipping", "delays", "member", "unit costs", "tariff-free"],
          },
          {
            point: "AO3 Link 2: Connects to sharper price competitiveness, higher overseas sales volume or larger market share.",
            keywords: ["price-competitive", "sales volume", "market share", "boosting"],
          },
        ],
        commonError:
          "Saying 'there are no taxes inside a trade bloc' — firms still pay host corporation tax and VAT; they bypass external *import tariffs*!",
        hints: [
          "Recall 'tariff-jumping FDI': what happens to an external import tariff if you manufacture INSIDE the EU or USMCA?",
          "Chain 3 steps: Producing inside the bloc bypasses external tariffs → lower selling price across member countries → stronger market share.",
        ],
      },
      {
        id: "location-globalisation-external-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "**Explain** one reason why a **stronger pound (SPICED)** might cause only a tiny drop in export sales volume for a UK maker of patented surgical robots. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Under SPICED, a stronger pound makes UK surgical robots dearer in foreign currency for overseas hospitals. However, because the robots are patented and life-critical with virtually no close substitutes, overseas demand is highly price inelastic. Therefore, hospitals continue placing orders despite the higher foreign-currency price, leaving export volume almost unchanged.",
        markScheme: [
          {
            point: "AO1: Recognises that under SPICED, exports become dearer in foreign currency for overseas buyers.",
            keywords: ["dearer", "foreign currency", "more expensive", "hospitals"],
          },
          {
            point: "AO3 Link 1: Explains that patented life-critical technology has few close substitutes, making demand price inelastic.",
            keywords: ["inelastic", "substitutes", "life-critical", "unique"],
          },
          {
            point: "AO3 Link 2: Concludes that overseas hospitals still buy despite higher foreign prices, so volume barely falls.",
            keywords: ["continue placing", "unchanged", "barely", "insensitive"],
          },
        ],
        commonError:
          "Claiming SPICED makes UK exports *cheaper* instead of recognising exports get dearer while **price inelasticity (PED)** protects volume!",
        hints: [
          "First acknowledge SPICED (exports DO become dearer in foreign currency!).",
          "Now apply the Grade 9 PED nuance: why can't a foreign hospital swap a patented surgical robot for a cheap substitute?",
        ],
      },
      {
        id: "location-globalisation-external-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "**Explain** one way a rise in **Value Added Tax (VAT)** can affect a high-street fashion retailer selling price-elastic clothing. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "VAT is an indirect sales tax added onto retail clothing prices at the checkout. Because high-street fashion faces intense competition and price-elastic demand, passing the full tax rise onto shoppers causes a more-than-proportional fall in garment sales as buyers switch to cheaper rivals. Alternatively, absorbing the tax keeps shelf prices steady but directly squeezes the retailer's profit margin.",
        markScheme: [
          {
            point: "AO1: Identifies VAT as an indirect tax added to spending/retail prices of goods.",
            keywords: ["indirect", "sales tax", "checkout", "retail"],
          },
          {
            point: "AO3 Link 1: Explains that with price-elastic clothing demand, higher shelf prices drive shoppers to rival stores sharply.",
            keywords: ["more-than-proportional", "switch", "rivals", "sensitive"],
          },
          {
            point: "AO3 Link 2: Connects to falling total revenue OR squeezed profit margins if the retailer absorbs the VAT hike.",
            keywords: ["absorbs", "squeezes", "margin", "revenue"],
          },
        ],
        commonError:
          "Classifying VAT as a direct tax on company profits — VAT is an indirect tax on consumer spending!",
        hints: [
          "State clearly that VAT is an INDIRECT tax added to retail selling prices.",
          "Explain the elasticity trap: pass it on → elastic buyers leave; absorb it → profit margin shrinks!",
        ],
      },
      {
        id: "location-globalisation-external-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "**Case Study — ApexChips Plc:** ApexChips Plc operates a microchip packaging factory in Country V. In Year 1 it earns **$50 million** operating profit, pays **20% Country V corporation tax**, and repatriates **70%** of after-tax profit to its US headquarters.\n\nCalculate the **$ millions repatriated** abroad and **explain** one consequence of profit repatriation for Country V's economy. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Deducting 20% Country V corporation tax ($10 million) from $50 million leaves $40 million in after-tax profit. Repatriating 70% sends $28 million ($40m × 0.70) back to US headquarters. Because the bulk of net earnings leaks abroad instead of staying inside Country V, far less surplus capital is reinvested into expanding local cleanrooms, training domestic engineers or lifting long-run host GDP.",
        markScheme: [
          {
            point: "Correctly deducts 20% host corporation tax ($50m × 0.80 = $40 million after-tax profit).",
            keywords: ["40 million", "40m", "10 million"],
          },
          {
            point: "Correctly calculates 70% repatriated profit = $28 million.",
            keywords: ["28 million", "28m"],
          },
          {
            point: "Explains that repatriated profits flow out of the host nation to foreign headquarters/shareholders.",
            keywords: ["leaks abroad", "headquarters", "outflow", "sends"],
          },
          {
            point: "Connects outflow to reduced domestic reinvestment, slower local expansion or smaller host-country GDP gains.",
            keywords: ["reinvested", "cleanrooms", "gdp", "capital"],
          },
        ],
        commonError:
          "Taking 70% of $50 million ($35m) BEFORE subtracting the 20% host corporation tax, or reporting the $12m kept in Country V!",
        hints: [
          "Step 1: Deduct 20% host tax from $50m FIRST ($50m × 0.80 = $40m after-tax profit).",
          "Step 2: Multiply $40m by 70% ($28m), then explain how that outflow limits reinvestment inside Country V.",
        ],
      },
      {
        id: "location-globalisation-external-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "**Explain** two ways **competition law** protects smaller businesses and consumers in an industry dominated by three large rivals. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "First, competition law bans secret price-fixing cartels where the three large rivals collude to keep retail prices artificially high; heavy regulatory fines enforce fair rivalry so shoppers enjoy lower prices and genuine choice. Second, regulators block anti-competitive mergers and outlaw predatory below-cost pricing, stopping dominant incumbents from driving innovative small businesses out of the market unfairly.",
        markScheme: [
          {
            point: "Way 1: Outlaws collusive price-fixing cartels among the three large rivals.",
            keywords: ["cartels", "price-fixing", "collude", "collusion"],
          },
          {
            point: "Way 1 developed: Protects consumers from artificially high prices and preserves fair choice.",
            keywords: ["lower prices", "choice", "fines", "artificially high"],
          },
          {
            point: "Way 2: Blocks monopoly-creating mergers OR bans predatory abuse of dominant power.",
            keywords: ["mergers", "predatory", "monopoly", "abuse"],
          },
          {
            point: "Way 2 developed: Prevents dominant giants from crushing or excluding innovative small enterprises.",
            keywords: ["driving", "innovative", "unfairly", "incumbents", "small businesses"],
          },
        ],
        commonError:
          "Writing about faulty-product refunds or food-allergen labels — those belong to *consumer protection law*, NOT *competition law*!",
        hints: [
          "Keep strictly to **competition law**: (1) banning price-fixing cartels and (2) blocking monopoly mergers / predatory pricing!",
          "Show who each rule protects — consumers (fair prices/choice) and smaller businesses (fair market access).",
        ],
      },
      {
        id: "location-globalisation-external-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "**Case Study — Highland Malt Ltd (36 employees):** Highland Malt Ltd distils single-malt whisky in Scotland using 100% locally grown barley, exporting **80% of bottles** to distributors in the USA and Japan. Over six months, the pound **depreciates by 15%** against the US dollar and Japanese yen (**WPIDEC**).\n\n**Analyse** two ways this currency depreciation could benefit Highland Malt Ltd. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, under WPIDEC (Weak Pound Exports Cheaper), a 15% weaker pound makes Highland Malt's sterling-priced whisky bottles 15% cheaper in US dollars and Japanese yen. Because 80% of output goes to overseas distributors, sharper international price competitiveness lifts US and Japanese order volumes, driving higher distillery sales revenue and capacity utilisation.\n\nSecond, because Highland Malt sources 100% of its barley domestically inside Scotland, it completely avoids the imported raw-material inflation that normally hits importers under WPIDEC. Consequently, its sterling Cost of Sales stays flat while export revenue climbs — or Highland Malt can hold dollar shelf prices steady to collect extra pounds per bottle, expanding its Gross Profit Margin significantly.",
        markScheme: [
          {
            point: "Benefit 1 (Demand side — WPIDEC): 15% weaker pound lowers foreign-currency shelf prices in dollars and yen.",
            keywords: ["cheaper", "dollars", "yen", "15%", "wpidec"],
          },
          {
            point: "Benefit 1 AO2 context: Single-malt whisky bottles, 80% export share, US/Japanese distributors.",
            keywords: ["whisky", "80%", "distributors", "bottles", "distillery"],
          },
          {
            point: "Benefit 1 AO3 chain: Boosts international price competitiveness, raising export orders and total revenue.",
            keywords: ["competitiveness", "order volumes", "revenue", "utilisation"],
          },
          {
            point: "Benefit 2 (Cost & Margin advantage): Zero imported-ingredient inflation thanks to 100% local Scottish barley.",
            keywords: ["barley", "domestically", "scotland", "inflation", "flat"],
          },
          {
            point: "Benefit 2 AO3 step: Sterling Cost of Sales does not rise (or fixed foreign prices convert into more £ per bottle).",
            keywords: ["cost of sales", "extra pounds", "shelf prices"],
          },
          {
            point: "Benefit 2 AO3 outcome: Widens Gross Profit Margin and strengthens retained profit for the 36-staff distiller.",
            keywords: ["gross profit margin", "expanding", "margin"],
          },
        ],
        commonError:
          "Missing the planted 100% local Scottish barley clue — normally WPIDEC raises import bills, so sourcing locally makes this a pure margin windfall!",
        hints: [
          "Chain 1 (Export demand): Apply **WPIDEC** to the 80% US/Japan exports — cheaper in $ and ¥ → higher volume & revenue!",
          "Chain 2 (Margin insulation): Spot the planted clue — **100% locally grown Scottish barley** means £0 imported cost inflation!",
          "Show how flat domestic Cost of Sales + stronger export revenue (or higher £ conversion) widens Gross Profit Margin.",
        ],
      },
      {
        id: "location-globalisation-external-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "government-policies",
        question:
          "**Case Study — SwiftHaul Logistics Ltd (85 employees):** SwiftHaul Logistics Ltd operates 60 diesel delivery lorries financed by a **£1.8 million variable-rate bank loan**. The government raises **fuel excise duty** by 12p per litre in the same month the central bank raises **base interest rates** by 2 percentage points.\n\n**Analyse** how these two external policy changes together affect SwiftHaul Logistics Ltd. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, the 12p per litre rise in indirect fuel excise duty immediately inflates SwiftHaul's variable operating cost across all 60 diesel lorries on every delivery mile. Unless haulage contracts allow fuel surcharges, higher Cost of Sales directly compresses SwiftHaul's Gross Profit Margin and leaves it vulnerable to electric-fleet rivals.\n\nSecond, the 2 percentage point base-rate hike immediately adds £36,000 per year (£1.8m × 2%) to finance charges on SwiftHaul's variable-rate bank loan while discouraging debt-funded fleet upgrades. Simultaneously, higher interest rates cool retail spending across client stores, shrinking freight parcel volumes and creating a double profit and cash-flow squeeze.",
        markScheme: [
          {
            point: "Policy 1 (Fiscal — Indirect Tax): Identifies fuel excise duty as an indirect tax raising diesel costs per litre.",
            keywords: ["indirect", "diesel", "12p", "litre", "operating cost"],
          },
          {
            point: "Policy 1 AO2/AO3 chain: Across 60 lorries, higher variable Cost of Sales squeezes Gross Profit Margin unless surcharges pass it on.",
            keywords: ["60", "lorries", "cost of sales", "gross profit margin", "surcharges"],
          },
          {
            point: "Policy 2 (Monetary — Quantitative cost): Correctly calculates £36,000/yr extra loan interest (£1.8m × 2%).",
            keywords: ["36,000", "36000", "1.8m", "variable-rate"],
          },
          {
            point: "Policy 2 AO3 link (Investment/Demand): Higher finance charges cut net profit AND cooler consumer spending reduces haulage orders.",
            keywords: ["finance charges", "client", "freight", "upgrades", "parcel"],
          },
          {
            point: "Synoptic interaction: Highlights the combined double squeeze on both operating profit and monthly cash flow.",
            keywords: ["double", "squeeze", "cash-flow", "simultaneously"],
          },
          {
            point: "Two distinct policy chains clearly separated (fiscal fuel duty vs monetary interest rates).",
            keywords: ["first", "second"],
          },
        ],
        commonError:
          "Missing the quick £36,000 calculation (£1,800,000 × 2%) or confusing fiscal fuel duty with direct corporation tax!",
        hints: [
          "Chain 1 (Fiscal policy): 12p/litre indirect fuel duty across 60 diesel lorries → higher variable Cost of Sales → tighter Gross Profit Margin.",
          "Chain 2 (Monetary policy): Calculate 2% of the £1.8m variable-rate loan (**£36,000/yr** extra interest!) + weaker freight demand.",
          "Highlight the combined cash-flow and profit squeeze hitting SwiftHaul simultaneously!",
        ],
      },
      {
        id: "location-globalisation-external-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "location-decisions",
        question:
          "**Case Study — AeroSensor Ltd (55 employees):** AeroSensor Ltd designs precision drone navigation sensors using specialist aerospace graduates. Currently paying **£95,000/yr rent** near Bristol's aerospace cluster, AeroSensor Ltd is offered a **£60,000 regional government grant** and **£25,000/yr rent** to relocate to a coastal town with 12% unemployment and no local aerospace firms.\n\n**Evaluate** whether AeroSensor Ltd should accept the grant and relocate to the coastal town. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Relocating cuts annual fixed rent by £70,000 (£95,000 down to £25,000) while the £60,000 regional grant lowers upfront lab setup capital, slashing AeroSensor's break-even output and boosting short-term cash flow.\n\nHowever, a 12% local unemployment rate does not mean residents hold specialist aerospace engineering degrees! Leaving Bristol's aerospace cluster risks severe skills mismatch, forcing costly staff relocations or causing experienced engineers among its 55 staff to resign — delaying drone sensor innovation and damaging product quality.\n\nOverall, AeroSensor **should reject** the coastal relocation and stay near Bristol (**AJIM**), because a one-off £60,000 grant and £70,000 rent saving cannot compensate for losing specialist aerospace talent in a high-tech R&D firm. **It depends on** whether AeroSensor can operate a hybrid model — keeping its core engineering R&D hub in Bristol while moving routine sensor assembly or warehousing to a lower-rent estate nearby.",
        markScheme: [
          {
            point: "Case FOR relocating: Quantitative rent saving (£70,000/yr: £95k → £25k) + £60,000 regional grant cutting capital cost & break-even.",
            keywords: ["70,000", "60,000", "25,000", "break-even", "cash flow"],
          },
          {
            point: "Case AGAINST relocating: Skills mismatch — high 12% unemployment does not supply specialist aerospace graduates.",
            keywords: ["skills mismatch", "12%", "graduates", "talent", "degrees"],
          },
          {
            point: "Contextual AO2/AO3 risk: Losing key staff among 55 engineers or leaving Bristol's aerospace cluster slows drone sensor R&D.",
            keywords: ["55", "bristol", "drone", "resign", "innovation"],
          },
          {
            point: "Weighed comparison contrasting one-off £60k grant/rent savings against permanent R&D productivity loss.",
            keywords: ["one-off", "compensate", "high-tech", "r&d"],
          },
          {
            point: "Decisive AJIM verdict advising AeroSensor to reject full relocation.",
            keywords: ["overall", "reject", "stay"],
          },
          {
            point: "'It depends on' strategic alternative (splitting R&D in Bristol from lower-rent assembly/remote hybrid work).",
            keywords: ["it depends on", "hybrid", "assembly"],
          },
        ],
        commonError:
          "Assuming 12% unemployment means AeroSensor can easily hire cheap workers — high unemployment ≠ specialist aerospace engineering skills!",
        hints: [
          "Compute the exact annual rent saving (£95,000 − £25,000 = **£70,000/yr**) alongside the one-off £60,000 grant.",
          "Spot the Grade 9 **skills mismatch** trap: 12% coastal unemployment does NOT equal specialist aerospace graduates!",
          "Land an **AJIM** verdict weighing one-off grant/rent savings against losing Bristol's R&D talent cluster, plus a smart hybrid option!",
        ],
      },
    ],
  },
];
