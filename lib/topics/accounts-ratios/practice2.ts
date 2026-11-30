import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "accounts-ratios-p3",
    title: "Written Paper 3 — Investigating Small Business Accounts & Ratios (Paper 1 Focus)",
    questions: [
      {
        id: "accounts-ratios-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "**Case Study — Hearthstone Pottery (9 employees):** Hearthstone Pottery in Cornwall produces handmade stoneware mugs for coastal gift shops. Last year clay, glaze and boxes cost £26,000, while kiln-studio rent, van insurance and local radio adverts cost £31,000.\n\n**Outline** one reason why Hearthstone Pottery separates **Cost of Sales** from **Overhead Expenses** on its Statement of Comprehensive Income. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Splitting direct inputs from fixed overheads lets the Cornwall founder isolate gross profit from operating profit, pinpointing whether weaker earnings come from rising clay and glaze supplier bills or escalating studio rent and radio advertising.",
        markScheme: [
          {
            point: "Identifies diagnostic benefit of separation (isolating Gross Profit vs Operating Profit to pinpoint which cost layer drove profit changes).",
            keywords: ["pinpointing", "pinpoint", "isolate", "isolating", "gross profit", "operating profit"],
          },
          {
            point: "Applies directly to Hearthstone Pottery's context (clay/glaze/mugs vs studio rent/radio advertising in Cornwall).",
            keywords: ["cornwall", "glaze", "escalating", "supplier", "advertising"],
          },
        ],
        commonError:
          "Defining Cost of Sales and Expenses generically without linking to how the pottery founder diagnoses clay/glaze supplier spikes versus studio rent (capped at 1/2!).",
        hints: [
          "Recall Edexcel's 2-mark *Outline* rule: 1 clear accounting reason + 1 explicit link to Hearthstone Pottery.",
          "Think about how separating Gross Profit from Operating Profit helps locate *where* a profit problem started.",
        ],
      },
      {
        id: "accounts-ratios-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "financial-position",
        question:
          "**Case Study — Bramble Cycle Repairs (7 employees):** Bramble Cycle Repairs in Cambridge holds £18,000 of spare parts, £6,000 of unpaid corporate fleet invoices and £4,000 in cash, while owing parts wholesalers £21,000 due within 30 days.\n\n**Outline** one reason why maintaining positive **Working Capital** is important for Bramble Cycle Repairs. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Its £7,000 net current asset cushion enables the Cambridge workshop to settle mechanics' weekly wages, rent and wholesale parts bills promptly while waiting for corporate fleet clients to clear their invoices.",
        markScheme: [
          {
            point: "Identifies the day-to-day liquidity role of positive Working Capital (paying routine short-term bills/wages/suppliers on time, OR calculates the £7,000 cushion).",
            keywords: ["7,000", "cushion", "promptly", "wages", "settle"],
          },
          {
            point: "Applies directly to Bramble Cycle Repairs' context (Cambridge mechanics, wholesale parts bills, corporate fleet clients).",
            keywords: ["mechanics", "workshop", "wholesale", "clients", "clear"],
          },
        ],
        commonError:
          "Stating 'working capital increases profit' instead of explaining day-to-day cash-cycle bill settlement in the Cambridge cycle workshop context.",
        hints: [
          "Calculate Bramble's Working Capital (`£28,000 Current Assets − £21,000 Current Liabilities = £7,000`) to anchor your answer!",
          "Link that liquidity buffer directly to paying mechanics and parts wholesalers while waiting on fleet clients.",
        ],
      },
      {
        id: "accounts-ratios-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "**Explain** one risk to a small business of raising its selling prices to improve its **Gross Profit Margin**. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Although a higher sticker price widens profit retained on each unit sold, customers in competitive markets often display price-elastic demand when close substitutes exist. Consequently, price-sensitive buyers switch away to cheaper local rivals, causing unit sales volume to drop steeply. As a result, total revenue and overall gross profit in pounds can fall despite the higher percentage margin per item.",
        markScheme: [
          {
            point: "AO1 Knowledge: Identifies demand sensitivity / price elasticity of demand (PED) when close substitutes or rival firms exist.",
            keywords: ["elastic", "price-elastic", "substitutes", "price-sensitive"],
          },
          {
            point: "AO3 Link 1: Explains customer reaction (shoppers switch to cheaper rivals, reducing unit sales volume sharply).",
            keywords: ["switch", "rivals", "volume", "cheaper"],
          },
          {
            point: "AO3 Link 2: Connects to final financial impact (total revenue and gross profit in pounds fall despite a higher unit percentage).",
            keywords: ["total revenue", "pounds", "overall", "fall"],
          },
        ],
        commonError:
          "Claiming that raising selling prices *reduces* Gross Profit Margin per unit — in fact GPM per unit rises, but falling sales volume shrinks *total gross profit in pounds*!",
        hints: [
          "3-mark generic *Explain* = 1 business risk + 2 linked cause-and-effect steps (*this means... therefore...*).",
          "Bring in **Price Elasticity of Demand (PED)** and distinguish *margin % per unit* from *total gross profit in £*.",
        ],
      },
      {
        id: "accounts-ratios-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "**Explain** one reason why owners of a private limited company should benchmark their **Return on Capital Employed (ROCE)** against the **bank savings interest rate**. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "A bank deposit pays a virtually risk-free interest return, whereas tying up personal equity in a trading company exposes shareholders to commercial losses. Comparing ROCE against the deposit rate tests whether the business delivers an adequate risk premium for entrepreneurial effort. If ROCE slips below the savings rate, investors earn a poorer return than leaving cash safely in a bank and may withdraw capital or refuse further funding.",
        markScheme: [
          {
            point: "AO1 Knowledge: Identifies the bank savings rate as a risk-free return benchmark compared with risky business investment.",
            keywords: ["risk-free", "deposit", "commercial", "risky"],
          },
          {
            point: "AO3 Link 1: Explains the comparison test (checks whether ROCE delivers a sufficient risk premium / reward above safe interest).",
            keywords: ["risk premium", "adequate", "reward", "entrepreneurial"],
          },
          {
            point: "AO3 Link 2: Develops investor consequence (if ROCE falls below the savings rate, shareholders earn worse returns and may pull out or withhold funding).",
            keywords: ["withdraw", "poorer", "refuse", "withhold", "safely"],
          },
        ],
        commonError:
          "Saying 'ROCE must beat the bank rate otherwise the company goes bankrupt immediately' — a firm below the bank rate can still be profitable, yet fails to reward investors for risk.",
        hints: [
          "Contrast a **risk-free bank deposit** against risking capital in a commercial company.",
          "Trace the 3-step chain: risk-free yardstick → risk premium test → investor decision if ROCE drops below the bank rate.",
        ],
      },
      {
        id: "accounts-ratios-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "**Case Study — Saffron Spice Kitchen (14 employees):** Saffron Spice Kitchen supplies jarred curry sauces to farm shops across Devon. Last year it invoiced £240,000 of credit sales, incurred £110,000 in direct spice and jar costs, paid £85,000 in overheads, and reported £45,000 Operating Profit — yet its bank account slid into an unauthorised overdraft.\n\n**Analyse** why Saffron Spice Kitchen can earn **£45,000 Operating Profit** while simultaneously suffering a severe cash shortage. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Under accruals accounting, revenue of £240,000 is recorded on the income statement the moment Devon farm shops are billed, even when trade receivables take 60 to 90 days to transfer money. Meanwhile, spice wholesalers, glass jar suppliers and kitchen staff demand prompt cash outlays every month. Furthermore, any upfront cash spent buying new simmering kettles or delivery vans drains the bank immediately without deducting the entire asset cost from that year's operating profit, leaving Saffron Spice Kitchen cash-starved despite paper profitability.",
        markScheme: [
          {
            point: "Explains the accruals accounting principle (credit sales count as Revenue immediately when invoiced, before cash lands).",
            keywords: ["accruals", "billed", "moment", "recognised", "paper"],
          },
          {
            point: "Applies to Devon farm-shop context (trade receivables waiting 60–90 days vs paying spice/jar suppliers and kitchen staff).",
            keywords: ["receivables", "wholesalers", "kitchen", "prompt", "transfer"],
          },
          {
            point: "Explains the timing mismatch / cash outflow drain (immediate supplier/wage cash outflows exceed cash collected from buyers).",
            keywords: ["outlays", "outflows", "cash-starved", "drain", "drains"],
          },
          {
            point: "Identifies capital expenditure / non-current asset cash drain (buying equipment/vans reduces cash upfront without charging full cost to Operating Profit).",
            keywords: ["kettles", "vans", "equipment", "entire", "capital"],
          },
        ],
        commonError:
          "Claiming Saffron Spice Kitchen must have miscalculated Operating Profit or made an accounting error — in reality, **Profit ≠ Cash** even when accounts are 100% accurate!",
        hints: [
          "Recall the golden finance rule: **Profit ≠ Cash**!",
          "Build your chain around (1) accruals timing on credit sales to Devon farm shops (`Trade Receivables`), and (2) upfront cash outflows for spices, wages or capital equipment.",
        ],
      },
      {
        id: "accounts-ratios-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "**Case Study — Loom & Linen Ltd (18 employees):** Loom & Linen Ltd runs a bespoke curtain studio in Bath. Its Statement of Financial Position lists: Non-Current Assets £190,000; Inventory £42,000; Trade Receivables £28,000; Cash £10,000; Trade Payables £35,000; Bank Overdraft £15,000; and a 7-Year Bank Loan £80,000.\n\nCalculate Loom & Linen Ltd's **Net Assets** and **Capital Employed**, and explain what each figure signals to a prospective bank lender. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Total Assets equal £270,000 (£190,000 plus £80,000 Current Assets) and Total Liabilities equal £130,000 (£50,000 Current Liabilities plus the £80,000 loan), giving Net Assets of £140,000. Adding the £80,000 long-term loan to £140,000 Total Equity yields Capital Employed of £220,000. To a bank lender, £140,000 Net Assets confirms the Bath studio owners hold a solid equity cushion exceeding existing debts, while £220,000 Capital Employed measures total long-term funding invested so the bank can evaluate gearing and ROCE.",
        markScheme: [
          {
            point: "Correctly calculates Net Assets = £140,000 (`£270,000 Total Assets − £130,000 Total Liabilities`).",
            keywords: ["140,000", "140k"],
          },
          {
            point: "Correctly calculates Capital Employed = £220,000 (`£140,000 Equity + £80,000 7-Year Loan` or `£270,000 − £50,000`).",
            keywords: ["220,000", "220k"],
          },
          {
            point: "Explains what Net Assets signals to a lender (owners' net worth / equity cushion in the Bath studio after all debts).",
            keywords: ["cushion", "net worth", "equity", "exceeding"],
          },
          {
            point: "Explains what Capital Employed signals to a lender (total long-term debt and equity funding base used to assess ROCE or gearing).",
            keywords: ["long-term", "funding", "roce", "gearing"],
          },
        ],
        commonError:
          "Including the £35,000 Trade Payables and £15,000 Bank Overdraft inside Capital Employed (giving £270,000 instead of £220,000)!",
        hints: [
          "First sum Current Assets (`£42k + £28k + £10k = £80k`) and Current Liabilities (`£35k + £15k = £50k`).",
          "Double-check Capital Employed two ways: `Net Assets + 7-Year Loan` MUST equal `Total Assets − Current Liabilities`!",
        ],
      },
      {
        id: "accounts-ratios-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "**Case Study — Cedar Grove Timber Ltd (22 employees):** Cedar Grove Timber Ltd supplies seasoned oak beams in Gloucestershire. It holds Cash of £140,000, Trade Receivables of £70,000, Inventory of £110,000, and Current Liabilities of £80,000 — giving a **Current Ratio of 4.0 : 1**.\n\n**Analyse** why a Current Ratio of **4.0 : 1** could represent a financial weakness rather than a strength for Cedar Grove Timber Ltd. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "A 4.0 : 1 figure sits double the typical 1.5 to 2 : 1 benchmark, signalling excessive idle working capital rather than lean management. Holding £140,000 in dormant bank balances earns minimal interest, while stockpiling £110,000 of oak timber racks up Gloucestershire yard storage, insurance and moisture-warping wastage costs. This carries a high opportunity cost because reinvesting surplus funds into faster sawmill equipment could expand output and lift ROCE.",
        markScheme: [
          {
            point: "Benchmarks 4.0 : 1 against the typical 1.5–2 : 1 guideline and diagnoses excessive / idle working capital.",
            keywords: ["idle", "benchmark", "1.5", "dormant", "excessive"],
          },
          {
            point: "Explains idle cash inefficiency (£140,000 sitting in low-interest bank balances earning minimal return).",
            keywords: ["minimal", "balances", "interest", "unproductive"],
          },
          {
            point: "Applies to timber inventory context (£110,000 oak beams incurring yard storage, insurance or warping/spoilage costs).",
            keywords: ["storage", "insurance", "warping", "wastage", "yard"],
          },
          {
            point: "Develops the opportunity cost / ROCE impact (surplus funds could buy productive sawmill equipment to raise ROCE).",
            keywords: ["opportunity cost", "roce", "sawmill", "reinvesting"],
          },
        ],
        commonError:
          "Praising `4.0 : 1` as 'brilliant liquidity' without identifying idle working capital, storage costs and the opportunity cost to **ROCE**!",
        hints: [
          "Compare `4.0 : 1` against the textbook `1.5 : 1 to 2 : 1` target range.",
          "Explain TWO concrete wastes inside Cedar Grove's Current Assets: idle cash (`£140k`) and bulky oak inventory (`£110k`), then link to **ROCE**!",
        ],
      },
      {
        id: "accounts-ratios-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "**Case Study — Peaks Outdoor Apparel Ltd (26 employees):** Peaks Outdoor Apparel Ltd manufactures waterproof hiking jackets in Cumbria. In 2025 it recorded Revenue of £600,000, Cost of Sales of £330,000, and Overhead Expenses of £210,000 (GPM 45%, OPM 10%). Its managing director wants to push **Operating Profit Margin** above **15%** without increasing jacket selling prices.\n\n**Analyse** two distinct ways Peaks Outdoor Apparel Ltd could increase its **Operating Profit Margin** without raising retail prices. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "First, management could reduce direct Cost of Sales by negotiating bulk-buying discounts on breathable waterproof membranes and zips or minimising fabric offcut waste in the Cumbrian workshop. Lowering direct material input per jacket widens Gross Profit above £270,000 on unchanged £600,000 turnover, flowing straight down to raise both GPM and OPM provided seam quality stays high enough to avoid returns.\n\nSecond, Peaks Outdoor could trim fixed Overhead Expenses sitting below Gross Profit — for example by shifting away from expensive national print magazines towards targeted social-media adverts or downsizing surplus administrative office space. Cutting £30,000 of overheads leaves GPM unchanged at 45% while lifting Operating Profit from £60,000 to £90,000, pushing OPM directly up to 15%.",
        markScheme: [
          {
            point: "Way 1 identified (Cost of Sales lever): Negotiating bulk fabric/zip discounts or cutting direct factory wastage.",
            keywords: ["bulk-buying", "bulk", "discounts", "wastage", "offcut"],
          },
          {
            point: "AO2 context in Chain 1: Waterproof membranes, zips or fabric in the Cumbrian jacket workshop (keeping seam quality).",
            keywords: ["membranes", "zips", "cumbrian", "seam", "returns"],
          },
          {
            point: "AO3 financial link in Chain 1: Lower direct cost widens Gross Profit (`> £270,000`), lifting both GPM and OPM on fixed revenue.",
            keywords: ["270,000", "widens", "both", "unchanged"],
          },
          {
            point: "Way 2 identified (Overhead Expenses lever): Cutting fixed running overheads (switching to targeted digital marketing, cutting admin rent/utilities or delayering).",
            keywords: ["social-media", "targeted", "delayering", "downsizing", "administrative"],
          },
          {
            point: "AO2 context in Chain 2: Replaces costly print magazines or excess office space to save £30,000 (or quantified overhead saving).",
            keywords: ["magazines", "30,000", "office", "90,000"],
          },
          {
            point: "AO3 financial link in Chain 2: Reduces Expenses below Gross Profit, leaving GPM constant while boosting Operating Profit and OPM toward 15%.",
            keywords: ["60,000", "below", "constant", "boosts", "lifting"],
          },
        ],
        commonError:
          "Recommending a price increase (explicitly banned by the stem!) or suggesting two minor overhead cuts instead of contrasting a **Cost of Sales** lever and an **Overhead Expenses** lever.",
        hints: [
          "6-mark *Analyse* = **2 distinct, fully developed chains in context** — obey the constraint: **NO price rises**!",
          "Chain 1: Cut **Cost of Sales** (bulk discounts on waterproof fabric/zips or lower offcut waste) → raises both GPM and OPM.",
          "Chain 2: Cut **Overhead Expenses** (targeted digital ads / leaner admin office) → raises OPM directly (`£30k` saving lifts OP from `£60k` to `£90k`, hitting 15%!).",
        ],
      },
      {
        id: "accounts-ratios-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "**Case Study — Harbourside Microbrewery Ltd (19 employees):** Harbourside Microbrewery in Bristol earned Operating Profit of £48,000 in 2024 on Capital Employed of £300,000 (**ROCE = 16%**). In October 2025 it borrowed a **£200,000 eight-year bank loan** to install an automated canning line that will not begin commercial production until April 2026. Its 2025 Operating Profit reached £55,000 on £500,000 Capital Employed (UK bank savings rate = 4.5%).\n\nCalculate Harbourside Microbrewery's **2025 ROCE**, and **assess** whether this change indicates worsening business performance. *(6 marks — shortened practice with a judgement; in the 4BS1 exam 6-mark questions are Analyse (no judgement), Justify is 9 marks and Evaluate 12)*",
        marks: 6,
        modelAnswer:
          "Harbourside Microbrewery's 2025 ROCE falls to 11% (£55,000 divided by £500,000 times 100), down 5 percentage points from 16%, yet this dip does NOT prove management performance has deteriorated. Core trading actually strengthened because Operating Profit grew by £7,000; the ratio fell purely because the October £200,000 long-term loan expanded the Capital Employed denominator immediately while the idle canning line contributed zero 2025 earnings. Moreover, 11% still more than doubles the 4.5% risk-free savings benchmark. However, success depends heavily on whether Bristol supermarket contracts in 2026 generate enough additional operating profit from canned craft beer to outpace new loan interest and recover ROCE toward 16%. Ultimately, investors must assess performance across 2026 and 2027 once full capacity operates rather than reacting to a temporary investment timing lag.",
        markScheme: [
          {
            point: "Correctly calculates 2025 ROCE = 11% (`£55,000 ÷ £500,000 × 100`, down 5 percentage points).",
            keywords: ["11%", "5 percentage"],
          },
          {
            point: "AJIM Answer upfront: Clearly judges that the fall does NOT automatically signal worsening management performance.",
            keywords: ["deteriorated", "does not", "not prove", "temporary"],
          },
          {
            point: "AO3 timing-lag explanation: Long-term loan inflated Capital Employed immediately in October before the idle canning line earned any 2025 profit (while OP actually rose £7,000).",
            keywords: ["denominator", "7,000", "zero", "idle", "timing lag"],
          },
          {
            point: "Benchmarks 11% positively against the 4.5% risk-free bank savings rate.",
            keywords: ["doubles", "risk-free", "benchmark", "beats"],
          },
          {
            point: "AO4 'It depends' counter-risk: Depends on winning 2026 canned-beer contracts generating profit above new loan interest charges.",
            keywords: ["depends", "contracts", "interest", "supermarket", "outpace"],
          },
          {
            point: "AJIM 'Most important' conclusion: Judge across 2026–2027 at full canning-line utilisation alongside rival craft-brewery trends.",
            keywords: ["ultimately", "2027", "utilisation", "capacity"],
          },
        ],
        commonError:
          "Panicking at the drop from `16%` to `11%` without noticing Operating Profit actually *rose* by £7,000 and the October loan caused a classic day-1 Capital Employed lag!",
        hints: [
          "Calculate 2025 ROCE first: `(£55,000 ÷ £500,000) × 100`.",
          "Apply **AJIM**: Answer upfront (not worsening yet) → Justify with the timing lag (`+£200k` denominator, `£0` canning output yet, `+£7k` OP, still > `4.5%` bank rate).",
          "Weigh **It depends** (2026 canned-beer demand & interest burden) and finish with the **Most important** multi-year judgement.",
        ],
      },
      {
        id: "accounts-ratios-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "**Case Study — VeloCraft E-Bikes Ltd (31 employees):** VeloCraft E-Bikes sells commuter electric bicycles in Leeds. Its 31 December Statement of Financial Position shows Current Assets of £320,000 (of which unsold e-bike **Inventory** is £230,000) and Current Liabilities of £200,000 (including a £90,000 bank overdraft). The founder claims: *'Our Current Ratio is 1.6 : 1, so we have zero liquidity risk and need no changes!'*\n\nCalculate VeloCraft E-Bikes Ltd's **Acid-Test Ratio**, and **evaluate** the founder's claim that the company faces no short-term liquidity risk. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "The founder's complacency is dangerously misplaced because VeloCraft's Acid-Test Ratio is just 0.45 : 1 ((£320,000 minus £230,000) divided by £200,000), far below the 1 : 1 benchmark. Liquid cash and receivables total only £90,000 — meaning just 45p is readily available for every £1 owed short term — while 72% of current assets sit trapped in bulky commuter e-bikes that risk winter demand slumps or battery obsolescence. If the bank recalls its £90,000 overdraft or parts creditors press for settlement, VeloCraft risks insolvency without slashing prices. Admittedly, the 1.6 : 1 Current Ratio could remain manageable if spring cycling orders convert stock swiftly into card sales or if management refinances the overdraft into a five-year loan. Nevertheless, unlike cash-rich supermarkets turning groceries daily, a high-ticket e-bike seller cannot safely operate at 0.45 : 1, so adopting leaner JIT ordering and refinancing short-term debt are urgent priorities.",
        markScheme: [
          {
            point: "Correctly calculates Acid-Test Ratio = 0.45 : 1 (`£90,000 Liquid Assets ÷ £200,000 Current Liabilities`).",
            keywords: ["0.45", "45p"],
          },
          {
            point: "AJIM Answer upfront: Clearly rejects the founder's claim (acute short-term liquidity risk exists).",
            keywords: ["misplaced", "complacency", "dangerously", "reject"],
          },
          {
            point: "AO2/AO3 stock-trap analysis: £230,000 (~72%) tied up in illiquid e-bikes risking winter slowdown or battery/model obsolescence.",
            keywords: ["72%", "trapped", "obsolescence", "winter", "battery"],
          },
          {
            point: "AO3 insolvency link: Bank recalling the £90,000 overdraft or creditors demanding payment forces steep discounts or insolvency.",
            keywords: ["recalls", "insolvency", "creditors", "slashing"],
          },
          {
            point: "AO4 counter-balance / 'It depends': Might survive if spring Leeds commuter demand clears stock fast for cash OR if the overdraft is refinanced into a long-term loan.",
            keywords: ["admittedly", "spring", "refinances", "five-year"],
          },
          {
            point: "AJIM 'Most important' sector judgement: High-ticket e-bikes lack supermarket cash turnover, making JIT stock reduction and debt refinancing urgent.",
            keywords: ["supermarkets", "jit", "urgent", "nevertheless"],
          },
        ],
        commonError:
          "Agreeing with the founder simply because `1.6 : 1` sits inside `1.5–2 : 1`, or subtracting £230,000 Inventory incorrectly without interpreting the `0.45 : 1` crisis in the e-bike sector.",
        hints: [
          "Calculate `Acid-Test Ratio = (£320,000 − £230,000) ÷ £200,000` first (`0.45 : 1`!).",
          "Challenge the founder directly: explain why `£230k` of bulky e-bikes is far riskier than supermarket groceries.",
          "Include a balanced *It depends* counter-point (spring commuter demand / refinancing the £90k overdraft) and a decisive closing action.",
        ],
      },
    ],
  },
  {
    id: "accounts-ratios-p4",
    title: "Written Paper 4 — Investigating Large Plc Financial Analysis & Evaluation (Paper 2 Focus)",
    questions: [
      {
        id: "accounts-ratios-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "**Case Study — Meridian Airways Plc (4,200 employees):** Meridian Airways Plc published its annual Statement of Comprehensive Income showing Revenue up 9% and Operating Profit up 24% following strong summer holiday bookings.\n\n**Outline** one way **employees and trade unions** might use Meridian Airways Plc's Statement of Comprehensive Income. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Cabin crew and pilot unions can cite the 24% surge in operating profit during annual pay bargaining as clear evidence that the airline can afford above-inflation wage rises or improved flight bonuses without threatening survival.",
        markScheme: [
          {
            point: "Identifies how employees/unions use profit statements (bargaining for higher wages, bonuses or assessing job security).",
            keywords: ["bargaining", "wage", "bonuses", "job security", "afford"],
          },
          {
            point: "Applies explicitly to Meridian Airways Plc's context (cabin crew, pilots, airline or the 24% surge in operating profit).",
            keywords: ["cabin", "pilot", "airline", "surge", "flight"],
          },
        ],
        commonError:
          "Writing 'workers look at profit to see if the company makes money' without connecting to pay negotiations or Meridian Airways' cabin crew/pilots (capped at 1/2!).",
        hints: [
          "Link the **24% rise in Operating Profit** directly to annual wage negotiations or job security.",
          "Include specific airline context (pilots, cabin crew, flight bonuses) for full 2/2 marks.",
        ],
      },
      {
        id: "accounts-ratios-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "financial-position",
        question:
          "**Case Study — Albion Pharma Plc (1,800 employees):** Albion Pharma Plc records £480m in laboratory buildings, manufacturing equipment and medicine patents alongside £95m of hospital trade receivables and £60m of finished tablets.\n\n**Outline** the difference between **Non-Current Assets** and **Current Assets** using examples from Albion Pharma Plc. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Non-current assets such as Albion's £480m laboratories and medicine patents are owned for long-term operational use exceeding 12 months, whereas current assets like £95m hospital debtors and £60m tablet stock are expected to convert into cash within one year.",
        markScheme: [
          {
            point: "Defines Non-Current Assets as kept for use > 12 months with an Albion example (laboratories, equipment or patents).",
            keywords: ["exceeding 12", "long-term", "laboratories", "operational"],
          },
          {
            point: "Defines Current Assets as converted to cash < 12 months with an Albion example (hospital debtors/receivables or tablet stock).",
            keywords: ["within one year", "convert into cash", "debtors", "stock"],
          },
        ],
        commonError:
          "Writing 'Non-Current Assets are expensive and Current Assets are cheap' — the accounting distinction is strictly the **12-month timeframe**, not pound size!",
        hints: [
          "Use the exact **12-month rule**: kept > 1 year vs turned into cash < 1 year.",
          "Include one concrete Albion Pharma example for EACH category.",
        ],
      },
      {
        id: "accounts-ratios-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "**Explain** one reason why **window dressing** reduces the reliability of a Public Limited Company's published Statement of Financial Position. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Directors can legally time year-end transactions — such as postponing supplier settlements until January or running a brief December clearance sale — to swell cash on the single snapshot date. This artificially flatters reported liquidity metrics like the acid-test ratio compared with normal mid-year trading. Consequently, banks and trade creditors may misjudge default risk and lend on over-optimistic terms.",
        markScheme: [
          {
            point: "AO1 Knowledge: Explains a legal year-end timing tactic (delaying supplier payments or short-term clearance sales before 31 Dec).",
            keywords: ["postponing", "delaying", "clearance", "snapshot", "timing"],
          },
          {
            point: "AO3 Link 1: Explains how this distorts financial appearance (artificially inflates cash and flatters Acid-Test/Current liquidity ratios vs typical months).",
            keywords: ["flatters", "artificially", "acid-test", "mid-year", "swell"],
          },
          {
            point: "AO3 Link 2: Connects to stakeholder impact (banks, suppliers or investors misjudge insolvency/default risk and make poor credit decisions).",
            keywords: ["misjudge", "creditors", "default", "over-optimistic", "misleads"],
          },
        ],
        commonError:
          "Calling window dressing 'illegal accounting fraud' — Edexcel 4BS1 specifically defines window dressing as **legal** cosmetic timing around the year-end snapshot date!",
        hints: [
          "Give a concrete legal example (delaying supplier bills past 31 Dec or a brief clearance sale).",
          "Trace the 3 steps: legal tactic → flattered year-end liquidity snapshot → misled lenders/suppliers.",
        ],
      },
      {
        id: "accounts-ratios-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "**Explain** the difference between **Gross Profit Margin** and **Markup**, and why confusing them can cause pricing errors for a retailer. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Gross Profit Margin divides gross profit by revenue, whereas Markup divides gross profit by direct cost of sales — meaning Markup is always numerically higher on profitable goods. If a buyer applies a 40% markup thinking it guarantees a 40% margin, the store actually earns only 28.57% of each pound of sales. This shortfall leaves too little gross profit to cover fixed store overheads, squeezing operating profit unexpectedly.",
        markScheme: [
          {
            point: "AO1 Knowledge: Accurately contrasts the two denominators (GPM divides by Revenue vs Markup divides by Cost of Sales).",
            keywords: ["divides", "revenue", "cost of sales", "denominator"],
          },
          {
            point: "AO3 Link 1: Explains the numerical consequence (for profitable sales, Markup % always exceeds GPM %, e.g. 40% markup = only 28.57% GPM).",
            keywords: ["numerically higher", "28.57%", "exceeds", "smaller"],
          },
          {
            point: "AO3 Link 2: Links confusion to pricing/profit impact (under-pricing leaves insufficient gross profit to cover fixed overheads, squeezing operating profit).",
            keywords: ["shortfall", "overheads", "squeezing", "under-pricing"],
          },
        ],
        commonError:
          "Defining both ratios vaguely as 'profit percentage' without naming the exact denominators (`Revenue` vs `Cost of Sales`) or showing why misapplying Markup under-prices goods.",
        hints: [
          "State both exact denominators clearly: **Margin = ÷ Revenue**, **Markup = ÷ Cost of Sales**.",
          "Show what goes wrong if a retailer adds a 40% Markup expecting a 40% GPM!",
        ],
      },
      {
        id: "accounts-ratios-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "**Case Study — Caledonia Sportswear Plc (650 employees):** Caledonia Sportswear Plc imports technical running fabrics from Vietnam and sells trainers and jackets across 70 UK stores. Between 2024 and 2025, Pound Sterling depreciated sharply while Caledonia kept UK store prices frozen:\n- **2024:** Revenue £40m, Cost of Sales £22m, Expenses £12m\n- **2025:** Revenue £42m, Cost of Sales £26.04m, Expenses £12.6m\n\nCalculate Caledonia Sportswear Plc's **Gross Profit Margin** in 2024 and 2025, and explain the likely cause of the change. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "In 2024 Gross Profit was £18m (£40m minus £22m), giving a 45% GPM (£18m divided by £40m times 100). In 2025 Gross Profit slipped to £15.96m (£42m minus £26.04m), pulling GPM down seven percentage points to 38%. Under WPIDEC, a weaker pound made imported Vietnamese running fabrics substantially dearer in sterling terms, inflating direct material costs. Because Caledonia held British retail prices unchanged across its 70 shops, it absorbed the full exchange-rate squeeze inside its gross margin.",
        markScheme: [
          {
            point: "Correctly calculates 2024 GPM = 45% (`£18m ÷ £40m × 100`).",
            keywords: ["45%", "18m"],
          },
          {
            point: "Correctly calculates 2025 GPM = 38% (`£15.96m ÷ £42m × 100`, a 7 percentage-point drop).",
            keywords: ["38%", "15.96"],
          },
          {
            point: "Explains currency cause using WPIDEC (weaker sterling made imported Vietnamese running fabrics costlier in £, inflating Cost of Sales).",
            keywords: ["wpidec", "weaker", "dearer", "vietnamese", "inflating"],
          },
          {
            point: "Connects to frozen retail prices (keeping UK store prices unchanged forced Caledonia to absorb the cost spike, compressing GPM).",
            keywords: ["absorbed", "absorb", "unchanged", "squeeze", "compressing"],
          },
        ],
        commonError:
          "Subtracting Overhead Expenses (£12m / £12.6m) as well and reporting Operating Profit Margin (15% and 8%) instead of **Gross Profit Margin**!",
        hints: [
          "Compute `Gross Profit = Revenue − Cost of Sales` for BOTH years — ignore Overhead Expenses (`£12m` and `£12.6m`)!",
          "Link Sterling depreciation (**WPIDEC**) directly to Vietnamese fabric import bills vs frozen UK trainer/jacket prices.",
        ],
      },
      {
        id: "accounts-ratios-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "**Case Study — Sector Comparison:** **Apex Cloud Systems Plc** (520 staff, enterprise software) and **Titan Rail Freight Plc** (1,900 staff, locomotive haulage) both earned **Operating Profit of £18m** in 2025. Apex Cloud employed **£60m** of capital, whereas Titan Rail employed **£225m** of capital.\n\nCalculate **ROCE** for both Plcs, and analyse why comparing their ROCE figures directly is misleading for an institutional investor. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Apex Cloud achieved a 30% ROCE (£18m divided by £60m times 100), whereas Titan Rail posted 8% (£18m divided by £225m times 100). Directly branding Titan Rail poorly managed is flawed because the two businesses operate vastly different capital structures. Freight haulage is heavily capital-intensive, requiring costly locomotives, rolling stock and depots that naturally inflate the £225m denominator, while asset-light cloud software needs minimal physical equipment; institutional investors must benchmark each firm against same-sector rivals instead.",
        markScheme: [
          {
            point: "Correctly calculates Apex Cloud ROCE = 30% (`£18m ÷ £60m × 100`).",
            keywords: ["30%"],
          },
          {
            point: "Correctly calculates Titan Rail ROCE = 8% (`£18m ÷ £225m × 100`).",
            keywords: ["8%"],
          },
          {
            point: "Explains structural industry difference (capital-intensive freight locomotives/depots inflate denominator vs asset-light cloud software).",
            keywords: ["capital-intensive", "asset-light", "locomotives", "depots", "denominator"],
          },
          {
            point: "Concludes with correct benchmarking principle (investors must compare each Plc against same-sector competitors and its own historic trend).",
            keywords: ["same-sector", "same-industry", "benchmark", "rivals", "competitors"],
          },
        ],
        commonError:
          "Concluding that 'Titan Rail is failing because 8% is much lower than 30%' without evaluating capital-intensive vs asset-light business models.",
        hints: [
          "Calculate both percentages cleanly (`18 ÷ 60 × 100` and `18 ÷ 225 × 100`).",
          "Contrast physical **Non-Current Assets** needed for rail freight against an **asset-light** software business!",
        ],
      },
      {
        id: "accounts-ratios-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "**Case Study — FreshMart Supermarkets Plc (38,000 employees):** FreshMart Supermarkets operates 420 UK grocery stores. Its Statement of Financial Position reports Current Assets of £1.4bn (including £0.65bn of grocery inventory) and Current Liabilities of £1.25bn, resulting in a Current Ratio of **1.12 : 1** and an Acid-Test Ratio of **0.60 : 1**.\n\n**Analyse** why FreshMart Supermarkets Plc can operate safely at an **Acid-Test Ratio of 0.60 : 1** despite sitting well below the textbook `1 : 1` benchmark. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Although 0.60 : 1 looks alarming under standard rules, FreshMart's high-volume grocery model generates continuous daily cash inflows. Shoppers pay immediately by debit card or cash at checkouts, keeping trade receivables minimal while perishable essentials turn over within days rather than stagnating in warehouses. Simultaneously, FreshMart's immense buying power lets it negotiate 60 to 90 days trade credit from food suppliers, inflating trade payables inside Current Liabilities while checkout receipts comfortably settle maturing invoices on time.",
        markScheme: [
          {
            point: "Identifies immediate customer cash/card checkout inflows creating tiny Trade Receivables.",
            keywords: ["checkout", "debit card", "immediately", "receivables", "inflows"],
          },
          {
            point: "Explains rapid stock turnover of everyday/perishable groceries converting inventory quickly into cash.",
            keywords: ["rapid", "turn over", "perishable", "turnover", "days"],
          },
          {
            point: "Explains long supplier trade-credit terms (60–90 days from food suppliers inflating Trade Payables / Current Liabilities).",
            keywords: ["60", "90", "trade credit", "payables", "buying power"],
          },
          {
            point: "Synthesises why 0.60 : 1 is sustainable (steady daily till receipts cover maturing supplier bills without hoarding idle liquid cash).",
            keywords: ["maturing", "settle", "continuous", "sustainable", "comfortably"],
          },
        ],
        commonError:
          "Applying the textbook `1 : 1` rule blindly and warning that FreshMart is about to go bankrupt — always adapt liquidity benchmarks to the **supermarket business model**!",
        hints: [
          "Compare how fast **customers pay FreshMart** (instant checkout cash/card) versus how slowly **FreshMart pays food suppliers** (60–90 days trade credit)!",
          "Explain why grocery stock turns into cash far faster than luxury furniture or cars.",
        ],
      },
      {
        id: "accounts-ratios-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "income-statement",
        question:
          "**Case Study — Kestrel Renewables Plc (890 employees):** Kestrel Renewables manufactures offshore wind-turbine blades and reported **Profit for the Year of £24m** in 2025. Institutional pension-fund shareholders are lobbying for an **£18m dividend payout**, while the Chief Engineer wants to retain **£20m** internally to construct a next-generation carbon-blade factory without taking a high-interest bank loan.\n\n**Analyse** the financial trade-off facing Kestrel Renewables Plc's board when deciding how to appropriate its £24m **Profit for the Year** between **Dividends** and **Retained Profit**. *(6 marks)*",
        marks: 6,
        modelAnswer:
          "Prioritising the £18m dividend satisfies institutional pension funds seeking steady cash income, which supports share-price stability and keeps investors loyal if Kestrel ever needs to issue new shares. However, paying out £18m leaves only £6m in retained profit, forcing Kestrel to borrow £14m in long-term debt for the carbon-blade plant; this adds ongoing interest Finance Costs that shrink future Profit for the Year and raise financial risk.\n\nConversely, retaining £20m provides zero-interest internal finance to build the wind-turbine blade factory without diluting ownership or inflating Non-Current Liabilities, strengthening Total Equity reserves and future operating competitiveness. Yet cutting annual dividends sharply to £4m risks institutional investors selling their shares in protest, depressing Kestrel's share price and increasing vulnerability to a hostile takeover.",
        markScheme: [
          {
            point: "Strand 1 Benefit (High Dividends £18m): Rewards institutional pension funds with immediate cash income, supporting share price / investor loyalty.",
            keywords: ["pension", "income", "loyal", "stability", "satisfies"],
          },
          {
            point: "Strand 1 Context & numbers: Leaves only £6m retained internally, creating a £14m funding gap for the carbon-blade factory.",
            keywords: ["6m", "14m", "carbon-blade", "borrow"],
          },
          {
            point: "Strand 1 Financial drawback: External long-term borrowing adds annual interest Finance Costs, lowering future Profit for the Year and raising debt risk.",
            keywords: ["finance costs", "interest", "debt", "risk"],
          },
          {
            point: "Strand 2 Benefit (High Retained Profit £20m): Interest-free internal finance funds expansion without diluting ownership or raising Non-Current Liabilities.",
            keywords: ["zero-interest", "interest-free", "internal", "diluting"],
          },
          {
            point: "Strand 2 Context & balance-sheet link: Strengthens Total Equity reserves and funds long-term wind-turbine competitiveness.",
            keywords: ["reserves", "total equity", "competitiveness", "blade"],
          },
          {
            point: "Strand 2 Financial drawback: Slashing dividends to £4m may trigger institutional share sell-offs, depressing share price or inviting hostile bids.",
            keywords: ["4m", "sell-offs", "selling", "depressing", "takeover"],
          },
        ],
        commonError:
          "Only arguing one side (e.g. 'just retain all £24m') or forgetting that `Retained Profit = Profit for the Year − Dividends`, so £18m dividends leaves exactly £6m (requiring £14m debt) while £20m retained leaves £4m for dividends.",
        hints: [
          "Use the exact appropriation math: `£24m = Dividends + Retained Profit` (`£18m + £6m` vs `£4m + £20m`).",
          "Chain 1: Pros & cons of paying £18m Dividends (happy pension funds vs £14m loan + Finance Costs).",
          "Chain 2: Pros & cons of retaining £20m (zero-interest internal finance + higher Equity vs £4m dividend angering institutional shareholders).",
        ],
      },
      {
        id: "accounts-ratios-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "**Case Study — Stratford Retail Group Plc (4,500 employees):** Stratford Retail operates 110 department stores plus an online fashion site. Its **ROCE** declined from **14.5% (2023)** to **9.0% (2025)** while UK savings rates stood at **5.0%**. The board is weighing two options:\n- **Option A:** Close 20 loss-making stores, sell their freehold properties to repay £40m of long-term debt, and shift marketing online.\n- **Option B:** Borrow £50m via a 10-year debenture to acquire a high-margin luxury fragrance brand.\n\n**Justify** whether **Option A** is a better strategy than **Option B** for restoring Stratford Retail Group Plc's **ROCE**. *(6 marks — shortened practice; in the 4BS1 exam a Justify question carries 9 marks)*",
        marks: 6,
        modelAnswer:
          "Option A is the stronger, lower-risk strategy for restoring ROCE over the next two years. It attacks the ROCE fraction from both sides simultaneously: shedding 20 loss-making department stores strips out fixed rent and utility overheads to boost the Operating Profit numerator, while using freehold sale proceeds to repay £40m of long-term debt directly shrinks the Capital Employed denominator. Conversely, Option B inflates Capital Employed by £50m on day one via a 10-year debenture, which risks depressing ROCE further during integration while piling on fixed interest charges. Admittedly, Option A incurs one-off redundancy payouts and reduces high-street brand visibility, whereas Option B could eventually deliver price-inelastic luxury fragrance margins if acquisition synergies succeed. Ultimately, because Stratford's 9.0% ROCE is sliding dangerously close to the 5.0% risk-free bank hurdle, disciplined asset disposal under Option A protects capital efficiency more reliably than debt-fuelled expansion.",
        markScheme: [
          {
            point: "AJIM Answer upfront: Recommends Option A (or Option B with clear balanced reasoning) directly addressing ROCE restoration.",
            keywords: ["stronger", "lower-risk", "reliably", "more reliably"],
          },
          {
            point: "AO3 Option A numerator & denominator link: Cutting 20 loss-making store overheads lifts Operating Profit while repaying £40m debt cuts Capital Employed.",
            keywords: ["numerator", "denominator", "shrinks", "overheads", "40m"],
          },
          {
            point: "AO3 Option B ROCE risk: Borrowing £50m debenture immediately enlarges Capital Employed (short-term ROCE dip) and adds fixed interest obligations.",
            keywords: ["inflates", "day one", "integration", "interest", "50m"],
          },
          {
            point: "AO4 counter-evaluation of Option A: Risks one-off redundancy costs, store-closure disruption or weaker high-street brand presence.",
            keywords: ["redundancy", "visibility", "admittedly", "presence"],
          },
          {
            point: "AO4 counter-evaluation of Option B: Luxury fragrance brand could add price-inelastic high margins and stronger long-term Operating Profit if integrated well.",
            keywords: ["inelastic", "price-inelastic", "synergies", "eventually"],
          },
          {
            point: "AJIM 'Most important' judgement: Links declining 9.0% ROCE approaching the 5.0% risk-free hurdle to why disciplined capital reduction outweighs risky debt.",
            keywords: ["ultimately", "hurdle", "risk-free", "disposal", "efficiency"],
          },
        ],
        commonError:
          "Discussing Option A and Option B purely in marketing terms without showing how each affects the exact **ROCE numerator (Operating Profit)** and **denominator (Capital Employed)**!",
        hints: [
          "Apply **AJIM**: state your choice upfront, then prove how Option A improves BOTH numerator AND denominator of `ROCE = OP ÷ CE × 100`.",
          "Contrast how Option B swells Capital Employed by `£50m` on day 1 before fragrance profits stabilise.",
          "Add balanced counter-risks for BOTH options and benchmark against the `5.0%` savings hurdle in your final judgement.",
        ],
      },
      {
        id: "accounts-ratios-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "**Case Study — Acquisition Choice for Vanguard Capital Plc:** Private equity group Vanguard Capital Plc is evaluating two rival UK home-appliance Plcs for acquisition (risk-free bank savings rate = **5%**):\n- **NorthStar Appliances Plc:** Revenue £120m, Gross Profit £48m, Operating Profit £18m, Capital Employed £90m; Current Assets £36m (Inventory £24m), Current Liabilities £24m.\n- **Crown Domestic Plc:** Revenue £100m, Gross Profit £38m, Operating Profit £14m, Capital Employed £100m; Current Assets £30m (Inventory £9m), Current Liabilities £18m.\n\nCalculate **ROCE** and the **Acid-Test Ratio** for both Plcs, and **evaluate** whether Vanguard Capital Plc should acquire **NorthStar Appliances Plc** rather than **Crown Domestic Plc** based solely on these accounts. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "NorthStar achieves a superior 20% ROCE (£18m divided by £90m) versus Crown's 14% (£14m divided by £100m), yet NorthStar's Acid-Test Ratio is a perilous 0.50 : 1 ((£36m minus £24m) divided by £24m) compared with Crown's healthy 1.17 : 1 ((£30m minus £9m) divided by £18m). While NorthStar generates stronger operating returns per pound of capital (plus a 15% OPM vs Crown's 14%), having £24m tied up in bulky white-goods stock leaves just 50p of liquid assets per £1 owed short term, threatening immediate cash-flow distress if consumer demand cools. Crucially, Vanguard cannot decide from one year's extracts alone because published figures are historical, vulnerable to year-end window dressing, distorted by differing depreciation policies, and silent on qualitative strengths like warranty reliability, staff morale and product R&D. Ultimately, Crown is the safer immediate purchase combining solid 14% ROCE (nearly triple the 5% bank rate) with strong liquidity; Vanguard should only acquire NorthStar after auditing stock age and cash-flow forecasts to confirm its liquidity gap is fixable.",
        markScheme: [
          {
            point: "Correctly calculates ROCE for both Plcs: NorthStar = 20% (`£18m ÷ £90m`) and Crown = 14% (`£14m ÷ £100m`).",
            keywords: ["20%", "14%"],
          },
          {
            point: "Correctly calculates Acid-Test Ratio for both Plcs: NorthStar = 0.50 : 1 (`£12m ÷ £24m`) and Crown = 1.17 : 1 (`£21m ÷ £18m`).",
            keywords: ["0.50", "0.5", "1.17"],
          },
          {
            point: "AO3 case for NorthStar: Higher capital efficiency (`20%` ROCE and `15%` OPM) delivers superior earnings per £1 invested.",
            keywords: ["15%", "superior", "returns", "efficiency"],
          },
          {
            point: "AO3 liquidity risk against NorthStar: £24m locked in bulky white-goods stock leaves 50p per £1 short-term debt, risking cash distress.",
            keywords: ["50p", "white-goods", "distress", "perilous", "bulky"],
          },
          {
            point: "AO4 limitations of published accounts: Single-year historical snapshot, possible window dressing, depreciation policy differences, and qualitative blind spots (morale/R&D/warranties).",
            keywords: ["historical", "window dressing", "depreciation", "qualitative", "warranty"],
          },
          {
            point: "AJIM 'Most important' conditional judgement: Crown is safer immediately (`14%` ROCE + `1.17 : 1` liquidity); acquire NorthStar only after auditing stock age and cash flow.",
            keywords: ["ultimately", "safer", "auditing", "triple", "fixable"],
          },
        ],
        commonError:
          "Picking NorthStar automatically because its Revenue (£120m) and ROCE (20%) are higher while ignoring its dangerous `0.50 : 1` Acid-Test Ratio and failing to critique limitations of single-year published accounts!",
        hints: [
          "Calculate all four numbers first: NorthStar ROCE (`20%`) & Acid-Test (`0.50 : 1`) vs Crown ROCE (`14%`) & Acid-Test (`1.17 : 1`).",
          "Weigh NorthStar's higher capital efficiency (`20%` ROCE) directly against its stock-heavy illiquidity (`0.50 : 1` in bulky appliances).",
          "Unlock top-band AO4 by critiquing **limitations of accounts** (historical, window dressing, depreciation policies, qualitative R&D/brand loyalty) before delivering your conditional **AJIM** judgement!",
        ],
      },
    ],
  },
];
