import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "location-globalisation-external-m1",
    title: "Paper 1 — Core Concepts: Location, Globalisation, Exchange Rates & Policy",
    questions: [
      {
        id: "location-globalisation-external-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "location-decisions",
        question:
          "A 6-employee independent sandwich bar relies on lunchtime office workers walking past its window. Which location factor is most decisive for its survival?",
        options: [
          "Proximity to target customers and high pedestrian footfall",
          "Proximity to deep-water iron-ore shipping ports",
          "Cheap rural agricultural land 25 miles outside town",
          "Access to overseas multinational tax havens",
        ],
        answerIndex: 0,
        explanation:
          "Walk-in convenience food businesses depend directly on **proximity to the market (high pedestrian footfall)** near offices; cheap remote land would starve a sandwich bar of lunchtime customers.",
        hints: [
          "Ask how office workers buy a lunchtime sandwich — do they drive 25 miles or walk two minutes?",
          "Retail and convenience hospitality must prioritise proximity to customers.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "location-decisions",
        question:
          "What term describes a digital software or consultancy business that is not tied to raw material deposits or walk-in high-street shoppers and can locate almost anywhere with fast broadband?",
        options: ["Bulk-reducing", "Footloose", "Protectionist", "Nationalised"],
        answerIndex: 1,
        explanation:
          "A **footloose** business is free to locate wherever digital connectivity, skilled staff and office rents are attractive because it neither processes heavy raw materials nor relies on passing footfall.",
        hints: [
          "Think of the term meaning 'free to step/move anywhere' because physical transport of raw inputs isn't needed.",
          "Common examples include cloud SaaS studios, graphic designers and remote consultancies.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "globalisation-mncs",
        question:
          "Which business accurately meets the Edexcel IGCSE definition of a **Multinational Corporation (MNC)**?",
        options: [
          "A Yorkshire jam sole trader who ships gift jars to online buyers in Canada and Japan",
          "A Manchester bicycle shop that imports carbon frames from Taiwan",
          "An electronics company headquartered in Seoul that owns and operates factories in Vietnam, Poland and Mexico",
          "A state-owned regional bus operator running routes across three English counties",
        ],
        answerIndex: 2,
        explanation:
          "An **MNC** must **own and operate production or service bases in two or more countries**. Simply exporting jam from one UK kitchen or importing bike frames does NOT make a firm an MNC!",
        hints: [
          "Watch out for the classic Edexcel trap: merely exporting or importing from one country does NOT make a firm an MNC!",
          "Look for the company that physically operates facilities in multiple countries.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "When a foreign multinational builds a factory in a developing **host country**, what is meant by the drawback of **profit repatriation**?",
        options: [
          "Local domestic SMEs copy the multinational's lean production techniques",
          "The multinational trains local workers who later start their own businesses",
          "The host government collects corporation tax on factory profits",
          "The multinational sends most of its overseas subsidiary's profits back to shareholders in its home country",
        ],
        answerIndex: 3,
        explanation:
          "**Profit repatriation** occurs when an MNC transfers after-tax profits earned inside the host economy back to its home-country headquarters and shareholders rather than reinvesting them locally.",
        hints: [
          "'Repatriate' means sending something back to its home country.",
          "Think about where the MNC's headquarters and shareholders live versus where the factory sits.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trade-exchange-rates",
        question:
          "How does an import **tariff** differ from an import **quota**?",
        options: [
          "A tariff is a tax on imported goods that raises government revenue, whereas a quota is a physical cap on import quantity",
          "A tariff bans all exports completely, whereas a quota subsidises domestic wages",
          "A tariff is a physical limit on units imported, whereas a quota is a percentage customs duty",
          "A tariff lowers the retail price of foreign goods, whereas a quota lowers domestic taxes",
        ],
        answerIndex: 0,
        explanation:
          "A **tariff** places a customs tax/duty on imports (raising their landed price and earning tax revenue for the government), whereas a **quota** restricts the maximum physical volume of imports allowed in.",
        hints: [
          "Match 'tax/duty' vs 'physical quantity limit' to the right protectionist tool.",
          "Only one of the two directly generates customs tax revenue for the government.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trade-exchange-rates",
        question:
          "A UK giftware wholesaler exports a crate of teapots priced at **£600** to a retailer in New York when the exchange rate is **£1 = $1.30**. What price in US dollars ($) does the New York retailer pay (ignoring shipping)?",
        options: ["$461.54", "$601.30", "$730.00", "$780.00"],
        answerIndex: 3,
        explanation:
          "Converting Home (£) → Foreign ($): **multiply** by the exchange rate: {{£600 * 1.30 = $780.00}}. Dividing 600 by 1.30 gives the $461.54 trap!",
        hints: [
          "Since £1 buys $1.30, the number of dollars must be larger than 600.",
          "Multiply £600 × 1.30.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "The pound **appreciates** from **£1 = €1.12** to **£1 = €1.28**. Using **SPICED**, how will this affect a UK bicycle assembler that **imports** gearsets from Italy and **exports** finished bikes to France?",
        options: [
          "Italian gearsets become dearer in £ and French bike exports become cheaper in €",
          "Italian gearsets become cheaper in £ while finished UK bikes become dearer in € for French buyers",
          "Both Italian imports and French exports become cheaper",
          "Exchange-rate changes have zero effect on eurozone trade",
        ],
        answerIndex: 1,
        explanation:
          "Under **SPICED** (**S**trong **P**ound **I**mports **C**heaper **E**xports **D**earer), a stronger pound lowers the £ cost of imported Italian gearsets while raising the € price of exported UK bikes in France.",
        hints: [
          "Write out S-P-I-C-E-D: Strong Pound → Imports ______, Exports ______.",
          "Apply 'Imports' to the Italian gearsets and 'Exports' to the finished bikes sold in France!",
        ],
      },
      {
        id: "location-globalisation-external-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "government-policies",
        question:
          "Which pair consists strictly of **direct taxes** levied on household income or company profits?",
        options: [
          "Value Added Tax (VAT) and fuel duty",
          "Import tariffs and sugar excise duty",
          "Income tax and corporation tax",
          "Goods and Services Tax (GST) and airport passenger duty",
        ],
        answerIndex: 2,
        explanation:
          "**Income tax** (on wages/salaries) and **corporation tax** (on company net profits) are **direct taxes**, whereas VAT/GST, tariffs and excise duties are indirect taxes on spending.",
        hints: [
          "Direct taxes are deducted directly from earnings or profits rather than added onto product prices at checkout.",
          "Eliminate any option containing VAT, GST, tariffs or excise duties.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "The central bank raises its base **interest rate** from 3% to 6%. Which type of business is most likely to suffer the **sharpest fall** in customer demand?",
        options: [
          "A luxury kitchen showroom whose customers finance £25,000 refurbishments using loans and credit",
          "A neighbourhood pharmacy dispensing essential repeat NHS and private prescription medicines",
          "A budget discount grocer selling £0.85 own-brand tinned tomatoes and basic household staples",
          "A regulated regional municipal water utility supplying piped domestic tap water to homes",
        ],
        answerIndex: 0,
        explanation:
          "Higher interest rates raise monthly mortgage bills (squeezing disposable income) and make consumer credit costly — hitting **income-elastic, credit-financed big-ticket purchases** like £25,000 kitchens hardest.",
        hints: [
          "Ask which purchase relies heavily on household borrowing/credit and can easily be postponed!",
          "Medicines and tap water are necessities; budget grocers often gain shoppers trading down.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "The government announces an £8 billion public spending programme to electrify regional rail freight lines and upgrade motorway junctions. How does this fiscal spending most directly benefit domestic manufacturers?",
        options: [
          "It permanently eliminates corporation tax and national insurance obligations for all UK sole traders",
          "It cuts freight congestion and unit distribution costs while creating orders for engineering suppliers",
          "It forces the domestic currency to depreciate by 50% automatically across international foreign-exchange markets",
          "It legally prohibits foreign multinational manufacturers from selling consumer products through UK online portals",
        ],
        answerIndex: 1,
        explanation:
          "Government **infrastructure spending** directly boosts aggregate demand (contracts for steel/engineering suppliers) and raises supply-side efficiency by speeding up freight deliveries.",
        hints: [
          "Think about both the builders hired to upgrade the rail/roads AND the factories shipping goods along them afterwards.",
          "Infrastructure investment reduces transport bottlenecks and unit logistics costs.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "external-pestle-ethics",
        question:
          "In a **PESTLE** analysis, an ageing national population and growing consumer preference for plant-based diets fall under which category?",
        options: ["Political", "Technological", "Legal", "Social"],
        answerIndex: 3,
        explanation:
          "Demographic changes (ageing population) and lifestyle/cultural shifts (plant-based eating) are **Social** external factors in PESTLE.",
        hints: [
          "Demographics, culture, health trends and lifestyle habits all belong to one letter of PESTLE.",
          "Check P-E-S-T-L-E: Social!",
        ],
      },
      {
        id: "location-globalisation-external-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "A cosmetics company prints green leaves on its plastic bottles and advertises them as *'100% Earth-Kind'* despite increasing its fossil-plastic use by 12% behind the scenes. What term describes this practice?",
        options: ["Lean kaizen", "Greenwashing", "Import quota", "Privatisation"],
        answerIndex: 1,
        explanation:
          "**Greenwashing** is using deceptive eco-themed branding or unsubstantiated sustainability claims to mislead ethical consumers without genuine environmental improvements.",
        hints: [
          "Combines 'green' (eco image) with 'whitewashing' (covering up the truth).",
          "Regulators and pressure groups target this heavily because it misleads ethical shoppers.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "How does **competition law** protect consumers and small businesses in a market?",
        options: [
          "By guaranteeing every newly registered small business a minimum 15% Operating Profit Margin each year",
          "By banning rival firms from price-fixing cartels and blocking anti-competitive mergers that create monopolies",
          "By fixing the domestic foreign exchange rate permanently at £1 = $1.50 to stabilise export pricing",
          "By requiring every private-sector employee to join a national autocratic industry trade union",
        ],
        answerIndex: 1,
        explanation:
          "**Competition legislation** outlaws collusive price-fixing cartels, predatory pricing and anti-competitive mergers so dominant firms cannot exploit consumers or crush innovative SMEs unfairly.",
        hints: [
          "Ask what happens to prices and choice if big rivals secretly collude or merge into a single monopoly.",
          "Competition regulators police cartels, price-fixing and monopoly abuse.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "An animal-welfare **pressure group** launches a viral TikTok campaign urging shoppers to stop buying eggs from `MegaFarm Plc` until it ends caged hens. What tactic is the pressure group using?",
        options: [
          "Monetary policy base-rate tightening by the central bank",
          "A consumer boycott targeting MegaFarm Plc's sales and brand image",
          "Foreign direct investment profit repatriation to overseas parent firms",
          "Internal job rotation across supermarket shelf-stacking teams",
        ],
        answerIndex: 1,
        explanation:
          "Organising shoppers to refuse to buy a target company's products is a **consumer boycott**, directly threatening revenue and supermarket shelf listings until the firm reforms its practices.",
        hints: [
          "When customers collectively refuse to purchase a brand's goods to force ethical change, what is that campaign called?",
          "Starts with 'b' — a classic pressure-group weapon!",
        ],
      },
      {
        id: "location-globalisation-external-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "Why do heavy **bulk-reducing** manufacturers (such as timber sawmills or sugar-beet refineries) typically locate close to forests, farms or ports rather than inside city centres?",
        options: [
          "Heavy raw logs and beet cost far more to haul than processed output, so locating near sources slashes freight costs",
          "Timber sawmills depend heavily on spontaneous high-street pedestrians walking past city shop windows",
          "Prime city-centre retail land is significantly cheaper per square metre than rural industrial plots",
          "Bulk-reducing timber mills require zero electricity supply, motorway links or heavy-lorry road access",
        ],
        answerIndex: 0,
        explanation:
          "In **bulk-reducing** industries, raw inputs weigh far more than finished planks or refined sugar — locating close to **raw materials or ports** avoids paying to haul tonnes of waste bark or soil.",
        hints: [
          "Compare the weight and transport cost of raw tree trunks versus finished cut timber planks!",
          "City-centre land is expensive and congested for heavy lorries.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "globalisation-mncs",
        question:
          "Which major transport breakthrough has been a primary driver of modern **globalisation** by slashing per-unit ocean and international shipping costs?",
        options: [
          "Replacing coastal shipping ports with local high-street pedestrian zones",
          "Requiring every exporting factory to use horse-drawn regional freight carts",
          "Standardised containerisation and wide-body international air freight",
          "Imposing permanent 50% import tariffs on all cross-border raw materials",
        ],
        answerIndex: 2,
        explanation:
          "**Containerisation** (standardised steel containers moving seamlessly between ships, trains and lorries) and **wide-body air freight** slashed per-unit international transport costs, accelerating globalisation. Students sometimes confuse protectionist tariffs with globalisation drivers, when tariffs actually slow cross-border trade.",
        hints: [
          "Think about how millions of identical products travel cheaply across oceans from Asian factories to European ports.",
          "Look for the transport innovation that cuts shipping cost per unit rather than raising trade barriers.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trade-exchange-rates",
        question:
          "A Bristol florist imports Dutch tulip bulbs invoiced at **€1,800** when the exchange rate is **£1 = €1.20**. What is the sterling (£) cost of this invoice (ignoring shipping)?",
        options: ["£1,200", "£1,800", "£2,160", "£1,500"],
        answerIndex: 3,
        explanation:
          "Converting Foreign (€) back into Home (£) requires **dividing** by the exchange rate: {{1800 / 1.20 = 1500}} (**£1,500**). A common exam trap is multiplying 1,800 × 1.20 to get £2,160 — always check that since £1 buys more than €1, the pound figure must be smaller than 1,800.",
        hints: [
          "Since £1 buys €1.20, the £ amount must be smaller than 1,800.",
          "Divide €1,800 by 1.20 to convert foreign currency into pounds.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "Governments use fiscal and monetary policies to pursue four core macroeconomic objectives. Which set accurately lists all four objectives?",
        options: [
          "Economic growth, low unemployment, low stable inflation, and a healthy balance of payments",
          "Zero corporation tax, fixed exchange rates, 100% state ownership, and zero private imports",
          "Maximum high-street rents, rising fuel duties, rapid currency swings, and higher borrowing costs",
          "Unlimited bank overdrafts, cartel price-fixing, single-supplier monopolies, and zero consumer laws",
        ],
        answerIndex: 0,
        explanation:
          "The four standard macroeconomic goals are **economic growth, low unemployment, low/stable inflation, and a healthy balance of payments**. A common mistake is confusing policy *tools* (such as tax cuts or interest rates) or market failures (like cartels) with the four overarching economic objectives.",
        hints: [
          "Distinguish between macroeconomic *goals* (outcomes for the whole economy) and specific *policy tools*.",
          "Check the four classic aims: growth, jobs, stable prices and external trade balance.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "Severe droughts and extreme flooding disrupt wheat and cocoa harvests across key farming regions, forcing UK food producers to pay more for ingredients. Under which **PESTLE** category does this external shock fall?",
        options: [
          "Political trade-bloc regulation",
          "Legal competition enforcement",
          "Environmental climate disruption",
          "Technological software obsolescence",
        ],
        answerIndex: 2,
        explanation:
          "Extreme weather events disrupting primary agricultural harvests belong to the **Environmental** dimension of PESTLE, alongside carbon-net-zero targets and plastic packaging taxes. Students sometimes misclassify weather-driven cost spikes as purely Economic, missing the environmental root cause.",
        hints: [
          "Identify the root external cause of the harvest failure: drought and extreme flooding.",
          "Match climate and natural-resource disruption to its exact PESTLE letter.",
        ],
      },
      {
        id: "location-globalisation-external-m1-q20",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "location-decisions",
        question:
          "Why do many newly launched e-commerce start-ups and low-margin storage firms trade from home garages or out-of-town industrial estates rather than prime high-street premises?",
        options: [
          "Out-of-town industrial estates guarantee high daily walk-in tourist shopping traffic",
          "Prime high-street retail units are legally restricted exclusively to state-owned utilities",
          "Trading from an industrial estate exempts a company from paying VAT and income tax",
          "Lower commercial land and rent costs keep monthly fixed overheads and break-even output low",
        ],
        answerIndex: 3,
        explanation:
          "Keeping **land and rent costs** low slashes a start-up's monthly **fixed cost floor**, which directly lowers **break-even output** and reduces early cash-flow risk. Students sometimes wrongly assume lower-rent estates also generate walk-in footfall, whereas online/storage firms do not rely on passing shoppers.",
        hints: [
          "Ask how rent affects a firm's monthly fixed costs and break-even point.",
          "Online boutiques and warehouses need affordable floor space rather than high-street footfall.",
        ],
      },
    ],
  },
  {
    id: "location-globalisation-external-m2",
    title: "Paper 2 — Data, Calculations & Case-Study Application",
    questions: [
      {
        id: "location-globalisation-external-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "Manchester Roasters Ltd imports green coffee beans from Colombia invoiced at **$18,000**. Last month **£1 = $1.20**; today **£1 = $1.50**. How much **less** in sterling (£) does Manchester Roasters Ltd pay for this $18,000 shipment today?",
        options: ["£2,400", "£3,000", "£5,400", "£12,000"],
        answerIndex: 1,
        explanation:
          "Last month: {{$18000 / 1.20 = £15000}}. Today: {{$18000 / 1.50 = £12000}}. Saving = {{£15000 - £12000 = £3000}} (**SPICED**: Strong Pound Imports Cheaper!). (£12,000 is the new cost, not the saving; £5,400 comes from multiplying instead of dividing.)",
        hints: [
          "Convert $18,000 into £ at BOTH rates by dividing: 18,000 ÷ 1.20 and 18,000 ÷ 1.50.",
          "Subtract the new £ cost (£12,000) from the old £ cost (£15,000).",
        ],
      },
      {
        id: "location-globalisation-external-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "Yorkshire Bikes Ltd imports carbon rims from abroad valued at **$24,000** when **£1 = $1.25**. UK customs also levies a **15% import tariff**. What is the **total landed cost in £** (including the tariff)?",
        options: ["£19,200", "£22,080", "£27,600", "£34,500"],
        answerIndex: 1,
        explanation:
          "Pre-tariff £ value = {{$24000 / 1.25 = £19200}}. Add 15% import tariff ({{£19200 * 0.15 = £2880}}): {{£19200 + £2880 = £22080}}. (£19,200 forgets the tariff; £34,500 multiplies by 1.25 instead of dividing!)",
        hints: [
          "Step 1: Convert $24,000 → £ by dividing by 1.25 (£19,200).",
          "Step 2: Multiply £19,200 by 1.15 to include the 15% import tariff.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "The pound **depreciates** from **£1 = $1.40** to **£1 = $1.12** (**WPIDEC**). How does this currency movement affect `ScotLodge Ltd`, a boutique hotel in the Scottish Highlands that attracts American tourists and buys 100% of its food and staff locally in Scotland?",
        options: [
          "US tourists find a £250/night room falls from $350 to $280, boosting bookings while ScotLodge's local £ costs stay flat",
          "US tourists find a £250/night room rises from $280 to $350, reducing bookings",
          "ScotLodge Ltd's local Scottish food bills jump by 25% overnight",
          "ScotLodge Ltd is forced to pay an export tariff on Highland hotel rooms",
        ],
        answerIndex: 0,
        explanation:
          "Inbound foreign tourism counts as a **service export**! At $1.40, £250 cost US guests {{250 * 1.40 = $350}}; at $1.12 (**WPIDEC**), £250 costs only {{250 * 1.12 = $280}} — **Exports Cheaper** lifts bookings with zero imported input inflation because supplies are local!",
        hints: [
          "Calculate what £250 costs an American tourist at $1.40 (250 × 1.40) versus at $1.12 (250 × 1.12).",
          "Inbound tourism is an invisible EXPORT — under WPIDEC, exports become cheaper for overseas visitors!",
        ],
      },
      {
        id: "location-globalisation-external-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "Harbour Logistics Ltd has an **operating profit of £420,000** and a **£1,200,000 variable-rate bank loan**. When loan interest rises from **5% to 7.5%**, how much **after-tax profit** does Harbour Logistics Ltd earn if **corporation tax is 20%** (assuming operating profit stays £420,000)?",
        options: ["£264,000", "£288,000", "£330,000", "£336,000"],
        answerIndex: 0,
        explanation:
          "New annual interest at 7.5% = {{£1200000 * 0.075 = £90000}}. Profit before tax = {{£420000 - £90000 = £330000}}. Deduct 20% corporation tax ({{£330000 * 0.20 = £66000}}): after-tax profit = **£264,000**. (£288,000 uses the old 5% rate; £330,000 forgets corporation tax.)",
        hints: [
          "Step 1: Compute new loan interest at 7.5% on £1,200,000 (£90,000) and subtract from £420,000 (£330,000).",
          "Step 2: Deduct 20% corporation tax from £330,000.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "Craft Gelato Ltd earns **£4 contribution per tub** (fixed staff wages £48,000 at both sites). **Seafront Promenade** charges **£62,000** annual rent and sells **34,000 tubs**; **Side-Street Alley** charges **£24,000** rent and sells **22,000 tubs**. Which location yields higher annual operating profit, and by how much?",
        options: [
          "Side-Street Alley by £38,000",
          "Side-Street Alley by £10,000",
          "Seafront Promenade by £10,000",
          "Both sites earn the exact same £16,000 profit",
        ],
        answerIndex: 2,
        explanation:
          "Seafront Promenade: contribution = {{34000 * £4 = £136000}}; profit = {{£136000 - £62000 - £48000 = £26000}}. Side-Street Alley: contribution = {{22000 * £4 = £88000}}; profit = {{£88000 - £24000 - £48000 = £16000}}. Seafront Promenade wins by **£10,000** because 12,000 extra tubs (+£48,000 contribution) outweigh the £38,000 higher rent!",
        hints: [
          "Work out total contribution (tubs × £4) minus fixed costs (rent + £48,000 wages) for each site.",
          "Seafront: £136k − £110k = £26k; Side-Street: £88k − £72k = £16k.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "Why have several Chinese electric-vehicle (EV) manufacturers built or planned assembly plants inside Hungary and Spain (both EU member states) as the EU added extra import duties of up to about 35% on Chinese-built EVs?",
        options: [
          "Producing inside EU borders avoids the extra EU import duties and cuts ocean shipping lead times to European drivers",
          "Factory wages and industrial land in Western Europe are cheaper than anywhere in Asia",
          "EU member states abolish all consumer protection and environmental laws for foreign MNCs",
          "Building factories abroad turns an MNC back into an unincorporated sole trader",
        ],
        answerIndex: 0,
        explanation:
          "Setting up production **inside a trade bloc** (`tariff-jumping FDI`) allows an MNC to sell tariff-free across all EU member countries while shortening delivery times.",
        hints: [
          "What happens to the extra EU *import* duties if the car is assembled *inside* Hungary or Spain (which are in the EU)?",
          "Bypassing trade bloc tariffs is one of the classic textbook reasons firms become MNCs!",
        ],
      },
      {
        id: "location-globalisation-external-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "SolarCell Plc's Malaysian factory earns **$45 million** operating profit, pays **20% Malaysian corporation tax**, and **repatriates 70%** of after-tax profit to London while reinvesting 30% into expanding its Penang cleanroom. How much profit ($ millions) is **reinvested inside Malaysia**?",
        options: ["$9.0 million", "$10.8 million", "$13.5 million", "$25.2 million"],
        answerIndex: 1,
        explanation:
          "After-tax profit = {{$45m * (1 - 0.20) = $36.0m}}. Since 70% ($25.2m) is repatriated, **30%** is reinvested in Malaysia: {{$36.0m * 0.30 = $10.8m}}!",
        hints: [
          "Deduct 20% Malaysian corporation tax from $45m first ($36m after-tax profit).",
          "Read carefully: $25.2m (70%) is repatriated, while 30% of $36m is REINVESTED in Malaysia!",
        ],
      },
      {
        id: "location-globalisation-external-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "If the government increases **Value Added Tax (VAT)** from 20% to 23% on restaurant meals, how does this indirect tax hike affect a mid-market pizza chain facing **price-elastic** consumer demand?",
        options: [
          "Passing the 3-percentage-point VAT rise onto prices causes a more-than-proportional drop in diners, or absorbing it squeezes profit margins",
          "Diner numbers jump by 23% because VAT is paid to the restaurant's shareholders",
          "Only corporations' retained profits are taxed while menu prices and demand stay untouched",
          "Variable ingredient costs fall by 3% automatically",
        ],
        answerIndex: 0,
        explanation:
          "When demand is **price elastic**, raising VAT-inclusive menu prices drives customers away more than proportionally; if the restaurant keeps menu prices flat to protect volume, it absorbs the higher VAT out of its own net revenue, squeezing margins.",
        hints: [
          "VAT is an indirect tax added to selling prices.",
          "With price-elastic demand, shoppers are sensitive to higher prices — so either volume drops sharply or the firm absorbs the tax hit!",
        ],
      },
      {
        id: "location-globalisation-external-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "EcoSip Ltd switches from 4p plastic straws to 9p biodegradable paper straws across **2,000,000 smoothies** a year. Avoiding plastic helps EcoSip win a university catering contract that lifts annual smoothie volume by **5%** at an unchanged **£3.50 selling price** (other variable ingredient cost = **£1.21** per smoothie). What is the **net change** in EcoSip Ltd's annual total contribution?",
        options: [
          "Falls by £100,000",
          "Rises by £120,000",
          "Rises by £125,000",
          "Rises by £220,000",
        ],
        answerIndex: 1,
        explanation:
          "Before: total VC = {{£1.21 + £0.04 = £1.25}} → unit contribution = {{£3.50 - £1.25 = £2.25}} → {{2000000 * £2.25 = £4500000}}. After: total VC = {{£1.21 + £0.09 = £1.30}} → unit contribution = {{£3.50 - £1.30 = £2.20}}; new volume (+5%) = {{2100000}} → {{2100000 * £2.20 = £4620000}}. Net gain = {{£4620000 - £4500000 = +£120000}}!",
        hints: [
          "Before: unit contribution = £3.50 − (£1.21 + £0.04) = £2.25 across 2,000,000 smoothies (£4,500,000).",
          "After: unit contribution = £3.50 − (£1.21 + £0.09) = £2.20 across 2,100,000 smoothies (£4,620,000).",
        ],
      },
      {
        id: "location-globalisation-external-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "Which business is **most vulnerable** to a sudden sales collapse from a social-media **pressure-group boycott**?",
        options: [
          "A high-street branded coffee chain surrounded by rival cafés on every block",
          "A B2B tungsten-carbide drill-bit supplier holding 10-year industrial patents",
          "A state-owned regional water monopoly",
          "An emergency hospital ambulance equipment maker",
        ],
        answerIndex: 0,
        explanation:
          "Pressure-group boycotts hit hardest when the firm is a **high-profile consumer brand** AND consumers have **zero switching costs / plenty of close substitutes** (walking next door to a rival café).",
        hints: [
          "Compare consumer brand visibility AND how easily buyers can switch to an alternative in 30 seconds!",
          "Shoppers can boycott a coffee chain effortlessly; factories or hospitals cannot boycott patented drill bits or water utilities.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "MedAI Ltd (38 employees) develops radiology software for hospitals worldwide. Why might MedAI Ltd choose to locate on Cambridge Science Park despite office rents being three times higher than in a coastal resort town?",
        options: [
          "Access to specialist AI & biomedical postgraduates, research hospitals and venture-capital networks outweighs higher office rent",
          "Cambridge Science Park is next to cheap iron-ore mines and heavy container ports",
          "Software code weighs several tonnes per gigabyte to ship by lorry",
          "Locating on a science park exempts MedAI Ltd from UK employment law",
        ],
        answerIndex: 0,
        explanation:
          "Knowledge-intensive firms prioritise **availability of highly skilled specialist labour** and R&D clustering (external economies of scale) over low rent per square metre.",
        hints: [
          "What scarce resource does a 38-person medical AI software firm need most?",
          "Clustering near elite universities and research hospitals supplies specialist AI talent.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "BritChoc Ltd imports cocoa butter from West Africa priced at **$2,400 per batch** and exports luxury truffle boxes to New York at **£50 per box** (1 batch makes 120 boxes). Last year **£1 = $1.20** and BritChoc sold 120 boxes (1.00 batch). This year **£1 = $1.50**, causing US truffle orders to drop by **15%** to 102 boxes (requiring 0.85 batches of cocoa) while BritChoc keeps its **£50** sterling export price. What happens to BritChoc's **gross profit in £** (Revenue − Cocoa Cost)?",
        options: [
          "Rises from £4,000 to £4,250",
          "Falls from £4,000 to £3,500",
          "Falls from £4,000 to £3,740",
          "Stays identical at £4,000",
        ],
        answerIndex: 2,
        explanation:
          "**Last year:** Revenue = {{120 * £50 = £6000}}; 1.00 batch cocoa = {{$2400 / 1.20 = £2000}} → Gross profit = {{£6000 - £2000 = £4000}}. **This year:** Revenue = {{102 * £50 = £5100}}; 1 batch now costs {{$2400 / 1.50 = £1600}}, so 0.85 batches = {{0.85 * £1600 = £1360}} → Gross profit = {{£5100 - £1360 = £3740}}! Cheaper imported cocoa partially cushions the £900 export revenue drop.",
        hints: [
          "Last year: (120 × £50 = £6,000) minus ($2,400 ÷ 1.20 = £2,000) = £4,000.",
          "This year: 1 batch costs $2,400 ÷ 1.50 = £1,600, so 0.85 batches cost 0.85 × £1,600 = £1,360.",
          "Subtract £1,360 from this year's £5,100 (102 × £50) revenue!",
        ],
      },
      {
        id: "location-globalisation-external-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "A government cuts **income tax** on lower- and middle-income earners while simultaneously introducing a steep **carbon excise tax** on petrol and aviation fuel. Which business is best positioned to gain both higher demand AND unaffected operating costs?",
        options: [
          "A domestic short-haul budget airline",
          "A diesel road-haulage courier firm",
          "A local electric-powered cinema and bowling entertainment complex",
          "An importer of 4-litre petrol pickup trucks",
        ],
        answerIndex: 2,
        explanation:
          "Lower **income tax** boosts households' **disposable income** for local leisure (cinema/bowling), while running on electricity avoids the steep **petrol/aviation carbon duty** that hits airlines, diesel couriers and petrol trucks.",
        hints: [
          "Split the two policies: (1) higher household disposable income + (2) dearer petrol & jet fuel.",
          "Which business benefits from leisure spending WITHOUT burning petrol or jet fuel?",
        ],
      },
      {
        id: "location-globalisation-external-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "How can strict **consumer protection legislation** (requiring accurate food-allergen labelling and 2-year electronics warranties) benefit a reputable domestic manufacturer in the long run?",
        options: [
          "It immediately eliminates all laboratory quality-testing, warranty and packaging expenses for UK factories",
          "It builds shopper confidence and stops rogue rivals undercutting reputable firms with unsafe, mislabelled goods",
          "It legally allows domestic manufacturers to coordinate prices through an industry-wide price-fixing cartel",
          "It exempts compliant domestic manufacturers from paying corporation tax and VAT on all UK sales",
        ],
        answerIndex: 1,
        explanation:
          "Although testing and labelling add compliance costs, consumer law **levels the competitive playing field** by banning unsafe/fake cut-price imports and boosting shopper trust.",
        hints: [
          "Think beyond short-term compliance costs: who gets driven OUT of the market when strict safety/allergen laws are enforced?",
          "Reputable firms gain trust and no longer get undercut by dishonest corners-cutters.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "How does **globalisation** pose BOTH an opportunity and a threat to a 35-employee Scottish cashmere knitwear firm (`GlenKnit Ltd`)?",
        options: [
          "Opportunity to sell high-margin jumpers online in Tokyo and New York, plus the threat of cheap imported knitwear at home",
          "Opportunity to convert into a state-owned public corporation, plus the threat of unlimited personal liability for staff",
          "Opportunity to impose private import quotas blocking all UK rivals, plus the threat of higher local council rates",
          "Globalisation affects only multinational Paper 2 PLCs over 250 staff and never impacts small UK exporters",
        ],
        answerIndex: 0,
        explanation:
          "Globalisation is a two-way street even for Paper 1 SMEs: **global e-commerce** opens lucrative niche export markets (Tokyo/New York), while freer trade exposes domestic shelves to **cheaper overseas competitors**.",
        hints: [
          "Remember globalisation works in BOTH directions: selling out to the world AND world rivals selling into your home market!",
          "Match both halves to a 35-staff luxury Scottish knitwear maker.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "NorthTech Ltd opens an electronics testing lab in a regional enterprise zone. The lab fit-out costs **£250,000**, toward which the government pays a **30% regional location grant**, plus reduces NorthTech's business rates by **£15,000 per year** for 2 years. What is the **total direct financial support (£)** NorthTech Ltd receives over the 2 years?",
        options: ["£75,000", "£90,000", "£175,000", "£105,000"],
        answerIndex: 3,
        explanation:
          "Regional location grant = {{£250000 * 0.30 = £75000}}. Two years of business-rate relief = {{2 * £15000 = £30000}}. Total direct government support = {{£75000 + £30000 = £105000}}. Common traps are forgetting the rate relief (£75,000), counting only 1 year of relief (£90,000), or reporting the £175,000 net fit-out cost NorthTech pays itself.",
        hints: [
          "Step 1: Calculate the 30% upfront grant on the £250,000 lab fit-out (£75,000).",
          "Step 2: Add TWO full years of £15,000 annual business-rate relief (£30,000).",
        ],
      },
      {
        id: "location-globalisation-external-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "A multinational electronics group instructs its factory in high-tax Country H to pay inflated internal licensing fees to a sister subsidiary registered in a 2%-tax island jurisdiction. Which host-country drawback of MNCs does this illustrate?",
        options: [
          "Skills and technology transfer raising host-country workforce productivity",
          "Improved host-country balance of payments from rising finished-goods exports",
          "Tax avoidance through transfer pricing that deprives the host government of corporation tax",
          "Regional enterprise grants lowering upfront capital start-up costs for local SMEs",
        ],
        answerIndex: 2,
        explanation:
          "Using artificial internal fees (**transfer pricing**) shifts declared profits out of the high-tax host country into low-tax havens, shrinking host **corporation tax** receipts. Students often confuse this with legitimate profit repatriation (sending *after-tax* profit home), whereas transfer pricing reduces tax paid in the host country in the first place.",
        hints: [
          "Ask what happens to the Country H factory's declared taxable profit when it pays inflated fees to a 2%-tax sister company.",
          "Look for the textbook drawback linking artificial internal pricing to lost host-country tax revenue.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "Edinburgh Woollen Co exports tartan scarves priced at **£80 each** to a department store in Tokyo. Over three months, the pound **depreciates** from **£1 = ¥200** to **£1 = ¥175** (**WPIDEC**). How does the yen price per scarf change for the Tokyo store?",
        options: [
          "Rises by ¥2,000 (from ¥14,000 to ¥16,000), hurting Japanese demand",
          "Stays unchanged at ¥16,000 because the £80 sterling invoice did not change",
          "Falls by ¥25 (from ¥200 to ¥175), leaving sales revenue unaffected",
          "Falls by ¥2,000 (from ¥16,000 to ¥14,000), boosting Japanese price competitiveness",
        ],
        answerIndex: 3,
        explanation:
          "Old yen price = {{80 * 200 = 16000}} (¥16,000). New yen price = {{80 * 175 = 14000}} (¥14,000). Under **WPIDEC** (Weak Pound Exports Cheaper), each scarf becomes **¥2,000 cheaper** in Tokyo, boosting export demand. A frequent trap is reversing the before/after prices or subtracting 200 − 175 = ¥25 without multiplying by £80.",
        hints: [
          "Multiply £80 by the old rate (200) and by the new rate (175) to convert Home (£) → Foreign (¥).",
          "Apply **WPIDEC**: a weaker pound makes UK exports CHEAPER in Japanese yen!",
        ],
      },
      {
        id: "location-globalisation-external-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "Maya earns a gross annual salary of **£45,000** and previously paid **£9,000** in direct income tax. Following government and central-bank changes, her annual income tax rises to **£10,350** and higher interest rates increase her variable mortgage repayments by **£125 per month**. By how much (£) does Maya's annual discretionary spending money fall?",
        options: ["£1,350", "£1,500", "£2,850", "£3,450"],
        answerIndex: 2,
        explanation:
          "Higher direct income tax cuts disposable income by {{£10350 - £9000 = £1350}}. Higher variable mortgage repayments take an extra {{12 * £125 = £1500}} per year. Combined annual squeeze = {{£1350 + £1500 = £2850}}. Common errors are forgetting to multiply the £125 monthly mortgage jump by 12 months or counting only the tax increase (£1,350).",
        hints: [
          "Step 1: Find the increase in annual income tax (£10,350 − £9,000 = £1,350).",
          "Step 2: Annualise the £125/month mortgage rise (£125 × 12 = £1,500) and add both together.",
        ],
      },
      {
        id: "location-globalisation-external-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "external-pestle-ethics",
        question:
          "FairStitch Ltd sells **40,000 organic hoodies** per year at **£40 each** (`variable cost = £18`). Paying a certified living wage across its overseas factory raises variable cost by **£3 per hoodie** and adds **£20,000 per year** in independent audit fixed fees. If ethical branding allows FairStitch to raise its price to **£44** while keeping volume at **40,000 hoodies**, what is the **net change** in annual operating profit?",
        options: [
          "Falls by £140,000 per year",
          "Falls by £20,000 per year",
          "Rises by £40,000 per year",
          "Rises by £20,000 per year",
        ],
        answerIndex: 3,
        explanation:
          "Old unit contribution = {{£40 - £18 = £22}}. New unit contribution = {{£44 - (£18 + £3) = £23}} — gaining **£1 per hoodie**, or {{40000 * £1 = £40000}} extra total contribution. Deducting the £20,000 annual audit fixed fee leaves a net operating profit rise of **£20,000** ({{£40000 - £20000}}). The £40,000 distractor forgets the fixed audit fee, while −£140,000 ignores the £4 ethical price premium.",
        hints: [
          "Compare old unit contribution (£40 − £18 = £22) with new unit contribution (£44 − £21 = £23).",
          "Multiply the £1 gain per hoodie by 40,000 hoodies (+£40,000 contribution).",
          "Don't forget to subtract the £20,000 annual third-party audit fixed fee!",
        ],
      },
    ],
  },
  {
    id: "location-globalisation-external-m3",
    title: "Paper 3 — Grade 9 Exam Traps, Strategy & Synoptic Judgement",
    questions: [
      {
        id: "location-globalisation-external-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "MedValve Plc exports patented titanium heart valves from Oxford to US hospitals at **£2,000 per valve**. Over six months the pound appreciates sharply from **£1 = $1.20** to **£1 = $1.50** (**SPICED**), raising the dollar price by 25% ($2,400 → $3,000), yet MedValve Plc's US sales volume drops by only **2%**. What explains MedValve Plc's resilience?",
        options: [
          "Heart valves have highly price-elastic demand with dozens of cheap supermarket substitutes",
          "A stronger pound makes UK exports 25% cheaper in US dollars",
          "US hospitals pay UK corporation tax on Oxford exports",
          "Patented life-saving medical devices face highly price-inelastic demand, so hospitals continue buying despite the 25% higher dollar price",
        ],
        answerIndex: 3,
        explanation:
          "**Grade 9 Evaluation Pivot:** **SPICED** makes exports dearer in foreign currency, *but* how badly volume falls **depends on Price Elasticity of Demand (PED)**! Patented life-saving heart valves have almost no substitutes (**price inelastic**), so volume barely moves (−2%).",
        hints: [
          "Check the % change in quantity (−2%) versus the % change in dollar price (+25%)!",
          "Why can't a US cardiac surgeon swap a patented titanium heart valve for a cheap substitute?",
          "Price inelasticity of demand shields unique/patented exporters from SPICED!",
        ],
      },
      {
        id: "location-globalisation-external-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "government-policies",
        question:
          "Central bank base rates jump from **2.0% to 6.0%**. Compare `Firm DebtHeavy` (luxury motorhomes sold on finance; £8m variable-rate bank loan) with `Firm CashKing` (budget bicycle repair parts; £0 debt and £3m cash held in an instant-access business savings account). Which synoptic evaluation is accurate?",
        options: [
          "Both businesses suffer identical percentage falls in net profit because higher rates hit every firm identically",
          "DebtHeavy suffers a double squeeze (credit-sale drop + £320k loan interest), while CashKing gains £120k deposit interest and bike-repair demand",
          "CashKing must pay £120k extra bank loan interest while DebtHeavy sees credit-funded luxury motorhome orders surge",
          "Central-bank interest-rate rises affect commercial banks alone and never alter non-financial firms' income statements",
        ],
        answerIndex: 1,
        explanation:
          "Extra 4 percentage points on `DebtHeavy`'s £8m loan = {{£8m * 0.04 = £320000}} higher interest cost ON TOP of collapsing motorhome credit sales; meanwhile `CashKing` earns {{£3m * 0.04 = £120000}} *more* savings interest and benefits as squeezed commuters repair bikes!",
        hints: [
          "Compute 4% (6% − 2%) on `DebtHeavy`'s £8m loan (£320k cost) AND on `CashKing`'s £3m cash deposit (£120k extra interest earned!).",
          "Contrast demand for credit-funded luxury motorhomes against budget DIY bike repairs during a squeeze.",
          "This gearing + income-elasticity contrast is pure Grade 9 evaluation!",
        ],
      },
      {
        id: "location-globalisation-external-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "A student writes in an exam: *'When the exchange rate changes from £1 = $1.45 to £1 = $1.18, the pound has got stronger because 1.18 is closer to 1.00.'* What is wrong with this reasoning?",
        options: [
          "Nothing is wrong — moving numerically closer to 1.00 always signifies a domestic currency appreciation under SPICED",
          "A rate of £1 = $1.18 proves the US dollar has been pegged permanently to sterling and cannot float further",
          "A drop from $1.45 to $1.18 represents a customs import quota rather than a foreign-exchange rate fluctuation",
          "£1 buys fewer dollars ($1.18 vs $1.45), so the pound has **depreciated (WPIDEC)** — making imports dearer and exports cheaper",
        ],
        answerIndex: 3,
        explanation:
          "Always read `£1 = $X` as *'How many dollars can £1 buy?'* Buying only **$1.18** instead of **$1.45** means £1 has lost purchasing power — **depreciation (WPIDEC)**!",
        hints: [
          "Read '£1 = $1.45' as 'One pound buys 1 dollar and 45 cents'.",
          "If tomorrow £1 buys only 1 dollar and 18 cents, is the pound stronger or weaker?",
        ],
      },
      {
        id: "location-globalisation-external-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "WatchMaker Ltd (in London) imports Swiss movements priced at **CHF 180 each** and exports finished watches to New York at **$650 each** (holding its $650 US price fixed!). Other UK assembly cost is **£120 per watch**. Yesterday **£1 = CHF 1.20** and **£1 = $1.30**. Today the pound **depreciates** against both currencies to **£1 = CHF 1.00** and **£1 = $1.00**. What happens to WatchMaker Ltd's **gross profit in £ per watch**?",
        options: [
          "Rises from £230 to £350 per watch",
          "Falls from £230 to £180 per watch",
          "Stays unchanged at £230 per watch",
          "Turns into a £50 loss per watch",
        ],
        answerIndex: 0,
        explanation:
          "**Yesterday:** £ revenue = {{$650 / 1.30 = £500}}; Swiss movement = {{180 / 1.20 = £150}}; UK assembly = £120 → Profit = {{£500 - £150 - £120 = £230}}. **Today (£1 = 1.00):** £ revenue from $650 = {{$650 / 1.00 = £650}}; Swiss movement = {{180 / 1.00 = £180}}; UK assembly = £120 → Profit = {{£650 - £180 - £120 = £350}}! Because the $650 export value exceeds the CHF 180 imported part, a weaker pound boosts £ revenue (+£150) far more than it raises £ import cost (+£30)!",
        hints: [
          "Careful: WatchMaker invoices US buyers in DOLLARS ($650), so convert $650 → £ by dividing!",
          "Yesterday: ($650/1.30 = £500) − (180/1.20 = £150) − £120 = £230.",
          "Today: ($650/1.00 = £650) − (180/1.00 = £180) − £120 = £350!",
        ],
      },
      {
        id: "location-globalisation-external-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "In a 12-mark Paper 2 essay asking *'Evaluate whether the Indonesian government should offer a 5-year corporation tax holiday to attract a multinational battery gigafactory'*, which **AJIM** conclusion earns top-band AO4 marks?",
        options: [
          "Tax holidays bring both economic advantages and fiscal drawbacks, so the Indonesian government cannot realistically decide either way",
          "Reject all foreign multinationals permanently because every overseas gigafactory automatically wipes out domestic Indonesian SMEs",
          "Grant the tax holiday for skilled jobs, exports and local supplier multipliers — PROVIDED the contract enforces local sourcing, clean waste and minimum stay rules",
          "Offer the tax holiday immediately because the Indonesian central government trades as an unincorporated sole trader with unlimited liability",
        ],
        answerIndex: 2,
        explanation:
          "Top-band **AJIM** makes a clear judgement, weighs long-run jobs/exports/skills against forgone short-run tax and profit repatriation, and attaches smart **host-government contract conditions** (*It depends on...*).",
        hints: [
          "Eliminate fence-sitting ('cannot decide') and extreme blanket statements immediately.",
          "Look for weighed host-country pros vs cons PLUS enforceable policy conditions (*It depends on*).",
        ],
      },
      {
        id: "location-globalisation-external-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "A regional government offers a **£50,000 start-up grant** to firms opening in a remote former mining valley with 11% unemployment. Why might a **biotech gene-sequencing start-up** still refuse to locate there?",
        options: [
          "Government regional grants must always be repaid with 40% compound interest every month",
          "Gene-sequencing biotech labs rely heavily on walk-in high-street pedestrian tourist footfall",
          "A £50,000 one-off grant cannot offset a local labour pool lacking PhD biologists and lab facilities",
          "Unemployed former industrial workers are legally barred from employment in private limited companies",
        ],
        answerIndex: 2,
        explanation:
          "Location grants are **one-off capital sweeteners**; if **skills mismatch** means the firm cannot recruit specialist PhD scientists locally, productivity fails every single year.",
        hints: [
          "Distinguish between *high unemployment* (lots of available workers) and *possessing the right specialist skills*!",
          "Can a gene-sequencing lab function without specialist biotech scientists?",
        ],
      },
      {
        id: "location-globalisation-external-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "Why do giant established multinationals sometimes **welcome** stricter national environmental packaging regulations even though re-tooling their lines costs £10 million?",
        options: [
          "Stricter environmental packaging rules legally abolish all minimum-wage labour costs across factories",
          "Regulatory fines for breaching environmental packaging laws are paid directly by shoppers at the till",
          "Tougher packaging standards force supermarket consumers to boycott compliant multinational brands",
          "Large MNCs spread £10m compliance fixed costs across millions of units via scale, raising entry barriers for smaller rivals",
        ],
        answerIndex: 3,
        explanation:
          "Heavy regulatory compliance acts as a **fixed cost** that giant firms absorb easily per unit via **economies of scale**, while smaller cut-price competitors may be squeezed out of the market.",
        hints: [
          "Compare £10m compliance cost spread across 200 million units (5p/unit) vs across a tiny rival's 100,000 units (£100/unit!).",
          "Regulation can act as a strategic barrier to entry protecting compliant incumbents.",
        ],
      },
      {
        id: "location-globalisation-external-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "Country A's government wants to reduce youth obesity while funding new hospital wards. Which fiscal policy instrument directly achieves **both** aims at once?",
        options: [
          "Cutting corporation tax on fast-food chains from 25% to 15%",
          "Introducing an indirect sugar excise duty per litre on high-sugar fizzy drinks",
          "Lowering central-bank interest rates to 0.5%",
          "Imposing an export quota on fresh fruit and vegetables",
        ],
        answerIndex: 1,
        explanation:
          "An **indirect excise tax** on sugary drinks raises their retail price (discouraging consumption / encouraging manufacturers to reformulate recipes with less sugar) AND generates ring-fenced **tax revenue** for healthcare.",
        hints: [
          "Which tax specifically targets a harmful product to raise its price AND collect government revenue?",
          "Think of the UK Soft Drinks Industry Levy ('sugar tax').",
        ],
      },
      {
        id: "location-globalisation-external-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "location-decisions",
        question:
          "BakeBox Ltd sells celebration cakes (`£35 selling price`, `£15 variable cost`). Its current High-Street shop pays **£66,000 annual rent** and sells **4,800 cakes/year**. Moving to a Dark Kitchen industrial unit cuts rent to **£18,000/year**, adds **£12,000/year** in Instagram ads, and adds a **£3 per cake** refrigerated courier variable cost. What **minimum whole-cake annual volume** must the Dark Kitchen sell to **match or exceed** the High-Street shop's £30,000 annual profit?",
        options: ["1,765 cakes", "2,400 cakes", "3,530 cakes", "3,600 cakes"],
        answerIndex: 2,
        explanation:
          "**High-Street profit:** Contribution = {{4800 * (£35 - £15) = 4800 * £20 = £96000}}; less £66,000 rent = **£30,000** profit. **Dark Kitchen:** Fixed costs = {{£18000 + £12000 = £30000}}; new unit contribution = {{£35 - (£15 + £3) = £17}}. To earn at least £30,000 profit: needed contribution = {{£30000 fixed + £30000 target profit = £60000}} → {{60000 / 17 = 3529.41}} → rounding up to the next whole cake gives **3,530 cakes** (since 3,529 cakes earns £29,993).",
        hints: [
          "Step 1: High-Street profit = 4,800 × £20 − £66,000 = £30,000.",
          "Step 2: Dark Kitchen fixed costs = £18,000 + £12,000 = £30,000; Dark Kitchen unit contribution = £35 − £18 = £17.",
          "Step 3: Required volume = (Fixed Costs £30,000 + Target Profit £30,000) ÷ £17 = 60,000 ÷ 17 = 3,529.41 → round up to 3,530 whole cakes!",
        ],
      },
      {
        id: "location-globalisation-external-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "Rapid advances in generative AI and self-service checkouts (**Technological** factor in PESTLE) create which strategic trade-off for a 10,000-employee retail bank?",
        options: [
          "Zero upfront software capital investment traded against sharply higher long-run high-street branch rent bills",
          "Unlimited personal liability for PLC shareholders traded against slightly lower branch ATM electricity bills",
          "High short-run capex and branch redundancy payouts traded against lower long-run unit costs and 24/7 digital speed",
          "Higher customs import tariffs on mobile banking apps traded against rapid primary-sector industrialisation",
        ],
        answerIndex: 2,
        explanation:
          "Adopting new **technology** requires heavy upfront **capital expenditure**, retraining and redundancy costs (plus elderly customer resistance), traded off against **lower long-run unit labour/rent costs** and instant 24/7 digital service.",
        hints: [
          "Contrast the upfront Year 1 pain (software capex + redundancy + elderly alienations) against Year 3+ efficiency gains.",
          "This short-run capex vs long-run unit-cost reduction is the core Technological PESTLE chain.",
        ],
      },
      {
        id: "location-globalisation-external-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "Domestic toy maker `PlayWood Ltd`'s **home government** imposes a **25% tighter import quota** on foreign plastic toys entering `PlayWood`'s home market. How does this protectionist quota affect `PlayWood Ltd` in the short run?",
        options: [
          "PlayWood Ltd must pay a 25% customs tariff on every wooden toy it produces and sells domestically",
          "Overseas toy rivals immediately flood PlayWood's home market with unlimited cut-price plastic imports",
          "PlayWood Ltd's domestic wooden-toy workshop is automatically nationalised into a public corporation",
          "PlayWood Ltd faces less foreign competition as imported plastic toys shrink, winning higher home sales and share",
        ],
        answerIndex: 3,
        explanation:
          "Domestic **protectionism** (quotas or tariffs on foreign imports) shields **home producers** like `PlayWood Ltd` from overseas competition, boosting domestic market share — though foreign governments may retaliate against `PlayWood`'s own exports!",
        hints: [
          "Careful who the quota restricts: it restricts *foreign imported toys* entering `PlayWood`'s home country!",
          "Fewer rival imports on toy-shop shelves leaves a bigger gap for domestic `PlayWood Ltd`.",
        ],
      },
      {
        id: "location-globalisation-external-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "If a country suffers persistent **cost-push inflation** because it imports oil, wheat and semiconductors priced in US dollars, which currency movement will **worsen** that domestic inflation?",
        options: [
          "Appreciation of the home currency against the US dollar (SPICED)",
          "Fixing import tariffs at 0%",
          "Complete stability of the exchange rate",
          "Depreciation of the home currency against the US dollar (WPIDEC)",
        ],
        answerIndex: 3,
        explanation:
          "Under **WPIDEC** (depreciation), **Imports become Dearer** in domestic currency — raising the local cost of imported oil, wheat and microchips and driving up economy-wide **cost-push inflation**.",
        hints: [
          "Ask whether SPICED or WPIDEC makes imported oil and wheat MORE expensive in home currency!",
          "Weak currency → Imports Dearer → higher fuel & food costs!",
        ],
      },
      {
        id: "location-globalisation-external-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "Why might a Paper 1 12-employee engineering workshop with **zero bank loans** still lose 30% of its orders six months after the central bank raises interest rates?",
        options: [
          "Debt-free engineering companies are charged penalty fines by the central bank whenever base rates rise",
          "Its B2B factory clients postpone debt-funded machinery orders as borrowing costs climb and demand cools",
          "Higher base interest rates automatically force unincorporated sole traders to pay corporation tax twice",
          "Higher domestic interest rates automatically weaken the currency and make exports cheaper under WPIDEC",
        ],
        answerIndex: 1,
        explanation:
          "Even a **debt-free B2B supplier** feels monetary tightening indirectly when **its customers** delay capital investment or cut orders due to weaker downstream consumer spending!",
        hints: [
          "Even if the 12-staff workshop owes £0 to banks, who buys its engineering parts?",
          "Other factories postpone borrowing to buy machinery when interest rates jump!",
        ],
      },
      {
        id: "location-globalisation-external-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "What is the primary commercial reason five independent antique shops choose to locate side-by-side on the same historic lane (**clustering**) despite competing for similar buyers?",
        options: [
          "The lane becomes a destination hub attracting far more specialist collectors than any lone shop could draw",
          "Commercial landlords legally charge £0 shop rent whenever five competing retailers open on one street",
          "Physical clustering automatically merges the five rival sole traders into a single stock-listed PLC",
          "Selling antique furniture is a bulk-reducing primary extraction industry tied to raw timber forests",
        ],
        answerIndex: 0,
        explanation:
          "Retail **clustering** in comparison goods (antiques, fashion, restaurants, car showrooms) creates a **destination hub** that enlarges total footfall for every shop on the street.",
        hints: [
          "Think about how antique collectors or diners shop — they love browsing several options in one trip!",
          "Total footfall drawn to the cluster outweighs sharing the street with rivals.",
        ],
      },
      {
        id: "location-globalisation-external-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "external-pestle-ethics",
        question:
          "Fast-fashion giant `TrendNow Plc` discovers illegal sub-minimum-wage overtime at a tier-2 fabric mill in its supply chain before any media outlet knows. Which response best protects **long-term shareholder value**?",
        options: [
          "Delete audit emails and launch a 'Green & Kind' poster campaign hoping journalists never find out",
          "Immediately switch silently to another unaudited low-cost mill with zero worker compensation",
          "Transparently disclose the audit finding, fund back-pay remediation for affected mill workers, and publish independent third-party factory audits",
          "Raise retail dress prices by 80% while keeping the illegal overtime unchanged",
        ],
        answerIndex: 2,
        explanation:
          "Cover-ups and **greenwashing** risk catastrophic viral leaks, boycotts and investor flight; proactive **transparent remediation + independent audits** protects long-run brand trust and ESG institutional investment.",
        hints: [
          "Imagine what happens if leaked emails later prove `TrendNow Plc` covered up sweatshop pay while running 'Kind' posters!",
          "Compare short-term cover-up temptation against long-term brand trust and institutional ESG investors.",
          "Authentic remediation + independent verification neutralises pressure-group boycotts.",
        ],
      },
      {
        id: "location-globalisation-external-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "government-policies",
        question:
          "Oakridge Furniture Ltd locked in a 5-year **fixed-rate** bank loan at 4.0% last year. Today the central bank raises base interest rates sharply to 7.0%. Which evaluation of Oakridge Furniture Ltd's position this year is accurate?",
        options: [
          "Its loan interest repayments stay fixed at 4.0% this year, yet sofa sales can still fall as households face dearer mortgages and credit",
          "Its annual loan interest bill jumps immediately to 7.0%, while household furniture demand automatically surges higher",
          "Because its bank loan is fixed-rate, central-bank interest-rate rises cannot affect Oakridge's revenue or profit in any way",
          "Fixed-rate borrowers receive an automatic government corporation-tax rebate whenever base interest rates climb",
        ],
        answerIndex: 0,
        explanation:
          "A **fixed-rate loan** shields Oakridge from an immediate jump in finance expenses during the fixed term, *but* higher base rates still squeeze consumers' variable mortgages and credit-card borrowing — reducing demand for big-ticket furniture. Students often make the exam mistake of ignoring fixed-rate vs variable-rate loans OR assuming a fixed-rate loan insulates customer demand too.",
        hints: [
          "Separate the two transmission channels of higher interest rates: (1) the firm's own loan repayments AND (2) its customers' spending.",
          "Does a 5-year fixed-rate loan rise immediately when base rates jump? What about customers' variable mortgages?",
          "Grade 9 exam technique always checks BOTH fixed-vs-variable debt AND demand sensitivity!",
        ],
      },
      {
        id: "location-globalisation-external-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "Why does a steep central-bank **interest-rate rise** often create a 'double blow' specifically for a UK machinery manufacturer that carries a large variable-rate overdraft AND exports 75% of output to overseas buyers?",
        options: [
          "Higher interest rates eliminate all UK overdraft charges while weakening the pound under WPIDEC",
          "Overdraft finance costs jump immediately AND foreign 'hot money' inflows strengthen the pound (SPICED), making exports dearer",
          "Higher interest rates force overseas buyers to pay UK corporation tax while cutting domestic wage rates",
          "Central banks impose an automatic 25% export tariff whenever domestic interest rates rise above 5%",
        ],
        answerIndex: 1,
        explanation:
          "Higher domestic interest rates hit a geared exporter **twice**: (1) variable-rate overdraft interest expenses rise directly, AND (2) attractive deposit yields draw foreign **'hot money'** into UK banks, pushing sterling up (**SPICED** — Exports Dearer in foreign currency). A common misconception is thinking higher interest rates weaken the currency under WPIDEC.",
        hints: [
          "Trace the first hit on the firm's variable-rate overdraft finance costs.",
          "Now trace the currency link: when UK bank accounts pay higher interest, foreign investors buy pounds ('hot money') — does £ appreciate (SPICED) or depreciate (WPIDEC)?",
          "Combine higher overdraft costs with SPICED (Exports Dearer)!",
        ],
      },
      {
        id: "location-globalisation-external-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "Why does relying heavily on a single low-skill foreign multinational assembly plant expose a developing host region to severe **footloose exit** risk?",
        options: [
          "If local wages rise or a cheaper neighbouring country offers tax breaks, the MNC can abruptly shut the plant and leave mass unemployment",
          "International law requires every foreign multinational factory to close permanently after exactly three years of operation",
          "Low-skill MNC assembly factories are legally prohibited from paying payroll taxes or hiring host-country citizens",
          "Host-country workers gain too many high-tech university qualifications, forcing the plant to convert into a local charity",
        ],
        answerIndex: 0,
        explanation:
          "When an MNC locates in a host country primarily for **low labour costs** with limited deep local integration, rising wages or cheaper rival destinations can trigger a sudden **footloose exit** — causing mass redundancies and collapsing local supplier orders. Students sometimes think MNC factories are permanently locked into a host region once opened.",
        hints: [
          "Think about why a cost-driven MNC chose that low-wage region in the first place.",
          "What happens five years later if wages climb or a neighbouring economy offers cheaper labour and looser rules?",
        ],
      },
      {
        id: "location-globalisation-external-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "location-decisions",
        question:
          "Restaurants and fashion boutiques frequently thrive when **clustering** side-by-side, yet a neighbourhood convenience store usually avoids opening directly next door to a rival convenience store. What explains this contrast?",
        options: [
          "Convenience stores are bulk-reducing heavy factories that must locate beside deep-water container ports",
          "Shoppers compare styles across clustered fashion or dining hubs, whereas convenience buyers grab milk at the nearest corner shop, simply splitting fixed local demand",
          "Local planning laws permanently ban two retail businesses of any type from trading within five miles of each other",
          "Convenience stores rely exclusively on global air freight and fast fibre broadband rather than local residential customers",
        ],
        answerIndex: 1,
        explanation:
          "**Clustering** boosts total footfall for **comparison goods** (fashion, restaurants, car showrooms) because shoppers travel to browse multiple options. By contrast, convenience essentials (milk, bread, batteries) have a fixed neighbourhood catchment — sitting next to a direct rival merely splits existing demand without drawing extra shoppers. A common exam mistake is assuming clustering helps *every* type of retailer.",
        hints: [
          "Ask whether shoppers travel across town to browse five corner shops for a pint of milk!",
          "Compare how destination comparison shopping enlarges total footfall vs how convenience stores share a fixed local neighbourhood.",
          "Catchment mapping matters most when buyers simply visit whichever shop is closest.",
        ],
      },
      {
        id: "location-globalisation-external-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "external-pestle-ethics",
        question:
          "An environmental **pressure group** wants to stop `ChemBulk Plc` (an obscure B2B supplier of industrial solvents to factories) from discharging treated chemical waste into a river. Why is **lobbying government** likely to be far more effective than organising a household **consumer boycott**?",
        options: [
          "Ordinary households do not directly buy industrial solvents from ChemBulk Plc, whereas tougher government laws and fines can legally force immediate compliance",
          "Consumer boycotts are strictly illegal under competition law whereas lobbying parliament is guaranteed to win every vote",
          "Pressure groups are legally barred from using social media campaigns against public limited companies",
          "ChemBulk Plc sells patented consumer drinks with dozens of high-street substitutes, making government legislation unnecessary",
        ],
        answerIndex: 0,
        explanation:
          "**Consumer boycotts** work best against high-profile consumer-facing brands with close substitutes (coffee chains, supermarkets, fashion). Because ordinary shoppers never buy directly from an obscure **B2B industrial supplier** like `ChemBulk Plc`, **lobbying governments** to pass and enforce stricter environmental laws or heavy fines is far more effective — a classic Grade 9 evaluation nuance!",
        hints: [
          "Check who actually buys from `ChemBulk Plc` — everyday supermarket shoppers or industrial factories?",
          "Can a shopper boycott a B2B chemical supplier they have never bought from?",
          "Match the pressure-group tactic (boycott vs government lobbying) to the firm's business model!",
        ],
      },
    ],
  },
  {
    id: "location-globalisation-external-m4",
    title: "MCQ Paper 4 — Location Decisions, Globalisation & Trade Foundations",
    questions: [
      {
        id: "location-globalisation-external-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "location-decisions",
        question:
          "Why does a large national e-commerce retailer locate its main parcel fulfilment warehouse beside a **motorway junction** rather than on a busy city high street?",
        options: [
          "E-commerce warehouses depend on spontaneous passing pedestrians inspecting parcels in shop windows",
          "Out-of-town motorway hubs offer large, lower-rent floor space plus rapid heavy-lorry distribution links",
          "Locating beside a motorway legally exempts e-commerce retailers from charging VAT on online sales",
          "High-street buildings are unable to connect to standard fibre broadband or commercial electricity",
        ],
        answerIndex: 1,
        explanation:
          "Large **e-commerce warehouses** require vast, affordable floor area and fast **transport infrastructure** (motorway junctions) for delivery vans and lorries — paying prime high-street retail rent would inflate fixed costs with zero benefit since customers order online. Students sometimes confuse retail store needs (footfall) with logistics warehouse needs (land cost and motorway access).",
        hints: [
          "Ask whether customers physically walk into an e-commerce fulfilment warehouse to browse.",
          "Think about the two biggest location priorities for a giant parcel depot: floor-space rent and lorry links.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "globalisation-mncs",
        question:
          "Which definition most accurately describes **globalisation** in Edexcel IGCSE Business?",
        options: [
          "A government policy banning all foreign imports through strict physical quotas and high customs tariffs",
          "The legal conversion of private limited companies into state-owned national public corporations",
          "A single domestic retailer opening a second local branch inside the same British town centre",
          "The growing integration and interdependence of world economies via cross-border trade, capital flows, technology and labour",
        ],
        answerIndex: 3,
        explanation:
          "**Globalisation** is the growing integration and interdependence of the world's economies through cross-border trade in goods and services, capital flows (such as FDI), technology and labour migration. Students sometimes mistakenly equate globalisation with protectionism or domestic chain expansion.",
        hints: [
          "Look for cross-border integration linking economies around the world.",
          "Trade, capital flows, digital technology and labour movement are all core elements.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trade-exchange-rates",
        question:
          "Which statement accurately describes **exports** and their monetary flow for the home economy?",
        options: [
          "Goods and services produced domestically and sold to overseas buyers, bringing money into the home economy",
          "Raw materials purchased from foreign suppliers abroad, sending domestic currency out of the home economy",
          "Customs duties collected by foreign ports on domestically consumed supermarket groceries",
          "Physical caps set by parliament to restrict the volume of locally manufactured products sold at home",
        ],
        answerIndex: 0,
        explanation:
          "**Exports** are domestically produced goods or services sold to overseas buyers, causing **money to flow into** the home economy (improving the Balance of Payments). A classic trap is reversing money flows by confusing exports with **imports** (where money flows *out* to pay overseas suppliers).",
        hints: [
          "Think of 'EX-ports' as goods EXiting the country while foreign buyers' payments flow IN.",
          "Contrast money flowing IN (exports) against money flowing OUT (imports).",
        ],
      },
      {
        id: "location-globalisation-external-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "government-policies",
        question:
          "How does an increase in **corporation tax** most directly affect a profitable private limited company?",
        options: [
          "It is added directly onto customer checkout receipts as a sales tax on every retail item",
          "It lowers employees' take-home pay directly before wages reach their personal bank accounts",
          "It takes a larger share of company net profits, leaving less retained profit for reinvestment or dividends",
          "It automatically raises the central bank's base interest rate on all variable-rate household mortgages",
        ],
        answerIndex: 2,
        explanation:
          "**Corporation tax** is a **direct tax on company net profits**; raising it leaves **less retained profit** available to fund R&D, automation or shareholder dividends. Two frequent exam traps are confusing corporation tax with **VAT** (indirect checkout sales tax) or with **income tax** (deducted from workers' wages).",
        hints: [
          "Who pays corporation tax — individual shoppers at the till, employees on wages, or companies on their net profits?",
          "Trace what happens to retained profit when the government takes a larger percentage of profit before tax.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "external-pestle-ethics",
        question:
          "Cloud-based EPOS inventory systems, AI chatbots and automated warehouse robots are shortening product life cycles across retail. Under which **PESTLE** heading do these developments belong?",
        options: ["Technological", "Political", "Social", "Legal"],
        answerIndex: 0,
        explanation:
          "Digital automation, EPOS inventory systems, AI software and renewable-energy hardware all fall under the **Technological** factor in PESTLE — creating new products and efficiency gains while shortening product life cycles. Students occasionally confuse tech-driven customer habits with Social trends, but EPOS and AI automation are squarely Technological.",
        hints: [
          "Look at the core drivers named: cloud EPOS software, AI chatbots and warehouse robotics.",
          "Match automation and digital innovation to the matching letter in P-E-S-T-L-E.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "Why is choosing a business **location** classified as a high-stakes, **long-term strategic commitment** rather than a routine short-term operational tweak?",
        options: [
          "Government regulations ban any business from changing its postal address more than once every 50 years",
          "Commercial landlords always provide free relocation vans whenever a tenant wants to move site",
          "Breaking commercial leases, moving heavy machinery and rebuilding local customer or staff bases is expensive and disruptive",
          "Location decisions affect only variable raw-material costs and never alter monthly fixed overheads or sales",
        ],
        answerIndex: 2,
        explanation:
          "Location is a long-term strategic commitment because **breaking leases**, dismantling/transporting equipment, losing existing staff or walk-in customers and refitting new premises is **costly and disruptive**. A common misconception is assuming location only tweaks minor costs, when it actually sets both a firm's fixed-cost floor and demand ceiling.",
        hints: [
          "Imagine a café or factory trying to pack up and move 100 miles six months after signing a 5-year lease.",
          "Consider lease penalties, machinery removal costs and losing regular staff or shoppers.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "A mature UK soft-drinks PLC sees domestic sales plateau at 1% growth per year while middle-class incomes surge across Southeast Asia and Latin America. Which key driver of **globalisation** motivates the PLC to expand overseas?",
        options: [
          "Strict domestic competition bans preventing UK firms from advertising drinks on British television",
          "Complete elimination of all international shipping and cold-chain warehousing expenses worldwide",
          "Mandatory WTO directives forcing mature European brands to close their original home factories",
          "Saturated domestic markets paired with rapidly growing emerging-economy consumer demand",
        ],
        answerIndex: 3,
        explanation:
          "One of the four core drivers of globalisation is **saturating domestic markets and rising emerging middle classes**: when home sales stagnate, firms expand into fast-growing Asian and Latin American markets to unlock new revenue growth. Students sometimes confuse market-seeking expansion with forced closures of home factories.",
        hints: [
          "Notice the two linked forces in the stem: flat 1% UK growth AND booming incomes in Asia and Latin America.",
          "Recall the four textbook drivers of globalisation: transport, digital tech, trade deregulation, and new emerging markets.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "A Sheffield cutlery maker exports a dining set priced at **£250** to a restaurant buyer in Toronto when the exchange rate is **£1 = C$1.72**. What price in Canadian dollars (C$) does the Toronto buyer pay (ignoring shipping)?",
        options: ["C$145.35", "C$430.00", "C$251.72", "C$422.00"],
        answerIndex: 1,
        explanation:
          "Converting Home (£) → Foreign (C$): **multiply** by the exchange rate: {{250 * 1.72 = 430}} (**C$430.00**). Dividing 250 by 1.72 gives the classic C$145.35 trap — always check that because £1 buys C$1.72, the Canadian dollar figure must be larger than 250!",
        hints: [
          "Going from Home (£) to Foreign (C$) multiplies by the exchange rate.",
          "Calculate 250 × 1.72 (note: 250 × 1 = 250 and 250 × 0.72 = 180).",
        ],
      },
      {
        id: "location-globalisation-external-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "A government increases public spending on **state schools, technical apprenticeships and university engineering labs**. How does this fiscal spending most directly help private-sector businesses over the medium to long term?",
        options: [
          "It immediately cuts every private company's variable-rate bank overdraft interest rate to 0%",
          "It eliminates the need for private firms to obey consumer-protection and product-safety laws",
          "It upskills the future workforce, raising labour productivity and reducing private recruitment and training costs",
          "It imposes a protective import quota on foreign machinery entering domestic ports",
        ],
        answerIndex: 2,
        explanation:
          "Government **education and training spending** boosts supply-side quality by **upskilling the future workforce** — helping businesses recruit more productive technicians and lowering internal training outlays. A common trap is confusing fiscal education spending with monetary interest-rate policy or trade quotas.",
        hints: [
          "Ask what private employers gain when graduates and apprentices enter the job market with stronger technical skills.",
          "Think about labour productivity and how much firms must spend on basic training.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "external-pestle-ethics",
        question:
          "Climate activists stage peaceful costumed protests outside a bank's flagship high-street branch and annual general meeting (AGM) while inviting television news crews. What is the main purpose of this **direct action** tactic?",
        options: [
          "Generating widespread negative media publicity that damages brand reputation and pressures executives to change policy",
          "Legally seizing ownership of the bank's shares and transferring them to the central bank",
          "Raising the bank's variable-rate loan interest charges through direct fiscal tax legislation",
          "Increasing daily walk-in footfall inside the branch so the bank earns higher quarterly commission revenue",
        ],
        answerIndex: 0,
        explanation:
          "Pressure groups use **direct action and protests** outside flagship stores or AGMs to attract **media publicity** that threatens brand image and embarrasses senior executives into reforming lending or environmental practices. Students sometimes mistakenly think pressure groups have direct legal power to change tax laws or seize shares.",
        hints: [
          "Notice why the activists specifically invited TV news crews outside the flagship branch and AGM.",
          "Think about how negative headlines affect a consumer brand's reputation and executive decisions.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "Why do fresh-fish canning plants and rural dairy creameries typically locate directly beside fishing harbours or dairy-farming valleys?",
        options: [
          "Canning factories require prime luxury shopping-mall footfall to sell pallets of fish tins directly to tourists",
          "Raw fish and fresh milk are heavy and highly perishable, so processing close to source prevents spoilage and cuts chilled freight costs",
          "Coastal harbours and rural farms are exempt from national food-hygiene and consumer-protection legislation",
          "Fish canneries are digital footloose firms whose only location requirement is fast fibre broadband",
        ],
        answerIndex: 1,
        explanation:
          "**Proximity to raw materials** dominates when inputs are **perishable** or **bulk-reducing** — locating near harbours or dairy farms preserves freshness before spoilage and avoids paying to haul bulky unprocessed inputs long distances. Students sometimes confuse perishable food-processing factories with footloose digital firms.",
        hints: [
          "Think about what happens to fresh-caught fish or raw milk if it sits on a lorry for 12 hours before processing!",
          "Match raw-input perishability and bulk weight to the key location factor.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "When a foreign multinational builds an electronics plant in Vietnam and exports 90% of finished smartphones to Europe and North America, which macroeconomic indicator improves directly for **Vietnam as the host country**?",
        options: [
          "Domestic profit repatriation outflows shrink to 0% automatically",
          "Vietnamese domestic small businesses face zero international competition",
          "Vietnam's import tariff revenue on European wheat doubles overnight",
          "Vietnam's Balance of Payments improves as finished smartphone exports earn foreign currency inflows",
        ],
        answerIndex: 3,
        explanation:
          "Exporting finished goods manufactured inside the host nation earns **foreign currency inflows**, directly improving the host country's **Balance of Payments** (trade balance). A common exam mistake is confusing export earnings with profit repatriation (which is an *outflow*, not an improvement!).",
        hints: [
          "Track the money flow when smartphones built in Vietnam are sold to buyers in Europe and North America.",
          "Which macroeconomic indicator measures a country's export earnings relative to its import spending?",
        ],
      },
      {
        id: "location-globalisation-external-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "A government imposes a strict annual **import quota** capping foreign steel imports at 50,000 tonnes per year (down from 120,000 tonnes). What are the direct effects on domestic steel prices and government customs tax revenue?",
        options: [
          "Domestic steel prices fall sharply and government customs tax revenue surges higher",
          "Domestic steel prices stay unchanged while foreign steelmakers pay a 50% customs tax per tonne",
          "Domestic steel supply expands rapidly and government tax revenue drops to a negative deficit",
          "Restricted supply creates scarcity pushing domestic steel prices up, while raising £0 in customs tax revenue",
        ],
        answerIndex: 3,
        explanation:
          "An import **quota** physically restricts foreign supply, creating **scarcity that pushes domestic prices up**, while generating **zero government customs tax revenue** (unlike a **tariff**, which taxes every imported unit). Claiming a quota raises extra government tax revenue is one of the top IGCSE exam misconceptions!",
        hints: [
          "First check supply & demand: cutting foreign steel imports by over half makes steel scarcer — what happens to price?",
          "Second check the classic trap: does a physical QUOTA collect customs tax money for the government, or only a TARIFF?",
        ],
      },
      {
        id: "location-globalisation-external-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "To stimulate a sluggish economy, the central bank cuts its base **interest rate** from 5.5% down to 2.5%. How does this monetary policy cut boost consumer demand for domestic businesses?",
        options: [
          "It automatically raises income tax thresholds and doubles government school-building contracts",
          "Lower returns on savings, cheaper variable mortgage bills and lower credit costs encourage households to spend more",
          "It forces foreign currencies to depreciate against sterling so UK imports become cheaper under SPICED",
          "It requires retail banks to cancel all existing business loans and convert them into non-repayable grants",
        ],
        answerIndex: 1,
        explanation:
          "Cutting interest rates **lowers the reward for saving**, cuts monthly **variable-rate mortgage repayments** (lifting discretionary income), and makes **credit/hire-purchase borrowing cheaper** — stimulating household spending across retail, housing and leisure. Students sometimes mix up central-bank monetary cuts with government fiscal tax changes.",
        hints: [
          "Trace the reverse of an interest-rate hike: what happens to savings rewards, monthly mortgages and car-loan rates?",
          "Stay strictly within monetary policy (interest rates), not fiscal policy (income tax or public spending).",
        ],
      },
      {
        id: "location-globalisation-external-m4-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "external-pestle-ethics",
        question:
          "Why does committing to pay **living wages** across overseas factories and switching to **compostable packaging** create a short-run **ethical vs profit trade-off**?",
        options: [
          "Higher ethical wages and sustainable materials increase unit variable costs, squeezing margins unless buyers accept higher prices",
          "Paying living wages is classified as an illegal price-fixing cartel under national competition legislation",
          "Compostable packaging forces a business to surrender its limited liability and become a sole trader",
          "Ethical suppliers automatically trigger immediate consumer boycotts led by Fairtrade pressure groups",
        ],
        answerIndex: 0,
        explanation:
          "Paying living wages, auditing supply chains and eliminating cheap plastics **increases unit variable costs** in the short run — squeezing profit margins unless ethical brand differentiation lets the firm charge a **price premium** or lift sales volume. Students often think ethics *always* reduces long-term profit, forgetting the short-run vs long-run brand payback.",
        hints: [
          "Compare the cost per unit of cheap plastic and low-wage stitching versus compostable packs and living-wage factories.",
          "Ask what happens to unit variable costs and profit margin immediately after switching.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "Solway Packaging Ltd currently pays **£68,000 per year** in warehouse rent. Relocating to an out-of-town industrial park cuts annual rent to **£44,000 per year**, but incurs **£36,000** in one-off moving expenses and lease-break penalties. How many **months** of rent savings will it take to recover the £36,000 relocation cost?",
        options: ["9 months", "12 months", "18 months", "24 months"],
        answerIndex: 2,
        explanation:
          "Annual rent saving = {{£68000 - £44000 = £24000}} per year, which equals {{£24000 / 12 = £2000}} per month. Dividing the £36,000 one-off relocation cost by £2,000/month gives {{36000 / 2000 = 18}} **months** (1.5 years). Common traps are dividing £36,000 by £44,000 or forgetting to convert 1.5 years into months.",
        hints: [
          "Step 1: Find the annual rent saving (£68,000 − £44,000 = £24,000/year) and divide by 12 to get the monthly saving (£2,000/month).",
          "Step 2: Divide the £36,000 relocation cost by the £2,000 monthly saving!",
        ],
      },
      {
        id: "location-globalisation-external-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "A global smartphone MNC places its microchip **R&D centre in Cambridge and Singapore** while placing **final phone assembly in Vietnam**. What strategic advantage of globalisation does this illustrate?",
        options: [
          "Avoiding all corporate governance and financial reporting laws across every country it enters",
          "Slicing the value chain globally so high-skill R&D accesses university talent while labour-intensive assembly uses lower-wage plants",
          "Operating strictly as a domestic exporter so it never pays corporation tax in any foreign jurisdiction",
          "Eliminating all international freight times by manufacturing every part inside one high-street retail shop",
        ],
        answerIndex: 1,
        explanation:
          "Globalisation enables MNCs to **slice their value chain across borders** — matching each stage to its optimal location (graduate-rich R&D hubs in Cambridge/Singapore paired with cost-efficient industrial assembly in Vietnam). A common mistake is thinking MNCs move *every* department to the lowest-wage country regardless of skill requirements.",
        hints: [
          "Notice that the MNC did NOT put its microchip R&D engineers in the lowest-wage factory — why did it split the two stages?",
          "Match specialist graduate skills for R&D and lower unit labour costs for assembly to their respective countries.",
        ],
      },
      {
        id: "location-globalisation-external-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "Bristol Bakery Ltd imports Normandy butter invoiced at **€6,000**. Last month the exchange rate was **£1 = €1.25**; this month the pound **depreciates** to **£1 = €1.20** (**WPIDEC**). How much **more** in sterling (£) must Bristol Bakery Ltd pay for this €6,000 butter shipment?",
        options: ["£300", "£5,000", "£4,800", "£200"],
        answerIndex: 3,
        explanation:
          "Last month: {{6000 / 1.25 = 4800}} (**£4,800**). This month: {{6000 / 1.20 = 5000}} (**£5,000**). Extra sterling cost = {{£5000 - £4800 = £200}} (**WPIDEC**: Weak Pound Imports Dearer!). Common traps are giving the new total bill (£5,000) instead of the increase, or multiplying 6,000 × 0.05 = £300.",
        hints: [
          "Convert €6,000 into £ at BOTH exchange rates by DIVIDING (6,000 ÷ 1.25 and 6,000 ÷ 1.20).",
          "Last month cost = £4,800; this month cost = £5,000.",
          "Subtract £4,800 from £5,000 to find how much MORE the bakery pays!",
        ],
      },
      {
        id: "location-globalisation-external-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "government-policies",
        question:
          "Meridian Components Ltd earns **£640,000** in profit before tax and pays out a fixed **£100,000** in shareholder dividends each year. If the government cuts **corporation tax** from **25% to 19%**, how much **extra retained profit (£)** does Meridian Components Ltd keep for reinvestment?",
        options: ["£38,400", "£121,600", "£380,000", "£418,400"],
        answerIndex: 0,
        explanation:
          "At 25% corporation tax: after-tax profit = {{£640000 * 0.75 = £480000}} → retained profit after £100k dividends = **£380,000**. At 19% tax: after-tax profit = {{£640000 * 0.81 = £518400}} → retained profit = **£418,400**. Extra retained profit = {{£418400 - £380000 = £38400}} (equivalently {{6% * £640000 = £38400}}). Giving £418,400 reports the *new total* retained profit rather than the *extra* amount gained.",
        hints: [
          "Calculate after-tax profit at 25% (£640,000 × 0.75 = £480,000) and at 19% (£640,000 × 0.81 = £518,400).",
          "Since dividends stay fixed at £100,000, the full tax saving flows straight into retained profit!",
          "Subtract £480,000 from £518,400 (or take 6% of £640,000).",
        ],
      },
      {
        id: "location-globalisation-external-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "external-pestle-ethics",
        question:
          "ClearSpring Ltd uses **400 tonnes** of virgin plastic bottles per year costing **£900 per tonne**, plus a government **£220 per tonne** environmental plastic packaging tax. Switching to 100% recycled PET resin costs **£1,050 per tonne** with **£0 plastic tax**. What is the annual cost impact of switching to recycled PET?",
        options: [
          "Costs £60,000 more per year",
          "Saves £88,000 per year",
          "Saves £28,000 per year",
          "Costs £28,000 more per year",
        ],
        answerIndex: 2,
        explanation:
          "Virgin plastic including tax costs {{£900 + £220 = £1120}} per tonne → {{400 * £1120 = £448000}}/yr. Recycled PET costs {{400 * £1050 = £420000}}/yr. Switching **saves £28,000/yr** ({{£448000 - £420000}}, or £70/tonne × 400). A classic trap is comparing £1,050 against £900 without the £220 tax (+£60,000) or counting the £88,000 tax saving while forgetting the £150/tonne higher resin cost!",
        hints: [
          "Add the £220/tonne plastic tax to the £900/tonne virgin resin price first (£1,120/tonne).",
          "Compare £1,120/tonne (virgin + tax) against £1,050/tonne (recycled, £0 tax) = £70 saved per tonne.",
          "Multiply the £70 per-tonne saving by 400 tonnes per year!",
        ],
      },
    ],
  },
  {
    id: "location-globalisation-external-m5",
    title: "MCQ Paper 5 — Calculations, Policy Chains & Global Strategy",
    questions: [
      {
        id: "location-globalisation-external-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "location-decisions",
        question:
          "How does high-speed **fibre broadband** infrastructure change location options for a 5-employee Scottish hand-knitted accessories boutique selling via its website?",
        options: [
          "It forces the boutique to rent an expensive flagship shop on London's Oxford Street to process online payments",
          "It transforms the boutique into a heavy bulk-reducing steel mill tied to coastal iron-ore ports",
          "It lets the boutique reach global online buyers from a low-rent rural studio without paying prime high-street rent",
          "It legally exempts the boutique from complying with UK consumer-protection and refund legislation",
        ],
        answerIndex: 2,
        explanation:
          "Fast **digital infrastructure** (fibre broadband and e-commerce platforms) allows small SMEs to market and sell globally from low-rent rural studios, keeping fixed overheads low without sacrificing market reach. A common misconception is assuming small retail brands must still pay prime high-street rent to win international customers.",
        hints: [
          "Ask what prime high-street rent buys you (physical walk-in footfall) versus what fibre broadband + e-commerce buys you.",
          "Online boutiques can keep fixed rents low while serving global shoppers.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "globalisation-mncs",
        question:
          "How have **World Trade Organization (WTO)** negotiations and free-trade blocs such as the **EU, ASEAN and USMCA** accelerated **globalisation**?",
        options: [
          "By reducing or removing import tariffs and customs barriers between member states, making cross-border trade cheaper",
          "By imposing mandatory physical import quotas restricting cross-border trade to 10% of pre-1990 levels",
          "By requiring every domestic sole trader to open manufacturing factories in at least five foreign continents",
          "By abolishing all international container shipping routes and forcing businesses to trade exclusively within one town",
        ],
        answerIndex: 0,
        explanation:
          "**Deregulation and trade blocs** (WTO tariff cuts plus regional blocs like the EU, ASEAN and USMCA) lowered or removed customs duties and red tape between member nations, making cross-border trade and supply chains faster and cheaper. Students sometimes wrongly associate trade blocs with raising barriers *between* member countries.",
        hints: [
          "What do free-trade blocs remove between their member countries?",
          "Lower tariffs and smoother customs checks directly cut the cost of trading across borders.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trade-exchange-rates",
        question:
          "Over one month, the sterling-euro exchange rate moves from **£1 = €1.10** to **£1 = €1.25**. How should this currency movement be classified?",
        options: [
          "Sterling has depreciated (WPIDEC), making eurozone imports dearer in £",
          "The euro has appreciated against sterling, making UK exports cheaper in €",
          "No currency change occurred because £1 still equals one British pound",
          "Sterling has appreciated (SPICED), making eurozone imports cheaper in £ and UK exports dearer in €",
        ],
        answerIndex: 3,
        explanation:
          "Because **£1 now buys more euros** (€1.25 instead of €1.10), sterling has **appreciated** — triggering **SPICED** (**S**trong **P**ound **I**mports **C**heaper **E**xports **D**earer). A classic exam error is reversing SPICED and WPIDEC when reading a rising foreign-currency figure.",
        hints: [
          "Read the quote as '£1 buys €1.10' changing to '£1 buys €1.25'.",
          "If £1 buys MORE euros than before, sterling is STRONGER — apply S-P-I-C-E-D!",
        ],
      },
      {
        id: "location-globalisation-external-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "government-policies",
        question:
          "Which of the following is an example of an **indirect excise duty** used by governments as part of **fiscal policy**?",
        options: [
          "Corporation tax charged annually on a public limited company's net profits",
          "Fuel duty or alcohol duty added onto the retail selling price of petrol or spirits",
          "Central-bank base interest rate increases applied to variable-rate home mortgages",
          "Personal income tax deducted directly from an employee's monthly gross wage",
        ],
        answerIndex: 1,
        explanation:
          "**Excise duties** (on fuel, alcohol, tobacco or high-sugar drinks) and VAT/GST are **indirect taxes** levied on spending on specific goods and services. Students frequently confuse excise duties with **direct taxes** (income tax and corporation tax) or with central-bank monetary policy.",
        hints: [
          "Indirect taxes are added to product prices when consumers buy specific goods.",
          "Eliminate taxes deducted from wages/profits (direct taxes) and interest rates (monetary policy).",
        ],
      },
      {
        id: "location-globalisation-external-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "external-pestle-ethics",
        question:
          "The rapid post-2020 expansion of **remote and hybrid working** is a **Social** PESTLE shift. How does it reshape demand differently across UK businesses?",
        options: [
          "It guarantees identical 20% sales growth for city-centre commuter cafés and suburban coffee shops alike",
          "It forces every remote worker to pay corporation tax directly on their household electricity bills",
          "It completely eliminates demand for fibre broadband, video-call software and ergonomic home desks",
          "It boosts demand for ergonomic home-office gear and suburban cafés while cutting footfall at city-centre commuter outlets",
        ],
        answerIndex: 3,
        explanation:
          "**Social** shifts like remote/hybrid working create winners and losers simultaneously: home-office furniture makers and residential suburban cafés gain customers, while city-centre commuter sandwich bars and office landlords lose weekday footfall. A common exam mistake is treating a PESTLE trend as uniformly positive or negative for every firm.",
        hints: [
          "Think about WHERE hybrid workers spend money on Mondays and Fridays when they work from home instead of commuting downtown.",
          "Contrast suburban/home-office suppliers against city-centre commuter venues.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "TimberCraft Ltd manufactures oak bookshelves yielding **£40 contribution per unit**. By relocating from a city warehouse to an industrial estate, it cuts annual fixed rent by **£24,000** while selling price and variable cost stay unchanged. By how many units does its annual **break-even output** fall?",
        options: ["240 units", "600 units", "960 units", "1,200 units"],
        answerIndex: 1,
        explanation:
          "Break-even output = {{\"Fixed Costs\" / \"Contribution per Unit\"}}. Lowering annual fixed rent by **£24,000** at £40 contribution per bookshelf cuts break-even output by {{24000 / 40 = 600}} **units**. A common mistake is dividing £24,000 by £100 (getting 240) or multiplying 24 × 40 (getting 960).",
        hints: [
          "Recall the break-even formula: Fixed Costs ÷ Contribution per Unit.",
          "Divide the £24,000 fixed rent reduction by the £40 unit contribution!",
        ],
      },
      {
        id: "location-globalisation-external-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "Why does becoming a **Multinational Corporation (MNC)** operating stores and plants across Europe, North America and Asia reduce strategic risk compared with trading inside one domestic economy?",
        options: [
          "A recession or demand slump in one country can be cushioned by strong sales and profits in faster-growing regions",
          "Operating in multiple countries legally guarantees zero exposure to foreign exchange-rate fluctuations",
          "Multinational corporations are automatically shielded from all consumer-protection laws and environmental protests",
          "Building factories abroad removes all fixed costs and eliminates the need for international supply-chain coordination",
        ],
        answerIndex: 0,
        explanation:
          "One of the core motivations for becoming an MNC is **spreading risk across economies**: if one national market enters recession or faces higher local taxes, revenue growth in other continents cushions total group profit. Students sometimes mistakenly think multinational expansion eliminates currency or regulatory risks, when it actually adds them.",
        hints: [
          "Think of the proverb 'don't put all your eggs in one basket' applied to national economies.",
          "What happens to a purely UK retailer during a UK recession versus a chain also selling across Asia and North America?",
        ],
      },
      {
        id: "location-globalisation-external-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "NordicHome Ltd imports flat-pack pine wardrobes from Sweden invoiced at **€14,400** when **£1 = €1.20**. UK customs charges an **8% import tariff**. What is the **total landed cost in £** (including the tariff)?",
        options: ["£11,040", "£12,000", "£12,960", "£18,662"],
        answerIndex: 2,
        explanation:
          "Pre-tariff sterling value = {{14400 / 1.20 = 12000}} (**£12,000**). Add the 8% customs tariff ({{£12000 * 0.08 = £960}}): total landed cost = {{£12000 + £960 = £12960}}. Common traps are omitting the 8% tariff (£12,000), subtracting 8% instead of adding (£11,040), or multiplying 14,400 × 1.20 × 1.08 (£18,662).",
        hints: [
          "Step 1: Convert €14,400 into £ by dividing by 1.20 (£12,000).",
          "Step 2: Multiply £12,000 by 1.08 to add the 8% import tariff.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "Why do several countries deliberately maintain a **low corporation tax rate** (for example 12.5%–15%) as part of their fiscal policy?",
        options: [
          "To attract inward Foreign Direct Investment (FDI) from multinationals seeking higher after-tax retained profits",
          "To force domestic households to pay higher indirect VAT rates on essential supermarket groceries",
          "To raise central-bank base interest rates automatically and cool consumer mortgage demand",
          "To discourage foreign companies from building factories or hiring local university graduates",
        ],
        answerIndex: 0,
        explanation:
          "Lower **corporation tax** lets MNCs retain a larger share of net profits for reinvestment or shareholder dividends, making the country far more attractive for inward **Foreign Direct Investment (FDI)** and job creation. Students sometimes confuse low corporation tax with monetary interest-rate policy.",
        hints: [
          "Compare after-tax profit on $100m earnings in a 15%-tax country ($85m) vs a 30%-tax country ($70m).",
          "Ask what kind of international investment governments hope to attract with lower profit taxes.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "How does strict **health-and-safety and employment legislation** (**Legal** factor in PESTLE) create BOTH a short-run cost and a long-run benefit for a manufacturing business?",
        options: [
          "It cuts protective-gear expenses immediately while allowing factories to ignore unsafe machinery faults",
          "It replaces all corporation tax payments with voluntary charitable donations to local hospitals",
          "It removes the need to train new factory staff while lowering retail selling prices automatically",
          "It raises upfront safety-equipment and training expenses, yet reduces costly workplace injuries, absenteeism and legal fines",
        ],
        answerIndex: 3,
        explanation:
          "Complying with **health-and-safety law** requires spending on protective equipment, machine guards and safety training in the short run, *but* prevents severe accidents, cuts staff sickness/absenteeism, improves morale and avoids heavy regulatory fines and compensation lawsuits long-term. Students often focus exclusively on compliance costs and miss the productivity payoff.",
        hints: [
          "Weigh the upfront outlay (safety guards, training) against what happens if a serious factory accident occurs.",
          "Think about absenteeism, staff morale and legal fines over several years.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "Why do franchised car showrooms typically locate together on an **out-of-town ring-road motor park** rather than on a pedestrianised city high street?",
        options: [
          "Car showrooms are bulk-reducing raw-material smelters that must sit inside mountain iron mines",
          "City-centre commercial rent per square metre is much lower than out-of-town ring-road industrial land",
          "Large display forecourts need affordable land, easy test-drive road access, and comparison-shopping clustering with rival brands",
          "Out-of-town ring-road plots allow car dealers to avoid all national consumer-protection warranty laws",
        ],
        answerIndex: 2,
        explanation:
          "Car dealerships require **large, lower-rent floor space** for showrooms and forecourts, direct **road access** for customer test drives and vehicle transporters, and **clustering** alongside rival marques so comparison shoppers visit the motor park as a destination hub. Students sometimes miss that clustering works outside city centres too.",
        hints: [
          "Picture parking 80 display vehicles on a narrow pedestrian high street versus on an out-of-town ring-road park!",
          "Combine land-cost needs, road access and comparison-shopping clustering.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "When a global hypermarket MNC opens 15 giant stores across a developing host country, how can it **squeeze local SMEs** out of business?",
        options: [
          "By forcing local corner shops to pay 100% export tariffs on domestically grown fruit and bread",
          "By using huge purchasing and marketing economies of scale to undercut smaller family grocers on retail price",
          "By refusing to accept domestic currency at checkouts and accepting only foreign gold bars",
          "By paying lower local wages so fewer host-country citizens ever visit shopping districts",
        ],
        answerIndex: 1,
        explanation:
          "Giant MNCs exploit massive **purchasing and marketing economies of scale** (bulk-buying stock cheaply and funding nationwide promotions) to sell far below the unit costs of small independent domestic retailers, driving **local SMEs** out of business. Students sometimes mix up this scale advantage with trade tariffs.",
        hints: [
          "Compare the bulk-buying power of a 15-hypermarket multinational against a single family-run corner grocer.",
          "Think about unit costs, retail selling prices and survival of smaller local rivals.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "A Scottish distiller exports whisky priced at **£30 per bottle** to US distributors (keeping its £30 sterling invoice fixed). If the pound **depreciates** from **£1 = $1.50** to **£1 = $1.20** (**WPIDEC**), how does the US dollar price per bottle change?",
        options: [
          "Rises by $9.00 (from $36.00 to $45.00), reducing US demand",
          "Stays unchanged at $45.00 because the £30 UK invoice did not move",
          "Falls by $9.00 (from $45.00 to $36.00), boosting US price competitiveness",
          "Falls by $5.00 (from $25.00 to $20.00), cutting UK sterling revenue per bottle",
        ],
        answerIndex: 2,
        explanation:
          "Old dollar price = {{30 * 1.50 = 45}} (**$45.00**). New dollar price = {{30 * 1.20 = 36}} (**$36.00**). Under **WPIDEC** (Weak Pound Exports Cheaper), each bottle drops by **$9.00** for US buyers while the distiller still earns £30 per bottle! Dividing instead of multiplying produces the $20/$25 trap.",
        hints: [
          "Convert Home (£30) → Foreign ($) at BOTH rates by multiplying: 30 × 1.50 and 30 × 1.20.",
          "Apply **WPIDEC**: a weaker pound makes UK exports CHEAPER in US dollars!",
        ],
      },
      {
        id: "location-globalisation-external-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "Why do manufacturing businesses frequently **postpone debt-funded capital investment** (such as buying new automated machinery or extending a factory) when central-bank **interest rates** rise sharply?",
        options: [
          "Higher loan interest raises borrowing costs so the project's expected ROCE may no longer exceed the cost of finance",
          "Central banks legally freeze all manufacturing bank accounts whenever inflation rises above 2%",
          "Higher interest rates reduce the selling price of factory machinery to zero, delaying delivery",
          "Higher interest rates automatically eliminate corporation tax on all retained business profits",
        ],
        answerIndex: 0,
        explanation:
          "Higher **interest rates** increase the annual finance cost of bank loans; if the loan rate climbs above or close to a new factory project's **expected ROCE**, borrowing to invest becomes unprofitable or too risky, causing managers to delay expansion. A common misconception is thinking banks physically ban investment rather than firms cancelling projects on financial return grounds.",
        hints: [
          "Compare the annual % return expected from a new factory machine (ROCE) against the % interest rate charged on the bank loan.",
          "When borrowing becomes much costlier, what happens to marginal investment plans?",
        ],
      },
      {
        id: "location-globalisation-external-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "Which action by a national café chain represents **authentic corporate sustainability** rather than **greenwashing**?",
        options: [
          "Repainting delivery vans bright green while switching to cheaper non-recyclable polystyrene cups",
          "Printing 'Planet Lover' slogans on menus without auditing any coffee-farm wages or energy use",
          "Hiding higher packaging waste statistics inside footnotes while running glossy nature TV adverts",
          "Installing rooftop solar panels, switching to certified compostable cups, and publishing independent Fairtrade farm audits",
        ],
        answerIndex: 3,
        explanation:
          "Authentic ethics involves **verifiable operational reform** (renewable power, certified compostable packaging and independent third-party supplier audits), whereas superficial eco-slogans or green imagery hiding unchanged practices constitute **greenwashing**. Students sometimes think any eco-themed advert proves ethical operations.",
        hints: [
          "Contrast real, independently audited supply-chain changes against cosmetic slogans and green paint.",
          "Look for measurable, verified environmental and ethical actions.",
        ],
      },
      {
        id: "location-globalisation-external-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "location-decisions",
        question:
          "KnitWave Ltd produces **100,000 jumpers per year**. Its UK factory has variable costs of **£12/jumper** and fixed costs of **£300,000/year**. An overseas plant offers variable manufacturing costs of **£8/jumper**, fixed costs of **£420,000/year**, plus **£1.50/jumper** container shipping to the UK. Which location has the **lower total annual cost**, and by how much?",
        options: [
          "Overseas plant by £280,000 per year",
          "Overseas plant by £130,000 per year",
          "Overseas plant by £250,000 per year",
          "UK factory by £120,000 per year",
        ],
        answerIndex: 1,
        explanation:
          "UK total cost = {{(100000 * £12) + £300000 = £1500000}}. Overseas variable + shipping = {{£8 + £1.50 = £9.50}}/jumper → total cost = {{(100000 * £9.50) + £420000 = £950000 + £420000 = £1370000}}. Overseas saves **£130,000/year** ({{£1500000 - £1370000}}). The £280,000 trap forgets £150,000 of shipping, while £250,000 forgets the £120,000 extra fixed costs!",
        hints: [
          "UK total annual cost = (100,000 × £12) + £300,000 = £1,500,000.",
          "Overseas variable cost INCLUDING shipping = £8.00 + £1.50 = £9.50 per jumper (£950,000 total).",
          "Add the overseas £420,000 fixed cost (£1,370,000) and subtract from £1,500,000!",
        ],
      },
      {
        id: "location-globalisation-external-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "globalisation-mncs",
        question:
          "MediTech Plc's assembly plant in Poland earns **€90 million** revenue, pays **€55 million** in local wages and Polish supplier bills, and spends **€15 million** on imported sensors. Poland charges **20% corporation tax** on operating profit, and MediTech **repatriates 65%** of after-tax profit to Germany. How much profit (€ millions) is **repatriated** to Germany?",
        options: ["€10.4 million", "€5.6 million", "€13.0 million", "€16.0 million"],
        answerIndex: 0,
        explanation:
          "Operating profit = {{90 - 55 - 15 = 20}} (€20m). Deduct 20% Polish corporation tax (€4m): after-tax profit = {{20 * 0.80 = 16}} (€16m). Repatriated share (65%) = {{16 * 0.65 = 10.4}} (**€10.4 million**). Common traps are taking 65% before tax (€13.0m), reporting the 35% kept in Poland (€5.6m), or giving full after-tax profit (€16.0m).",
        hints: [
          "Step 1: Operating profit = €90m − €55m − €15m = €20m.",
          "Step 2: Deduct 20% Polish corporation tax (€20m × 0.80 = €16m after-tax profit).",
          "Step 3: Take 65% of €16m to find the repatriated profit!",
        ],
      },
      {
        id: "location-globalisation-external-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "ApexAudio Ltd imports studio headphones from the USA at **$40 each** and sells them in the UK for **£50 each**. Previously **£1 = $1.25** (giving a 36% Gross Profit Margin). Today the pound **depreciates** to **£1 = $1.00** (**WPIDEC**) and ApexAudio keeps its UK retail price fixed at **£50**. What is its new **Gross Profit Margin (%)**?",
        options: ["10%", "25%", "20%", "36%"],
        answerIndex: 2,
        explanation:
          "At **£1 = $1.00**, each imported headphone costs {{$40 / 1.00 = £40}} (up from £32). New Gross Profit per unit = {{£50 - £40 = £10}}. New Gross Profit Margin = {{(10 / 50) * 100 = 20%}}! A common exam error is dividing gross profit by cost ({{10 / 40 = 25%}} — mark-up, not GPM!) or giving £10 as 10%.",
        hints: [
          "Step 1: Find the new sterling import cost at £1 = $1.00 ($40 ÷ 1.00 = £40).",
          "Step 2: New Gross Profit = £50 selling price − £40 import cost = £10.",
          "Step 3: Gross Profit Margin = (Gross Profit ÷ Selling Price) × 100 = (10 ÷ 50) × 100!",
        ],
      },
      {
        id: "location-globalisation-external-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "government-policies",
        question:
          "Beacon Print Ltd holds two bank facilities: a **£500,000 fixed-rate loan** locked at **4.0%** and a **£600,000 variable-rate overdraft** currently charged at **6.0%**. When the central bank raises base interest rates by **2.5 percentage points**, by how much (£) does Beacon Print Ltd's **total annual interest bill increase**?",
        options: ["£27,500", "£15,000", "£51,000", "£71,000"],
        answerIndex: 1,
        explanation:
          "The £500,000 **fixed-rate loan** stays locked at 4.0% (£0 increase!). Only the £600,000 **variable-rate overdraft** rises by 2.5 percentage points: {{£600000 * 0.025 = £15000}} extra annual interest. The £27,500 trap mistakenly applies the 2.5% hike to BOTH facilities (£1,100,000 × 2.5%), while £51,000 (the new overdraft interest bill) and £71,000 (the new total interest bill) give totals rather than the increase.",
        hints: [
          "Check BOTH debt types carefully: does a 4.0% FIXED-rate loan change when base interest rates rise?",
          "Apply the 2.5 percentage point hike ONLY to the £600,000 variable-rate overdraft.",
          "Calculate 2.5% of £600,000!",
        ],
      },
      {
        id: "location-globalisation-external-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "external-pestle-ethics",
        question:
          "A dominant national supermarket chain temporarily slashes loaf prices **below production cost** specifically in one town to bankrupt a thriving independent local bakery before raising prices again. Under which legal framework can regulators intervene and fine the supermarket?",
        options: [
          "Regional enterprise-zone grant eligibility rules for rural bakeries",
          "Foreign-exchange tariff valuation rules set by customs authorities",
          "Employee minimum-holiday entitlement legislation under workplace law",
          "Competition law banning predatory pricing and abuse of dominant monopoly power",
        ],
        answerIndex: 3,
        explanation:
          "**Competition law** prohibits not only secret price-fixing cartels but also **predatory abuse of dominant/monopoly power** (such as pricing below cost to destroy smaller competitors and eliminate consumer choice). Students sometimes confuse predatory abuse of market power with consumer-safety labelling laws.",
        hints: [
          "Identify the anti-competitive tactic: using monopoly muscle to price below cost and wipe out a small rival.",
          "Which area of legislation polices cartels, unfair mergers and predatory monopoly abuse?",
        ],
      },
    ],
  },
  {
    id: "location-globalisation-external-m6",
    title: "MCQ Paper 6 — Synoptic Evaluation, Nuance & Exam Mastery",
    questions: [
      {
        id: "location-globalisation-external-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "location-decisions",
        question:
          "Why does a renewable-energy company building a 40-hectare **solar farm** prioritise low-cost rural land with grid access rather than locating near dense city-centre shopping districts?",
        options: [
          "Solar farms require vast open floor area without relying on walk-in shoppers, so low rural land costs protect profitability",
          "Urban shopping centres legally forbid electricity from entering the national power grid from commercial sites",
          "Rural solar farms require thousands of daily high-street pedestrians inspecting solar panels in person",
          "Rural agricultural land is always provided free of charge to public limited energy companies by local councils",
        ],
        answerIndex: 0,
        explanation:
          "Space-hungry operations like **solar farms**, warehouses and large factories depend heavily on **land and rent costs** because they need extensive ground area and generate zero revenue from walk-in pedestrian footfall. Students sometimes mistakenly treat proximity to customers as the top factor for *every* industry.",
        hints: [
          "Compare how much physical land 40 hectares of solar panels require vs whether customers walk onto a solar farm.",
          "Match space-intensive operations to their dominant location cost factor.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "Midland Hose Ltd imports synthetic rubber from Brazil, manufactures all hydraulic hoses inside its single Birmingham factory, and sells 85% of output to buyers in 14 countries. How is Midland Hose Ltd accurately classified?",
        options: [
          "A Multinational Corporation (MNC) because its hydraulic hoses reach buyers in 14 overseas countries",
          "A regional public corporation owned directly by the UK central government",
          "An international importer and exporter, NOT an MNC, because it operates production facilities in only one country",
          "A footloose domestic sole trader unaffected by foreign exchange rates or import tariffs",
        ],
        answerIndex: 2,
        explanation:
          "Even when exporting 85% of output to 14 countries and importing foreign rubber, operating production facilities in **only one country** (Birmingham) makes Midland Hose Ltd an **importer/exporter, NOT an MNC**! Calling a heavy single-site exporter an MNC is one of the most frequent IGCSE exam errors.",
        hints: [
          "Count how many countries Midland Hose Ltd physically owns/operates factories or service bases in.",
          "Remember the strict Edexcel definition: an MNC must operate facilities in MORE THAN ONE country!",
        ],
      },
      {
        id: "location-globalisation-external-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trade-exchange-rates",
        question:
          "When **£1 = ¥190**, a student tries to convert a **¥38,000** Japanese invoice into sterling (£) by multiplying `38,000 × 190 = £7,220,000`. Which sanity check immediately reveals the error and gives the correct sterling bill?",
        options: [
          "Multiply 38,000 × 190 again and divide by 100 to obtain £72,200",
          "Since £1 is worth far more than ¥1, the £ figure must be much smaller than 38,000 — divide 38,000 ÷ 190 = £200",
          "Add 190 to 38,000 to obtain £38,190 because yen values are always slightly smaller than pound values",
          "Subtract 190 from 38,000 because foreign invoices are always reduced by the exchange rate",
        ],
        answerIndex: 1,
        explanation:
          "To convert **Foreign (¥) → Home (£)**, **divide** by the rate: {{38000 / 190 = 200}} (**£200**). Sanity check: because £1 commands 190 yen, each pound is worth far more than one yen — so the pound number MUST be smaller than 38,000! Multiplying instead of dividing on Foreign → Home conversions is the #1 calculation error in this topic.",
        hints: [
          "Ask: if 190 yen buys just £1, can 38,000 yen possibly be worth over £7 million?!",
          "Going Foreign (¥) → Home (£) always DIVIDES by the exchange rate: 38,000 ÷ 190.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "An economy is overheating with rapid 9% inflation caused by excess consumer spending. Which coordinated combination of **fiscal policy** and **monetary policy** aims to cool excess demand and tame inflation?",
        options: [
          "Cutting income tax, expanding public spending, and slashing central-bank base interest rates to 1%",
          "Abolishing Value Added Tax (VAT), cutting corporation tax, and offering interest-free consumer mortgages",
          "Imposing an export ban on domestic manufacturers while printing extra currency for retail banks",
          "Raising direct/indirect taxes or trimming public spending alongside raising central-bank base interest rates",
        ],
        answerIndex: 3,
        explanation:
          "To cool excess demand and bring inflation down, **contractionary fiscal policy** (higher taxes / lower government spending) reduces disposable income and aggregate demand while **tighter monetary policy** (higher central-bank interest rates) makes borrowing dearer and saving more rewarding. Students sometimes confuse contractionary anti-inflation policies with expansionary stimulus cuts.",
        hints: [
          "To slow overheating consumer spending, should taxes and interest rates move UP or DOWN?",
          "Match fiscal policy (tax & spending) and monetary policy (interest rates) both pulling demand downward.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "external-pestle-ethics",
        question:
          "Following a change of national government, ministers unexpectedly cancel green-energy subsidies and withdraw from a regional trade agreement, forcing a wind-turbine manufacturer to scrap a planned factory. Which **PESTLE** category triggered this shock?",
        options: [
          "Social demographic shift",
          "Political policy instability",
          "Technological product obsolescence",
          "Environmental harvest disruption",
        ],
        answerIndex: 1,
        explanation:
          "Changes in **government stability, trade agreements, subsidy priorities and public-sector policy** belong under the **Political** factor of PESTLE. A frequent exam confusion is placing subsidy cancellations or trade-deal collapses under *Environmental* merely because the affected firm builds wind turbines.",
        hints: [
          "Look past the product (wind turbines) to identify WHAT caused the shock: a new government cancelling subsidies and a trade deal.",
          "Trade deals, government stability and subsidy priorities sit under which letter of P-E-S-T-L-E?",
        ],
      },
      {
        id: "location-globalisation-external-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "location-decisions",
        question:
          "A UK clothing retailer considers relocating garment stitching from Leicester to a lower-wage overseas factory. Alongside lower wage costs per shirt, which cluster of **operational and external risks** must directors evaluate?",
        options: [
          "Guaranteed zero shipping times, zero tariff risk, and automatic UK enterprise-zone location grants",
          "Permanent elimination of foreign exchange-rate exposure and total exemption from ethical consumer scrutiny",
          "Automatic conversion of the UK retailer into a state-owned utility with zero warehouse fixed costs",
          "Longer container shipping lead times, currency/tariff exposure, and potential supply-chain labour-ethics backlash",
        ],
        answerIndex: 3,
        explanation:
          "Offshoring production to lower-wage countries cuts unit wage costs *but* introduces **longer global supply-chain lead times**, vulnerability to **exchange-rate swings (WPIDEC) and import tariffs**, plus **reputational/boycott risks** if overseas working conditions are poorly audited. A common exam mistake is evaluating international location purely on wage rates alone.",
        hints: [
          "Think beyond wage savings: what can go wrong when clothes must cross oceans, borders and currencies?",
          "Include logistics delays, exchange-rate/tariff changes AND ethical working-condition audits.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "globalisation-mncs",
        question:
          "When a multinational carmaker opens a plant in a developing **host country** paying formal wages well above informal local alternatives, how does the **local multiplier effect** benefit surrounding communities?",
        options: [
          "It forces all local cafés, barbers and market stalls to pay 80% profit repatriation fees to London",
          "It eliminates every local domestic supplier immediately by importing 100% of workers' groceries from abroad",
          "Factory workers spend their higher wages in local shops, housing and transport, lifting domestic revenues and creating extra jobs",
          "It automatically raises the host central bank's inflation rate to zero while halving local electricity supply",
        ],
        answerIndex: 2,
        explanation:
          "Formal MNC wages spark a **local multiplier effect**: newly employed workers spend their incomes at nearby cafés, landlords, clinics and transport operators, boosting wider host-country demand, jobs and indirect tax receipts. Students often stop at 'creates factory jobs' without explaining this secondary community ripple.",
        hints: [
          "Follow the money AFTER factory workers receive their monthly pay packets!",
          "Where do workers spend their wages locally, and who else gains business as a result?",
        ],
      },
      {
        id: "location-globalisation-external-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trade-exchange-rates",
        question:
          "Sterling appreciates by 15% against the euro (**SPICED**). A UK ceramic tile exporter sells standard bathroom tiles into France facing dozens of identical Spanish and Italian rivals (**price-elastic demand**). What strategic dilemma does the UK exporter face?",
        options: [
          "Holding its £ price makes its tiles 15% dearer in € and loses French orders, whereas cutting its £ price protects volume but squeezes profit margin",
          "Keeping its £ price makes its tiles 15% cheaper in €, causing French orders to surge effortlessly",
          "Raising its £ price by 15% eliminates eurozone competition because standard tiles are highly price inelastic",
          "A stronger pound lowers French VAT rates automatically so both volume and sterling profit margin expand",
        ],
        answerIndex: 0,
        explanation:
          "Under **SPICED** (Strong Pound Exports Dearer), an exporter selling a **price-elastic** commodity with close European substitutes is caught in a squeeze: holding its sterling price pushes its euro price up 15% (driving French buyers to Spanish tiles), while cutting its sterling price to keep € prices flat directly **erodes its Gross Profit Margin**. Students sometimes forget the margin-cut alternative.",
        hints: [
          "Check the two choices an exporter has under SPICED: keep £ price unchanged OR cut £ price to hold € price steady.",
          "Remember standard bathroom tiles have close Spanish/Italian substitutes — demand is PRICE ELASTIC!",
        ],
      },
      {
        id: "location-globalisation-external-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "government-policies",
        question:
          "During a period of rising **income tax** and higher **mortgage interest rates**, why does a **budget discount supermarket** often outperform a premium luxury department store?",
        options: [
          "Budget supermarkets are legally exempt from paying corporation tax, VAT and staff wages during downturns",
          "Higher mortgage rates automatically increase luxury shoppers' discretionary spending on designer handbags",
          "Central banks transfer mortgage interest payments directly into budget supermarkets' bank accounts",
          "Households with lower discretionary income cut luxury treats and trade down to value-priced grocery essentials",
        ],
        answerIndex: 3,
        explanation:
          "Higher income tax and mortgage payments squeeze household discretionary income, hitting **income-elastic luxury retailers** hardest while driving cost-conscious families to **trade down** to **budget discounters** selling essential staples. Assuming higher rates hurt every business identically is a major IGCSE misconception!",
        hints: [
          "Think about how a family adjusts its shopping basket when taxes and monthly mortgage bills both climb.",
          "Contrast trading down on essentials (value grocers) against postponing designer luxuries.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "external-pestle-ethics",
        question:
          "Beyond attracting eco-conscious shoppers, how can authentic **business ethics** (such as paying living wages and enforcing clean production) improve a company's **internal workforce performance**?",
        options: [
          "It allows managers to eliminate all employee training and ignore workplace health-and-safety standards",
          "It strengthens employer reputation, motivating staff, aiding recruitment of skilled talent and lowering labour turnover",
          "It legally entitles the company to pay below the statutory minimum wage in exchange for eco awards",
          "It replaces all factory employees with unpaid pressure-group volunteers across global plants",
        ],
        answerIndex: 1,
        explanation:
          "Genuine ethical leadership acts as a strong non-financial motivator — boosting **staff pride and morale**, attracting skilled values-driven applicants, and cutting expensive **labour turnover** and recruitment costs. Students often evaluate ethics purely through customer prices and forget the powerful employee motivation benefit!",
        hints: [
          "Think synoptically about Strand 2 (People): would talented employees rather work for a respected ethical brand or a scandal-hit polluter?",
          "Connect employer reputation to motivation, recruitment and staff retention.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "location-decisions",
        question:
          "FreshPress Juices Ltd sells **50,000 bottles per month** at **£3.00** (`production variable cost = £1.40/bottle`; `other fixed costs = £35,000/month`). **Site A (City Edge)** charges **£15,000/month rent** with **£0.10/bottle** delivery cost. **Site B (Rural Unit)** charges **£6,000/month rent** with **£0.35/bottle** chilled van delivery cost. Which site earns higher monthly operating profit, and by how much?",
        options: [
          "Site A by £3,500 per month",
          "Site B by £9,000 per month",
          "Site B by £3,500 per month",
          "Site A by £12,500 per month",
        ],
        answerIndex: 0,
        explanation:
          "**Site A:** unit contribution = {{£3.00 - (£1.40 + £0.10) = £1.50}} → {{50000 * £1.50 = £75000}}; fixed costs = {{£15000 + £35000 = £50000}} → Profit = **£25,000**. **Site B:** unit contribution = {{£3.00 - (£1.40 + £0.35) = £1.25}} → {{50000 * £1.25 = £62500}}; fixed costs = {{£6000 + £35000 = £41000}} → Profit = **£21,500**. Site A wins by **£3,500/month** because Site B's £12,500 higher chilled delivery cost wipes out its £9,000 rent saving! Picking Site B by £9,000 ignores transport costs completely.",
        hints: [
          "Site A: unit contribution = £3.00 − £1.50 = £1.50 → £75,000 minus (£15,000 + £35,000) = £25,000 profit.",
          "Site B: unit contribution = £3.00 − £1.75 = £1.25 → £62,500 minus (£6,000 + £35,000) = £21,500 profit.",
          "Compare £25,000 vs £21,500 — cheap rural rent loses once extra £0.25/bottle delivery is multiplied by 50,000 bottles!",
        ],
      },
      {
        id: "location-globalisation-external-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "globalisation-mncs",
        question:
          "Why can weak **environmental and labour laws** in a developing **host country** turn inward multinational investment into a long-run net social loss for local citizens?",
        options: [
          "Weak local laws legally prohibit multinationals from exporting finished goods or earning foreign exchange",
          "Weak regulations force multinationals to pay excessive local wages that bankrupt the host central bank",
          "Unethical MNCs may pollute rivers, deplete finite natural resources or run sweatshops, leaving lasting health and cleanup costs while profits leave abroad",
          "Weak labour regulations prevent any local workers from being hired inside foreign-owned assembly factories",
        ],
        answerIndex: 2,
        explanation:
          "When host governments under-regulate to chase FDI, unethical MNCs may exploit loopholes — **polluting waterways, depleting local resources or operating long-hour sweatshops** — leaving local communities to shoulder permanent environmental and health damages while operating profits are repatriated abroad. Students sometimes treat *all* FDI as automatically beneficial without checking host regulatory safeguards.",
        hints: [
          "Think about the 'Environmental & labour exploitation' drawback of MNCs in host nations with weak enforcement.",
          "Contrast short-run factory output against long-run river pollution, worker harm and profit repatriation.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "SunPower Ltd imports solar inverters from abroad at **$250 each**. Last year **£1 = $1.25** and the UK import tariff was **10%**. This year the pound **depreciates** to **£1 = $1.00** (**WPIDEC**) AND the import tariff rises to **15%**. By how much (£) does SunPower Ltd's **landed cost per inverter rise**?",
        options: ["£50.00", "£67.50", "£55.00", "£287.50"],
        answerIndex: 1,
        explanation:
          "**Last year:** pre-tariff = {{$250 / 1.25 = £200}}; plus 10% tariff = {{£200 * 1.10 = £220.00}}. **This year:** pre-tariff = {{$250 / 1.00 = £250}}; plus 15% tariff = {{£250 * 1.15 = £287.50}}. Landed cost increase = {{£287.50 - £220.00 = £67.50}}! Traps: £50.00 ignores both tariffs, £55.00 forgets the tariff jumped to 15%, and £287.50 gives the new total cost rather than the increase.",
        hints: [
          "Step 1 (Last year): ($250 ÷ 1.25 = £200) × 1.10 (10% tariff) = £220.00.",
          "Step 2 (This year): ($250 ÷ 1.00 = £250) × 1.15 (15% tariff) = £287.50.",
          "Step 3: Subtract £220.00 from £287.50 to find the landed cost rise!",
        ],
      },
      {
        id: "location-globalisation-external-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "government-policies",
        question:
          "If a government raises an **indirect tax** (such as VAT or an excise duty) by 5 percentage points, why can a supplier of an essential or strongly brand-loyal **price-inelastic** good pass almost the entire tax onto retail prices without losing much sales volume?",
        options: [
          "Price-inelastic products are legally exempt from indirect taxes and pay only direct income tax instead",
          "Because buyers face dozens of identical cheap substitutes, they immediately buy twice as much after price hikes",
          "Because indirect taxes are deducted from shareholders' dividends rather than added onto retail shelf prices",
          "Because buyers have few close substitutes and remain relatively insensitive to price increases, protecting both volume and profit margin",
        ],
        answerIndex: 3,
        explanation:
          "Indirect tax hikes hit **price-elastic** goods hardest (where buyers switch away rapidly). By contrast, when demand is **price inelastic** (essentials or unique patented goods with few substitutes), consumers absorb higher tax-inclusive prices with only a small drop in quantity demanded — letting the firm protect its margin. Students often miss this crucial PED nuance when evaluating VAT hikes.",
        hints: [
          "Compare how shoppers react to a 5% price rise on an essential medicine or utility vs on a replaceable mid-market pizza.",
          "Connect low price sensitivity (**price inelasticity**) to whether the business can pass on the tax without collapsing sales.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "external-pestle-ethics",
        question:
          "Under which combination of market conditions is a consumer business **most likely** to turn higher short-run ethical sourcing costs into **higher long-run operating profit**?",
        options: [
          "Selling unbranded B2B bulk gravel strictly on lowest-bid price tenders to cost-cutting road contractors",
          "Running vague unverified eco-slogans while cutting corners on factory safety to avoid audit expenses",
          "Targeting values-driven buyers willing to pay an ethical price premium backed by credible third-party certification that lowers price elasticity",
          "Operating during a severe recession in a price-elastic commodity market with zero brand differentiation",
        ],
        answerIndex: 2,
        explanation:
          "Authentic ethics boosts long-run profit when **third-party certification** (avoiding greenwashing) builds a **differentiated brand USP**, making demand more **price inelastic** among values-conscious shoppers so the firm earns a sustainable **ethical price premium** and shields itself from boycotts. Students often oversimplify by saying ethics *always* raises profit regardless of target market.",
        hints: [
          "Ask WHICH customers will actually pay extra for Fairtrade or plastic-free credentials, and WHAT stops them suspecting greenwashing.",
          "Combine values-driven target segment + credible verification + lower Price Elasticity of Demand.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "location-decisions",
        question:
          "A bespoke luxury tailoring house on London's prestigious Savile Row is offered a 50% rent reduction plus a government grant to relocate to an out-of-town suburban enterprise zone. Why could accepting this cheaper site actually **reduce** annual operating profit?",
        options: [
          "Abandoning Savile Row prestige could alienate wealthy international walk-in clients, cutting high-margin sales by more than the rent saving",
          "Enterprise zones legally ban bespoke tailoring businesses from charging more than £100 per suit",
          "Savile Row tailors are bulk-reducing heavy industries requiring direct motorway lorry access to wool mines",
          "Government regional grants must be deducted directly from a firm's annual gross profit margin every year",
        ],
        answerIndex: 0,
        explanation:
          "Location shapes **brand prestige and revenue ceiling** as well as fixed rent! For a luxury Savile Row tailor, the famous address underpins its **price-inelastic heritage USP** and draws affluent global clients; saving rent in a suburban enterprise zone can trigger a revenue loss far exceeding the fixed-cost cut. A classic exam error is picking whichever site has the lowest rent.",
        hints: [
          "Weigh the classic location trade-off: fixed-cost savings (50% lower rent) vs revenue & luxury brand equity.",
          "Why do wealthy overseas clients specifically fly to Savile Row rather than visiting a suburban industrial park?",
        ],
      },
      {
        id: "location-globalisation-external-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "globalisation-mncs",
        question:
          "A Japanese robotics MNC is evaluating whether to invest $400m building an assembly plant inside **Mexico** (a USMCA free-trade bloc member) to supply US car factories. Which **AJIM** evaluation test best judges whether the investment is worthwhile?",
        options: [
          "Whether building in Mexico permanently abolishes all foreign-exchange fluctuations between the yen, peso and dollar",
          "Whether Mexico can be reclassified as a domestic Japanese prefecture exempt from all international shipping",
          "Whether USMCA tariff savings and shorter US delivery times outweigh the $400m capex, skilled-technician availability and potential trade-rule shifts",
          "Whether the robotics firm can legally operate as a sole trader in Mexico to avoid corporation tax completely",
        ],
        answerIndex: 2,
        explanation:
          "Grade 9 **AJIM** evaluation weighs the clear strategic gains (**tariff-free USMCA access** and faster logistics to US car plants) directly against **capital risk ($400m setup cost)**, local **specialist engineering skill availability** and **political/trade-agreement stability** (*It depends on...*). Treating trade-bloc entry as risk-free misses top-band AO4 marks.",
        hints: [
          "Look for balanced trade-offs weighing tariff/logistics benefits against capex, labour skills and political/trade-bloc risk.",
          "Eliminate claims that FDI removes currency risk or lets a giant MNC become a sole trader.",
        ],
      },
      {
        id: "location-globalisation-external-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trade-exchange-rates",
        question:
          "A UK precision-tools manufacturer imports 60% of its specialist steel parts from Germany AND exports 60% of its finished tools back to German factories. Why is its profit margin **partially cushioned** against £/€ exchange-rate swings?",
        options: [
          "When sterling rises (SPICED) cheaper German steel offsets dearer German exports, and when sterling falls (WPIDEC) cheaper exports offset dearer steel",
          "Importing and exporting with the same trade bloc legally locks the £/€ exchange rate permanently at £1 = €1.00",
          "Customs authorities refund 100% of exchange-rate losses whenever imports equal exports",
          "Both SPICED and WPIDEC simultaneously lower imported steel bills while raising export revenue in every scenario",
        ],
        answerIndex: 0,
        explanation:
          "This is the **top evaluation insight** for 9/12-mark exchange-rate essays: firms that **both import materials AND export finished goods** experience opposing currency forces (**SPICED** cuts input costs while hurting export prices; **WPIDEC** boosts export competitiveness while inflating input costs), creating a partial **natural hedge**! Students frequently analyse only the export half and miss the offsetting import effect.",
        hints: [
          "Trace BOTH sides under SPICED: what happens to German steel import costs vs German finished-tool export prices?",
          "Now trace BOTH sides under WPIDEC — notice how costs and export demand move in opposite directions!",
        ],
      },
      {
        id: "location-globalisation-external-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "government-policies",
        question:
          "MeadowView Garden Centre Ltd funds its seasonal spring plant stock using a **£120,000 variable-rate bank overdraft**. In March, the central bank raises interest rates by 4 percentage points AND weeks of freezing rain (**Environmental** PESTLE shock) keep weekend shoppers away. Which immediate business threat strikes MeadowView first?",
        options: [
          "Automatic takeover by a multinational automotive conglomerate under competition law",
          "Immediate reduction in fixed staff wages because central banks pay salaries during bad weather",
          "Surging export tariffs on garden shrubs sold to residential UK households",
          "A severe short-term cash-flow liquidity squeeze as higher overdraft interest outflows collide with delayed sales inflows",
        ],
        answerIndex: 3,
        explanation:
          "Combining a **monetary shock** (immediately higher variable overdraft interest outflows) with an **environmental shock** (delayed spring shopper cash inflows and perishable plant stock) triggers an acute **cash-flow / liquidity crunch** — linking Strand 1 external shocks directly to Strand 3 cash-flow forecasting! Even profitable seasonal firms can fail if cash runs dry before summer inflows arrive.",
        hints: [
          "Think synoptically about cash INFLOWS (shoppers staying home in freezing rain) vs cash OUTFLOWS (higher overdraft interest + stock bills).",
          "What immediate financial danger threatens a seasonal firm when outflows rise just as inflows stall?",
        ],
      },
      {
        id: "location-globalisation-external-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "external-pestle-ethics",
        question:
          "An independent high-street bookshop faces rising urban commercial rents (**Economic**), rapid growth of e-books and audiobooks (**Technological**), and young adults seeking cosy community third-spaces (**Social**). Which **4Ps strategic pivot** best responds to all three PESTLE shifts simultaneously?",
        options: [
          "Stop ordering popular paperbacks, ban Wi-Fi, and double shop-floor space on an even pricier high-street corner",
          "Convert part of the shop into a high-margin bookshop-café hosting ticketed author nights alongside an online click-and-collect subscription",
          "Ignore digital competitors and lobby the central bank to impose a 50% import quota on domestic audiobooks",
          "Close all customer seating and switch exclusively to bulk-reducing raw paper-pulp manufacturing inside the store",
        ],
        answerIndex: 1,
        explanation:
          "PESTLE scanning exists to guide **proactive 4Ps adaptation**: adding a high-margin **café & ticketed author events** monetises the *Social* community trend to offset *Economic* rent pressure, while launching an **online click-and-collect subscription** embraces *Technological* e-commerce habits instead of fighting them. Students often suggest passive cost-cutting alone rather than adapting the marketing mix.",
        hints: [
          "Check which strategy answers ALL THREE external forces: paying high rent (Economic), adapting to digital habits (Technological), and tapping social community hangouts (Social).",
          "Look for a proactive 4Ps pivot (product/service + place/digital + revenue streams) rather than passive denial.",
        ],
      },
    ],
  },
];
