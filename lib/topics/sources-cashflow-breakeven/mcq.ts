import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "sources-cashflow-breakeven-m1",
    title: "Paper 1 — Sources of Finance & Cash-Flow Forecasting",
    questions: [
      {
        id: "sources-cashflow-breakeven-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internal-external-finance",
        question:
          "Which of the following is an **internal** source of finance for an established manufacturing business?",
        options: [
          "Retained profit",
          "A 5-year bank loan",
          "Trade credit from raw material suppliers",
          "Crowdfunding from online customers",
        ],
        answerIndex: 0,
        hints: [
          "Internal finance is raised *inside* the firm without borrowing from banks, suppliers or external backers.",
        ],
        explanation:
          "**Retained profit** (along with owner's savings and selling surplus assets) is generated internally with zero interest charges, whereas bank loans, trade credit and crowdfunding are external sources.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internal-external-finance",
        question:
          "Which type of business is **legally permitted** to raise long-term finance by floating new shares on a **public Stock Exchange**?",
        options: [
          "A sole trader",
          "A Deed-of-Partnership law firm",
          "A private limited company (Ltd)",
          "A public limited company (Plc)",
        ],
        answerIndex: 3,
        hints: [
          "Sole traders and partnerships have no shares at all, and an Ltd can only sell shares privately.",
        ],
        explanation:
          "Only a **public limited company (Plc)** can offer shares to the general public on a Stock Exchange (IPO). An **Ltd** sells shares privately to invited investors, while unincorporated sole traders and partnerships cannot issue shares.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A sole-trader plumber (Paper 1) faces a temporary 3-week cash gap while waiting for a commercial client to pay a £3,500 invoice, and needs £900 today to buy copper pipes. Which source of finance is **most appropriate**?",
        options: [
          "A 20-year commercial mortgage",
          "An agreed bank overdraft or 30-day supplier trade credit",
          "Issuing ordinary shares on the Stock Exchange",
          "Venture capital in exchange for 35% of company shares",
        ],
        answerIndex: 1,
        hints: [
          "Match the **short-term revenue expenditure** (£900 pipes for 3 weeks) to a short-term source (< 1 year).",
          "Remember a sole trader cannot issue shares!",
        ],
        explanation:
          "**Supplier trade credit** (buy pipes now, pay in 30 days once the client pays) or a flexible **bank overdraft** matches a 3-week working-capital gap cleanly; mortgages are 20-year property loans, and sole traders have no shares.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "What is the **key difference** between **leasing** delivery vans and acquiring them via **Hire Purchase (HP)**?",
        options: [
          "With leasing the business never owns the vans (and maintenance is usually included), whereas with Hire Purchase the business owns the vans after the final instalment",
          "With leasing the business pays 100% cash upfront on Day 1, whereas Hire Purchase is completely interest-free",
          "Leasing is an internal source of finance, whereas Hire Purchase is only available to PLCs",
          "With Hire Purchase the lessor repairs breakdowns forever and swaps the van every 6 months",
        ],
        answerIndex: 0,
        hints: [
          "Think 'Lease = Loaned rental' vs 'Hire Purchase = Home Permanently at the end'.",
          "Who handles repairs and retains legal ownership under a lease?",
        ],
        explanation:
          "Under a **lease**, legal ownership stays with the leasing company (which typically covers servicing and upgrades); under **Hire Purchase**, ownership transfers to the business once the final payment is made.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A high-growth biotech startup Ltd needs £800,000 for clinical trials. Banks refuse a loan due to lack of collateral, so the founders approach a **venture capitalist**. What is the **main drawback** for the founders?",
        options: [
          "The founders must surrender a significant equity stake and share strategic control of the company",
          "Venture capitalists demand monthly repayments starting next Tuesday regardless of revenue",
          "Venture capitalists are forbidden from giving any business mentoring or contacts",
          "Venture capital can only be used to pay weekly electricity bills",
        ],
        answerIndex: 0,
        hints: [
          "Venture capitalists invest *equity* (shares) in high-risk startups rather than simple interest-only loans.",
          "What happens to the founders' 100% ownership and board voting power?",
        ],
        explanation:
          "**Venture capitalists** take a substantial shareholding (e.g. 25–40%) and board influence in return for bearing high startup risk — causing **dilution of ownership and control** for the original founders.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Why can a furniture manufacturer record **£25,000 profit** in October yet still suffer a **negative closing cash balance** at the end of October?",
        options: [
          "Cash and profit are identical, so the accountant must have added up wrongly",
          "The firm sold £60,000 of sofas to hotels on 60-day trade credit while paying cash immediately for timber and October wages",
          "Paying lower corporation tax always turns positive cash into a negative balance",
          "Depreciation is a huge monthly cash payment to the bank",
        ],
        answerIndex: 1,
        hints: [
          "When is **revenue/profit** recorded vs when does **cash** actually enter the bank account on 60-day credit sales?",
          "Note also that depreciation is a *non-cash* accounting expense!",
        ],
        explanation:
          "**Credit sales** count immediately towards October **revenue and profit**, but £0 cash arrives until December — meanwhile October wages and timber must be paid in **cash** immediately, draining liquidity.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cash-flow-forecasting",
        question:
          "In a 6-month cash-flow forecast, March ends with a **Closing Balance of (£1,450)**. What MUST **April's Opening Balance** be?",
        options: [
          "£0",
          "£1,450",
          "(£1,450)",
          "£2,900",
        ],
        answerIndex: 2,
        hints: [
          "Next month's Opening Balance at 00:01 AM on 1 April is identical to the bank balance at 23:59 PM on 31 March!",
        ],
        explanation:
          "By the cash-flow chain rule, **April's Opening Balance equals March's Closing Balance** — including its negative sign: **(£1,450)** (i.e. −£1,450).",
      },
      {
        id: "sources-cashflow-breakeven-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Study the cash-flow extract for *Coastline Surf Shop*:\n\n| (£) | September | October |\n|---|---|---|\n| Opening Balance | 1,200 | **(900)** |\n| Total Cash Inflows | 6,400 | 9,500 |\n| Total Cash Outflows | 8,500 | 7,200 |\n| Net Cash Flow | (2,100) | **X** |\n| Closing Balance | (900) | **Y** |\n\nWhat are the correct values for **X (October Net Cash Flow)** and **Y (October Closing Balance)**?",
        options: [
          "X = £2,300 and Y = £3,200",
          "X = (£2,300) and Y = (£3,200)",
          "X = £16,700 and Y = £15,800",
          "X = £2,300 and Y = £1,400",
        ],
        answerIndex: 3,
        hints: [
          "Step 1: X = October Inflows (9,500) − October Outflows (7,200).",
          "Step 2: Y = October Opening Balance (−900, watch the brackets!) + X.",
        ],
        explanation:
          "October Net Cash Flow **X** = {{9500 - 7200 = 2300}} (**£2,300**). October Closing Balance **Y** = {{-900 + 2300 = 1400}} (**£1,400**). Picking £3,200 treats `(900)` as `+900` instead of `−900`!",
      },
      {
        id: "sources-cashflow-breakeven-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Study the November cash-flow column for *Bistro 24*:\n\n| November (£) | Value |\n|---|---|\n| Opening Balance | 2,800 |\n| Total Cash Inflows | 14,200 |\n| Total Cash Outflows | **?** |\n| Net Cash Flow | **?** |\n| Closing Balance | **(600)** |\n\nWhat were *Bistro 24*'s **Total Cash Outflows** in November?",
        options: ["£10,800", "£16,400", "£17,600", "£14,800"],
        answerIndex: 2,
        hints: [
          "Find November's Net Cash Flow first: Closing (−600) − Opening (+2,800) = −£3,400.",
          "Since Inflows (14,200) − Outflows = −3,400, Outflows must be £3,400 *larger* than £14,200!",
        ],
        explanation:
          "To drop from `+£2,800` down to `−£600`, Net Cash Flow was {{-600 - 2800 = -3400}} (−£3,400). Therefore Total Cash Outflows = {{14200 + 3400 = 17600}} (**£17,600**). Picking £16,400 treats `(600)` as `+600`!",
      },
      {
        id: "sources-cashflow-breakeven-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A wholesaler sells £50,000 of unpaid 90-day customer invoices to a specialist finance house in exchange for **£44,000 cash today**. What is this short-term source of finance called, and how much margin did it cost?",
        options: [
          "Trade credit — £6,000 cost",
          "Hire purchase — £44,000 cost",
          "Crowdfunding — £6,000 cost",
          "Debt factoring — £6,000 cost",
        ],
        answerIndex: 3,
        hints: [
          "Selling unpaid trade receivables (invoices) at a discount for instant liquidity.",
          "Subtract £44,000 received from the £50,000 face value of the invoices.",
        ],
        explanation:
          "**Debt factoring** converts unpaid invoices into immediate cash (£44,000), while the factor retains {{50000 - 44000 = 6000}} (**£6,000**, or 12%) as its fee/profit.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Which action would **directly improve** a retailer's **July Closing Cash Balance** without reducing product quality?",
        options: [
          "Extending customer credit periods from 30 days to 90 days",
          "Paying all suppliers cash on delivery instead of taking 60-day trade credit",
          "Buying a new £25,000 delivery van outright with cash in July instead of leasing it at £450/month",
          "Negotiating 60-day trade credit with stock suppliers instead of paying upfront in July",
        ],
        answerIndex: 3,
        hints: [
          "To improve July's Closing Balance, you must either speed cash *inflows* into July or delay cash *outflows* past July!",
          "What happens to July's cash outflow if July's stock bill isn't paid until September?",
        ],
        explanation:
          "Negotiating **60-day supplier trade credit** pushes July's stock payment out to September, cutting July Cash Outflows and boosting July's Closing Balance. Giving customers longer credit or buying vans outright in cash worsens July liquidity.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "Why is **retained profit** NOT completely 'free' even though no bank interest is charged?",
        options: [
          "Incorporated companies must pay a 50% extra corporation-tax surcharge on retained profits kept in reserves",
          "Retained profit legally counts as short-term trade debt repayable on demand to suppliers within 14 days",
          "Reinvesting retained profit automatically dilutes the founder's shareholding to external venture capitalists",
          "It carries an opportunity cost — reinvested funds cannot pay shareholder dividends or earn bank deposit interest",
        ],
        answerIndex: 3,
        hints: [
          "Think of the economic concept of **opportunity cost** and how PLC/Ltd shareholders react when dividends are cut.",
          "Eliminate statements about debt repayment or ownership dilution.",
        ],
        explanation:
          "Retained profit has zero interest or dilution, **but** carries an **opportunity cost**: shareholders forgo immediate **dividends** (which may displease income-focused investors) and the cash forfeits bank deposit interest.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "internal-external-finance",
        question:
          "A delivery startup compares two ways to finance a £20,000 electric van over 3 years (36 months):\n- **Hire Purchase**: **10% deposit** + **36 monthly payments of £580** (van is worth **£6,500** resale at Year 3)\n- **Leasing**: £0 deposit + **36 monthly lease payments of £510** (van returned to lessor at Year 3)\n\nIgnoring maintenance, compare the **3-year total cash outflow** vs the **net 3-year cost after deducting Year 3 asset value**.",
        options: [
          "Leasing has £4,520 lower cash outflow over 3 years, whereas Hire Purchase is £1,980 cheaper once the £6,500 Year 3 van value is counted",
          "Hire Purchase has lower cash outflows in Year 1 and lower total cash payments than leasing",
          "Leasing costs £22,880 in cash outflows while Hire Purchase costs £18,360",
          "Both options have identical £20,000 cash outflows",
        ],
        answerIndex: 0,
        hints: [
          "Step 1: HP total cash outflow = £2,000 deposit + (36 × £580) = £22,880; Leasing total cash outflow = 36 × £510 = £18,360 (difference = £4,520).",
          "Step 2: Subtract the £6,500 owned van value from HP's £22,880 (£16,380 net) and compare against Leasing's £18,360!",
        ],
        explanation:
          "HP cash outflow = {{2000 + 20880 = 22880}} (£22,880) vs Lease cash outflow = {{36 * 510 = 18360}} (£18,360) — so Leasing saves **£4,520 in cash flow**. However, owning the £6,500 van leaves HP's net economic cost at {{22880 - 6500 = 16380}} (£16,380), **£1,980 cheaper** than leasing!",
      },
      {
        id: "sources-cashflow-breakeven-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "What is a fundamental **limitation** of relying on a 6-month cash-flow forecast for a beach-resort ice-cream parlour?",
        options: [
          "Cash-flow forecasts include non-cash depreciation charges while ignoring actual monthly bank balances",
          "Figures are estimates — an unseasonably wet August or sudden energy-bill spike can invalidate the forecast",
          "High-street commercial banks refuse to examine cash-flow forecasts when assessing small-business loans",
          "Cash-flow forecast tables cannot legally display negative closing balances or temporary bank overdrafts",
        ],
        answerIndex: 1,
        hints: [
          "Why does a *forecast* written in January often differ from *actual* August bank statements?",
          "Think external shocks: weather, competitors, supplier inflation.",
        ],
        explanation:
          "Cash-flow forecasts rely on **assumptions and predictions**; external shocks (poor summer weather, rising dairy/energy costs, new competitors) mean actual cash balances can diverge sharply from forecasts.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "Why does an eco-gadget startup launching a solar backpack benefit from using **reward-based crowdfunding** rather than a traditional bank loan?",
        options: [
          "Crowdfunding validates real customer demand, builds viral pre-launch publicity, and avoids fixed monthly interest repayments",
          "Crowdfunding is kept completely secret from competitors and the public",
          "Government law guarantees every crowdfunding campaign reaches 100% of its target",
          "Banks charge 0% interest whereas crowdfunding charges 25% APR",
        ],
        answerIndex: 0,
        hints: [
          "Think how Kickstarter/Indiegogo pre-orders double as **market research** and **promotion** alongside raising cash!",
          "Notice startups with unproven gadgets often get rejected by risk-averse banks.",
        ],
        explanation:
          "**Crowdfunding** raises capital without bank collateral or fixed interest debt while simultaneously proving market demand and generating loyal word-of-mouth buzz (though public campaigns can be copied by rivals or fail to hit funding targets).",
      },
      {
        id: "sources-cashflow-breakeven-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internal-external-finance",
        question:
          "*Oakridge Joinery Ltd* spends **£14,000** on a CNC wood router expected to last **6 years** and **£1,800** on oak timber for next week's doors. How should these two purchases be classified?",
        options: [
          "Both purchases are revenue expenditure because wood routers and timber are both used inside the workshop",
          "The CNC router is capital expenditure (non-current asset > 1 year), whereas the oak timber is revenue expenditure",
          "The oak timber is capital expenditure (non-current asset), whereas the CNC router is short-term revenue expenditure",
          "Both purchases are capital expenditure because they are bought from external commercial workshop suppliers",
        ],
        answerIndex: 1,
        hints: [
          "Check the 1-year rule: spending on non-current (fixed) assets lasting **more than 1 year** is capital expenditure, whereas day-to-day raw materials consumed within 12 months are revenue expenditure.",
        ],
        explanation:
          "A 6-year CNC router is a non-current (fixed) asset (**capital expenditure**), whereas oak timber consumed quickly in making doors is day-to-day **revenue expenditure**. Students often wrongly classify any workshop purchase as revenue expenditure or mix up the two definitions.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A commercial printer owns its warehouse outright and arranges a **sale-and-leaseback** deal to raise **£400,000** for automated presses. What is the main **long-term drawback** of sale-and-leaseback?",
        options: [
          "The printer must repay the £400,000 lump sum back to the buyer within 90 days at variable overdraft rates",
          "Selling the warehouse immediately dilutes founder voting control by floating new ordinary shares publicly",
          "The printer permanently loses property ownership and commits to ongoing rent cash outflows in future years",
          "Sale-and-leaseback is legally restricted to unincorporated sole traders and banned for limited companies",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens to legal ownership of the warehouse once it is sold to a property investor.",
          "How does leasing the building back affect the printer's monthly fixed cash outflows going forward?",
        ],
        explanation:
          "**Sale-and-leaseback** unlocks £400,000 debt-free today, **but** the firm surrenders its valuable freehold asset and creates **permanent future rent outflows** that raise fixed costs. Unlike a loan or overdraft, the £400,000 is not repaid as debt and no shares are issued.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Study the 2-month cash-flow extract for *Meadow Florist*:\n\n| (£) | May | June |\n|---|---|---|\n| Opening Balance | **(650)** | **A** |\n| Total Cash Inflows | 5,400 | 6,100 |\n| Total Cash Outflows | 4,900 | 6,850 |\n| Net Cash Flow | 500 | (750) |\n| Closing Balance | **A** | **B** |\n\nWhat are the correct values for **A (May Closing / June Opening)** and **B (June Closing Balance)**?",
        options: [
          "A = £1,150 and B = £400",
          "A = (£150) and B = £600",
          "A = (£150) and B = (£900)",
          "A = (£1,150) and B = (£1,900)",
        ],
        answerIndex: 2,
        hints: [
          "Watch the brackets! `(650)` means **−£650**, so May Closing **A** = −650 + 500.",
          "Carry **A** into June Opening and add June's negative Net Cash Flow `−£750` to find **B**.",
        ],
        explanation:
          "May Closing **A** = {{-650 + 500 = -150}} (**`(£150)`**). June Closing **B** = {{-150 - 750 = -900}} (**`(£900)`**). Picking `A = £1,150` falls into the classic bracket trap of treating `(650)` as `+650`, while `B = £600` treats `(750)` as `+750`!",
      },
      {
        id: "sources-cashflow-breakeven-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cash-flow-forecasting",
        question:
          "A fast-growing kitchenware supplier doubles its sales orders in Q2 by offering retail chains **90-day trade credit**, while paying its own packaging and wage bills in cash each week. Despite surging paper profits, its bank account hits its overdraft ceiling and suppliers halt deliveries. Which finance term describes this crisis?",
        options: [
          "Economies of scale — unit production costs rose too quickly as warehouse volume increased",
          "Overtrading — expanding credit sales too rapidly without enough working capital causes insolvency",
          "Capital expenditure — acquiring a multi-year factory machine via a 20-year commercial mortgage",
          "Negative contribution — selling kitchenware below raw-material variable cost per unit",
        ],
        answerIndex: 1,
        hints: [
          "Sales and paper profits are booming, yet liquid cash ran dry because inflows arrive 90 days later while cash outflows happen weekly.",
          "Recall the exact term for growing too fast without enough working capital to bridge the cash gap.",
        ],
        explanation:
          "**Overtrading** occurs when a profitable firm expands sales faster than its working capital can finance immediate wages and materials while waiting 90 days for customer payments — causing **cash-flow insolvency**. Students often assume booming profits prevent insolvency or confuse this with negative contribution.",
      },
      {
        id: "sources-cashflow-breakeven-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cash-flow-forecasting",
        question:
          "In December, *NorthStar Logistics Ltd* starts with an **Opening Balance of (£3,200)**, pays **Total Cash Outflows of £19,500**, and finishes December with a **Closing Balance of £1,100**. What were *NorthStar Logistics Ltd*'s **Total Cash Inflows** in December?",
        options: ["£17,400", "£15,200", "£23,800", "£20,600"],
        answerIndex: 2,
        hints: [
          "First find December's Net Cash Flow: moving from `−£3,200` up to `+£1,100` requires Net Cash Flow = `1,100 − (−3,200) = +£4,300`.",
          "Since `Inflows − Outflows = +£4,300`, add `+£4,300` to Outflows (£19,500)!",
        ],
        explanation:
          "December Net Cash Flow = {{1100 - (-3200) = 4300}} (+£4,300). Therefore Total Cash Inflows = {{19500 + 4300 = 23800}} (**£23,800**). Picking `£17,400` treats `(£3,200)` as positive `+£3,200`, while `£15,200` subtracts £4,300 from outflows instead of adding it!",
      },
    ],
  },
  {
    id: "sources-cashflow-breakeven-m2",
    title: "Paper 2 — Costs, Revenue, Profit & Break-Even Calculations",
    questions: [
      {
        id: "sources-cashflow-breakeven-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "costs-revenue-profit",
        question:
          "Which of the following is a **fixed cost** for a high-street bakery?",
        options: [
          "Flour, yeast and butter used in loaves",
          "Paper bread bags handed out with each loaf sold",
          "Monthly shop rent on a 3-year lease",
          "Piece-rate bonuses paid per tray of croissants baked",
        ],
        answerIndex: 2,
        hints: [
          "Which cost must still be paid in full even if the bakery closes for a week and bakes zero loaves?",
        ],
        explanation:
          "**Monthly shop rent** does not change with daily loaf output (**fixed cost**), whereas flour, bread bags and piece-rate wages vary directly with production volume (**variable costs**).",
      },
      {
        id: "sources-cashflow-breakeven-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "costs-revenue-profit",
        question:
          "A T-shirt printer has monthly **Fixed Costs of £2,500** and **Variable Cost of £4.00 per T-shirt**. In April it prints **600 T-shirts**. What are its **Total Costs** in April?",
        options: ["£2,400", "£2,504", "£4,900", "£15,000"],
        answerIndex: 2,
        hints: [
          "Total Costs = Fixed Costs + (Variable Cost per unit × Output).",
        ],
        explanation:
          "Total Variable Costs = {{600 * 4 = 2400}} (£2,400). Total Costs = {{2500 + 2400 = 4900}} (**£4,900**). Picking £2,400 forgets Fixed Costs!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "Study the annual cost and sales table for *Pure Glow Skincare Ltd*:\n\n| Item | Value |\n|---|---|\n| Monthly factory rent & salaries (Fixed Costs) | **£5,000 per month** |\n| Variable cost per jar | **£3.50** |\n| Selling price per jar | **£11.50** |\n| Annual jars produced and sold | **10,000 jars** |\n\nWhat is *Pure Glow*'s **annual profit**?",
        options: ["£75,000", "£20,000", "£80,000", "£115,000"],
        answerIndex: 1,
        hints: [
          "WATCH THE TIME TRAP: Fixed Costs are £5,000 **per month** — multiply by **12** for annual Fixed Costs (£60,000)!",
          "Compute Annual TR (10,000 × £11.50 = £115,000) minus Annual TC (£60,000 + £35,000).",
        ],
        explanation:
          "Annual Fixed Costs = {{5000 * 12 = 60000}} (£60,000). Annual VC = {{10000 * 3.50 = 35000}} (£35,000). Annual TC = £95,000. Annual TR = {{10000 * 11.50 = 115000}} (£115,000). Annual Profit = {{115000 - 95000 = 20000}} (**£20,000**). Picking £75,000 forgot to multiply monthly rent by 12!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-calculation",
        question:
          "A handmade soap bar sells for **£7.50** and has a **variable cost per bar of £2.10** (essential oils, Shea butter and wrapper). What is the **contribution per bar**?",
        options: ["£9.60", "£7.50", "£2.10", "£5.40"],
        answerIndex: 3,
        hints: [
          "Contribution per unit = Selling Price − Variable Cost per unit.",
        ],
        explanation:
          "Contribution per bar = {{7.50 - 2.10 = 5.40}} (**£5.40**).",
      },
      {
        id: "sources-cashflow-breakeven-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A pizza van has weekly **Fixed Costs of £1,050**, **Variable Cost of £3.00 per pizza**, and a **Selling Price of £10.00 per pizza**. What is its weekly **break-even output**?",
        options: ["150 pizzas", "105 pizzas", "350 pizzas", "81 pizzas"],
        answerIndex: 0,
        hints: [
          "NEVER divide Fixed Costs by Selling Price (£10)!",
          "First find Contribution per pizza (£10 − £3 = £7), then divide £1,050 by £7.",
        ],
        explanation:
          "Contribution per pizza = {{10 - 3 = 7}} (£7). Break-even output = {{1050 / 7 = 150}} (**150 pizzas**). Picking 105 pizzas commits the classic error of dividing Fixed Costs by Selling Price!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "Using the same pizza van (**Fixed Costs = £1,050/week**, **VC = £3/pizza**, **SP = £10/pizza**), what is the **break-even revenue (£)** per week?",
        options: ["£1,050", "£450", "£1,500", "£1,057"],
        answerIndex: 2,
        hints: [
          "Break-even output is 150 pizzas per week.",
          "Multiply break-even output (150 pizzas) by Selling Price (£10) — and check that it equals Total Costs at 150 pizzas!",
        ],
        explanation:
          "Break-even revenue = {{150 * 10 = 1500}} (**£1,500**). Check: Total Costs at 150 pizzas = `£1,050 + (150 × £3) = £1,500` — Revenue equals Total Costs!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A workshop builds wooden garden benches (**Fixed Costs = £9,000/month**, **Variable Cost = £40/bench**, **Selling Price = £115/bench**). How many benches must it make and sell in a month to achieve a **target profit of £4,500**?",
        options: ["120 benches", "180 benches", "60 benches", "117 benches"],
        answerIndex: 1,
        hints: [
          "Contribution per bench = £115 − £40 = £75.",
          "Use Target Profit Output = (Fixed Costs + Target Profit) ÷ Contribution per unit.",
        ],
        explanation:
          "Contribution = {{115 - 40 = 75}} (£75). Target output = {{(9000 + 4500) / 75 = 13500 / 75 = 180}} (**180 benches**). 120 benches is the zero-profit break-even output.",
      },
      {
        id: "sources-cashflow-breakeven-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "Factory Alpha produces **2,000 kettles** with Fixed Costs of **£16,000** and Variable Cost of **£7 per kettle**. If output rises to **4,000 kettles** (with the same Fixed Costs and £7 VC per kettle), how does the **average unit cost per kettle** change?",
        options: [
          "It stays constant at £15.00 per kettle",
          "It rises from £11.00 per kettle to £15.00 per kettle",
          "It halves from £15.00 per kettle to £7.50 per kettle",
          "It falls from £15.00 per kettle to £11.00 per kettle",
        ],
        answerIndex: 3,
        hints: [
          "At 2,000 kettles: TC = £16,000 + £14,000 = £30,000 → divide by 2,000.",
          "At 4,000 kettles: TC = £16,000 + £28,000 = £44,000 → divide by 4,000.",
        ],
        explanation:
          "At 2,000 units, AC = {{30000 / 2000 = 15.00}} (£15.00). At 4,000 units, AC = {{44000 / 4000 = 11.00}} (**£11.00**) — Fixed Cost per kettle halves from £8 to £4 while VC stays £7.",
      },
      {
        id: "sources-cashflow-breakeven-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A bespoke surfboard shaper has annual **Fixed Costs of £25,000**, **Variable Cost of £140 per surfboard**, and **Selling Price of £440 per surfboard**. Since partial surfboards cannot be sold, what is the **minimum whole number of surfboards** required so the shaper does **not** make a loss?",
        options: ["83 surfboards", "84 surfboards", "57 surfboards", "80 surfboards"],
        answerIndex: 1,
        hints: [
          "Calculate £25,000 ÷ (£440 − £140) = £25,000 ÷ £300 = 83.33 surfboards.",
          "Check 83 surfboards: 83 × £300 = £24,900 total contribution (still a £100 loss!) — so round UP!",
        ],
        explanation:
          "Exact break-even = {{25000 / 300 = 83.33}} boards. At 83 boards the shaper still loses £100 (`83 × £300 − £25,000 = −£100`), so **84 whole surfboards** must be sold to cover all costs.",
      },
      {
        id: "sources-cashflow-breakeven-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A sunglasses brand sells **1,500 pairs** at **£40 each**, with **Variable Cost of £12 per pair** and **Fixed Costs of £28,000**. What is its **Total Contribution** (NOT profit!)?",
        options: ["£14,000", "£60,000", "£42,000", "£28,000"],
        answerIndex: 2,
        hints: [
          "Read carefully: the question asks for **Total Contribution**, NOT Profit!",
          "Total Contribution = (SP − VC) × Quantity = (£40 − £12) × 1,500.",
        ],
        explanation:
          "Contribution per pair = {{40 - 12 = 28}} (£28). **Total Contribution** = {{28 * 1500 = 42000}} (**£42,000**). Subtracting £28,000 Fixed Costs gives £14,000 *Profit* — never confuse Total Contribution with Profit!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A pottery café breaks even at **500 mugs per month**. Its monthly **Fixed Costs are £4,500** and **Variable Cost per mug is £3.00**. What **Selling Price per mug** is the café charging?",
        options: ["£9.00", "£6.00", "£12.00", "£15.00"],
        answerIndex: 2,
        hints: [
          "First find Contribution per mug: Fixed Costs (£4,500) ÷ Break-Even Output (500 mugs) = £9.00.",
          "Since Contribution = SP − £3.00 = £9.00, add £3.00 to find Selling Price!",
        ],
        explanation:
          "Contribution per mug = {{4500 / 500 = 9.00}} (£9.00). Since `SP − £3.00 = £9.00`, Selling Price = {{9.00 + 3.00 = 12.00}} (**£12.00**). Stopping at £9.00 forgets to add back Variable Cost!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "If a manufacturing firm produces **zero units** during a two-week August factory shutdown, which equation holds true during that fortnight?",
        options: [
          "Total Costs = Fixed Costs and Loss = Fixed Costs",
          "Total Costs = £0 and Profit = £0",
          "Variable Costs = Fixed Costs and Total Revenue > £0",
          "Total Costs = Variable Costs = £0",
        ],
        answerIndex: 0,
        hints: [
          "At Q = 0, Revenue = £0 and Variable Costs = £0, while rent, insurance and salaried staff still have to be paid!",
          "Plug TR = 0 and TC = FC into Profit = TR − TC.",
        ],
        explanation:
          "At zero output, `VC = £0` and `TR = £0`, so **Total Costs equal Fixed Costs** (`TC = FC + 0 = FC`), leaving a **loss equal to Fixed Costs** (`0 − FC = −FC`).",
      },
      {
        id: "sources-cashflow-breakeven-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-calculation",
        question:
          "An e-scooter rental depot has monthly **Fixed Costs of £15,000**, **Variable Cost of £2.50 per ride**, and **Selling Price of £7.50 per ride**. If electricity inflation raises Variable Cost by **20%** while Selling Price and Fixed Costs stay unchanged, by how many rides per month does **break-even output increase**?",
        options: [
          "3,334 rides",
          "334 rides (or 333.3 rides exact)",
          "600 rides",
          "Break-even output falls by 333 rides",
        ],
        answerIndex: 1,
        hints: [
          "Original Contribution = £7.50 − £2.50 = £5.00 → Original BEP = 15,000 ÷ 5 = 3,000 rides.",
          "New VC = £2.50 × 1.20 = £3.00 → New Contribution = £7.50 − £3.00 = £4.50 → New BEP = 15,000 ÷ 4.50 = 3,333.3 rides (3,334 whole rides).",
        ],
        explanation:
          "Old BEP = {{15000 / 5 = 3000}} rides. A 20% rise lifts VC from £2.50 to **£3.00**, cutting Contribution to £4.50; new BEP = {{15000 / 4.50 = 3333.33}} (3,334 whole rides) — an **increase of 334 rides** (333.3 exact).",
      },
      {
        id: "sources-cashflow-breakeven-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "Which cost at a delivery company is best classified as a **semi-variable cost**?",
        options: [
          "Cardboard parcel tape and labels consumed directly per box packed",
          "Annual fixed warehouse buildings and fire-insurance policy premium",
          "Pure piece-rate wage of £0.50 paid strictly per parcel sorted",
          "Van telematics contract charging £25/month fixed rental plus £0.08/mile",
        ],
        answerIndex: 3,
        hints: [
          "Look for a cost combining a fixed monthly standing fee (> £0 at zero miles) AND a per-unit usage charge.",
          "Eliminate pure variable costs (tape, piece-rate) and pure fixed costs (annual fire insurance).",
        ],
        explanation:
          "A £25 standing charge plus £0.08/mile combines both fixed and variable components (**semi-variable cost**).",
      },
      {
        id: "sources-cashflow-breakeven-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-calculation",
        question:
          "A theatre show has Fixed Costs of **£24,000**, Variable Cost of **£2 per ticket**, and Ticket Price of **£22**. On Friday night **1,450 tickets** are sold. Using the **Contribution shortcut**, what is the show's profit?",
        options: ["£29,000", "£31,900", "£5,000", "£7,900"],
        answerIndex: 2,
        hints: [
          "Contribution per ticket = £22 − £2 = £20; Break-even = £24,000 ÷ £20 = 1,200 tickets.",
          "Margin of Safety = 1,450 − 1,200 = 250 tickets; multiply 250 × £20 Contribution!",
        ],
        explanation:
          "Contribution = £20/ticket; BEP = 1,200 tickets; Margin of Safety = {{1450 - 1200 = 250}} tickets. Profit = {{250 * 20 = 5000}} (**£5,000**). Check: `TR (£31,900) − TC (£24,000 + £2,900) = £5,000`!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "costs-revenue-profit",
        question:
          "Which of the following is classified as a **variable cost** for an independent high-street coffee shop?",
        options: [
          "Disposable takeaway cups, lids and coffee beans used for each drink sold",
          "Annual buildings insurance premium paid in one lump sum every January",
          "Fixed monthly shop rent agreed on a 5-year commercial property lease",
          "Fixed annual salary paid to the full-time café store manager",
        ],
        answerIndex: 0,
        hints: [
          "Which cost drops to £0 if the coffee shop sells zero drinks today and rises in direct proportion with every extra cup sold?",
        ],
        explanation:
          "**Takeaway cups, lids and coffee beans** rise in direct proportion to drink output (**variable costs**), whereas buildings insurance, shop rent and a manager's fixed salary must be paid even at zero output (**fixed costs**). A common trap is mistaking a fixed manager's salary for a variable wage.",
      },
      {
        id: "sources-cashflow-breakeven-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "A scooter repair garage completes **350 servicing packages** in June at **£64 each**. Monthly **Fixed Costs are £8,400** and **Variable Cost is £24 per service**. What is the garage's **Total Revenue** (NOT profit) in June?",
        options: ["£5,600", "£14,000", "£16,800", "£22,400"],
        answerIndex: 3,
        hints: [
          "Read the wording carefully: **Total Revenue** = Selling Price × Quantity Sold (before deducting ANY costs!).",
          "Multiply £64 by 350 servicing packages.",
        ],
        explanation:
          "**Total Revenue** = {{350 * 64 = 22400}} (**£22,400**). Students routinely confuse top-line Revenue with **Total Costs** (£16,800), **Total Contribution** (£14,000), or **Profit** (£5,600) — never deduct costs when asked for Total Revenue!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A watchmaker has monthly **Fixed Costs of £11,200** and sells each watch for **£95.00**. If it **breaks even at 200 watches per month**, what is its **Variable Cost per watch**?",
        options: ["£39.00", "£56.00", "£151.00", "£47.50"],
        answerIndex: 0,
        hints: [
          "First rearrange `BEP = Fixed Costs ÷ Contribution` to find Contribution per watch: `£11,200 ÷ 200 = £56.00`.",
          "Since `Contribution = Selling Price − Variable Cost`, subtract £56.00 from £95.00!",
        ],
        explanation:
          "Contribution per watch = {{11200 / 200 = 56}} (£56.00). Since `£95.00 − VC = £56.00`, Variable Cost = {{95 - 56 = 39}} (**£39.00**). Stopping at `£56.00` gives Contribution instead of Variable Cost, while `£151.00` mistakenly adds Contribution to Selling Price!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-calculation",
        question:
          "A boutique hotel has **weekly** Fixed Costs of **£4,200**, Variable Cost of **£35 per room-night** (laundry and breakfast), and charges **£105 per room-night**. Across a **4-week month**, how many room-nights must it sell to earn a **monthly profit of £5,600**?",
        options: [
          "140 room-nights",
          "240 room-nights",
          "214 room-nights",
          "320 room-nights",
        ],
        answerIndex: 3,
        hints: [
          "WATCH THE TIME-PERIOD TRAP: convert weekly Fixed Costs into a **4-week month** first (`£4,200 × 4 = £16,800`)!",
          "Find Contribution (`£105 − £35 = £70`) and apply `(Monthly FC + Target Profit) ÷ Contribution`.",
        ],
        explanation:
          "Monthly Fixed Costs = {{4200 * 4 = 16800}} (£16,800) and Contribution = {{105 - 35 = 70}} (£70). Target output = {{(16800 + 5600) / 70 = 22400 / 70 = 320}} (**320 room-nights**). Picking `140 room-nights` forgot to multiply weekly Fixed Costs by 4, while `240 room-nights` is zero-profit break-even!",
      },
      {
        id: "sources-cashflow-breakeven-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "costs-revenue-profit",
        question:
          "A print studio produces and sells **800 framed posters** per month with **Fixed Costs of £4,000**, **Variable Cost of £6.00 per poster**, and **Selling Price of £10.00 per poster**. What is its **monthly profit or loss**, and what does this tell management?",
        options: [
          "A £800 monthly loss — viable if sales rise past 1,000 posters because each poster earns +£4 contribution",
          "A £3,200 monthly profit — already comfortably above its monthly break-even output of 800 posters",
          "A £800 monthly loss — completely unviable at any sales volume because Selling Price is below Variable Cost",
          "A £800 monthly profit — Total Revenue exceeds Fixed Costs by £4,000 before deducting variable costs",
        ],
        answerIndex: 0,
        hints: [
          "Calculate Total Contribution = `800 × (£10 − £6) = £3,200`, then subtract £4,000 Fixed Costs.",
          "Check whether `Selling Price > Variable Cost` (+£4 contribution per poster) — how many posters are needed to cover £4,000 FC?",
        ],
        explanation:
          "Total Contribution = {{800 * 4 = 3200}} (£3,200), so Profit = {{3200 - 4000 = -800}} (**£800 monthly loss**). Because each poster earns **+£4 positive contribution**, the product is viable once volume passes {{4000 / 4 = 1000}} posters. Picking `£3,200 monthly profit` confuses Total Contribution with Profit!",
      },
    ],
  },
  {
    id: "sources-cashflow-breakeven-m3",
    title: "Paper 3 — Break-Even Charts, Margin of Safety & Synthesis",
    questions: [
      {
        id: "sources-cashflow-breakeven-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-charts-mos",
        question:
          "On a standard break-even chart, where does the **Total Cost (TC)** line begin at **zero output**?",
        options: [
          "At the chart origin where output and cost are both zero (0, £0)",
          "On the vertical axis at the level of Fixed Costs (0, £FC)",
          "Halfway across the horizontal axis at the Break-Even Point",
          "Below the horizontal axis in the negative cost quadrant",
        ],
        answerIndex: 1,
        hints: [
          "At 0 output, Variable Costs = £0, so Total Costs = Fixed Costs + £0 = Fixed Costs!",
        ],
        explanation:
          "Because Fixed Costs are incurred even at zero output, **TC starts at `(0, £FC)`** on the vertical axis, whereas **Total Revenue (TR)** starts at `(0, £0)`.",
      },
      {
        id: "sources-cashflow-breakeven-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-charts-mos",
        question:
          "A waffle kiosk breaks even at **320 waffles per week** and actually sells **490 waffles** this week. What is its **Margin of Safety**?",
        options: ["810 waffles", "320 waffles", "490 waffles", "170 waffles"],
        answerIndex: 3,
        hints: [
          "Margin of Safety = Actual Output − Break-Even Output.",
        ],
        explanation:
          "Margin of Safety = {{490 - 320 = 170}} (**170 waffles**): weekly sales can drop by up to 170 waffles before the kiosk starts making a loss.",
      },
      {
        id: "sources-cashflow-breakeven-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "A landlord increases a gym's **monthly fixed rent by £1,500** while membership fees and variable costs stay unchanged. How does the gym's **break-even chart** change?",
        options: [
          "Total Revenue pivots steeper downwards, lowering break-even output",
          "Fixed Cost and Total Cost lines shift parallel upwards by £1,500, raising break-even output and shrinking Margin of Safety",
          "Total Cost pivots steeper from the origin (0,0), leaving break-even unchanged",
          "Fixed Cost shifts downwards and Margin of Safety increases",
        ],
        answerIndex: 1,
        hints: [
          "Rent is a Fixed Cost — does a fixed cost change the *slope* (per-unit VC) or the *vertical intercept* of FC and TC?",
          "When TC shifts up while TR stays fixed, their intersection moves right (higher BEP).",
        ],
        explanation:
          "A £1,500 rent rise shifts **both FC and TC parallel upwards** by £1,500, pushing the TR/TC intersection to a **higher break-even membership count** and **narrowing Margin of Safety**.",
      },
      {
        id: "sources-cashflow-breakeven-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "Suppose a coffee roaster raises its **Selling Price** from £8 to £10 per bag while Fixed and Variable Costs remain constant. On a break-even chart, what happens to the **Total Revenue (TR)** line and the **Break-Even Point**?",
        options: [
          "TR pivots steeper upwards from (0,0), lowering Break-Even Output",
          "TR shifts parallel upwards so it no longer starts at (0,0)",
          "TR pivots flatter downwards, raising Break-Even Output",
          "TC shifts downwards while TR stays completely unchanged",
        ],
        answerIndex: 0,
        hints: [
          "At 0 bags sold, Revenue is STILL £0 — so TR always starts at (0,0)!",
          "Each bag brings in £10 instead of £8, making TR climb more steeply to cross TC earlier.",
        ],
        explanation:
          "A higher Selling Price makes **TR pivot steeper upwards from `(0,0)`**, intersecting TC further to the left — **lowering Break-Even Output**.",
      },
      {
        id: "sources-cashflow-breakeven-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "Study the break-even data for *Urban Backpack Co*:\n\n| Metric | Value |\n|---|---|\n| Monthly Fixed Costs | £14,000 |\n| Variable Cost per backpack | £16 |\n| Selling Price per backpack | £36 |\n| Forecast monthly sales | 950 backpacks |\n\nWhat are *Urban Backpack Co*'s **Margin of Safety (in backpacks)** and **forecast monthly profit (£)**?",
        options: [
          "Margin of Safety = 250 backpacks; Forecast Profit = £5,000",
          "Margin of Safety = 700 backpacks; Forecast Profit = £14,000",
          "Margin of Safety = 250 backpacks; Forecast Profit = £9,000",
          "Margin of Safety = 561 backpacks; Forecast Profit = £5,000",
        ],
        answerIndex: 0,
        hints: [
          "Step 1: Contribution = £36 − £16 = £20 → Break-even = £14,000 ÷ £20 = 700 backpacks.",
          "Step 2: Margin of Safety = 950 − 700 = 250 backpacks; Profit = 250 × £20.",
        ],
        explanation:
          "Contribution = £20; BEP = {{14000 / 20 = 700}} backpacks. Margin of Safety = {{950 - 700 = 250}} backpacks; Profit = {{250 * 20 = 5000}} (**£5,000**).",
      },
      {
        id: "sources-cashflow-breakeven-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "Which of the following is a valid **AO4 evaluation limitation** of break-even analysis in an Edexcel 4BS1 9-mark or 12-mark essay?",
        options: [
          "Break-even charts make it mathematically impossible to plot or inspect Fixed Costs visually on the graph",
          "It assumes every unit produced sells at one fixed price, ignoring unsold perishable wastage and bulk-buying discounts",
          "Commercial bank managers refuse to accept break-even calculations inside new small-business startup plans",
          "Break-even contribution analysis can only be applied to non-profit public-sector hospitals and charities",
        ],
        answerIndex: 1,
        hints: [
          "Think about realistic retail/food trading: is 100% of baked bread sold at full price before closing time, and are supplier unit costs strictly linear?",
          "Remember banks actually *love* seeing break-even in business plans — its flaw is overly simplified linear assumptions!",
        ],
        explanation:
          "Break-even's classic weaknesses are assuming **`Output = Sales`** (zero wastage/unsold stock), **constant single Selling Price** (ignoring markdowns/PED), and **strictly linear Variable Costs** (ignoring bulk-buying discounts).",
      },
      {
        id: "sources-cashflow-breakeven-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "On a break-even chart, what does the **vertical gap** between the **Total Revenue (TR)** line and the **Total Cost (TC)** line at an output level **to the right** of the Break-Even Point represent?",
        options: [
          "Total Variable Costs",
          "Margin of Safety in units",
          "Total Profit at that output level",
          "Total Fixed Costs",
        ],
        answerIndex: 2,
        hints: [
          "Right of BEP, TR sits *above* TC.",
          "Vertical axis measures £: what is `TR − TC` in £?",
        ],
        explanation:
          "To the right of BEP, `TR > TC`, so the **vertical £ distance `TR − TC`** equals **Total Profit** at that output (whereas **Margin of Safety** is measured **horizontally** along the units axis!).",
      },
      {
        id: "sources-cashflow-breakeven-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-charts-mos",
        question:
          "A boutique cinema raises ticket prices by **25%** from **£12 to £15** (Variable Cost = £2/ticket; Fixed Costs = £6,500/week). Break-even falls from **650 tickets** to **500 tickets**. However, because cinema demand is **price elastic**, actual weekly attendance drops by **40%** from **900 tickets** down to **540 tickets**. What happens to the cinema's **weekly profit**?",
        options: [
          "Weekly profit rises because Break-Even Output fell by 150 tickets",
          "Weekly profit doubles from £2,500 to £5,000",
          "The cinema makes a weekly loss of £1,100",
          "Weekly profit falls sharply from £2,500 down to £520",
        ],
        answerIndex: 3,
        hints: [
          "Old Profit: Margin of Safety (900 − 650 = 250) × Old Contribution (£10) = £2,500.",
          "New Profit: Margin of Safety (540 − 500 = 40) × New Contribution (£13) = £520!",
        ],
        explanation:
          "Old profit = {{(900 - 650) * 10 = 2500}} (£2,500). Despite break-even dropping to 500, elastic demand slashed actual attendance to 540 (MoS = 40 tickets), shrinking profit to {{40 * 13 = 520}} (**£520**) — a textbook Grade 9 AO4 evaluation point!",
      },
      {
        id: "sources-cashflow-breakeven-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A Paper 2 airline PLC already has **very high debt (high gearing)** and central-bank **interest rates have just risen to 5.5%**. It needs £120 million to acquire fuel-efficient jets. Which funding route avoids adding further interest burden and bankruptcy risk?",
        options: [
          "Taking out a variable-rate bank overdraft for £120 million",
          "Issuing new ordinary share capital on the Stock Exchange (rights issue / equity)",
          "Using 30-day trade credit from catering suppliers",
          "Using the CEO's personal savings account",
        ],
        answerIndex: 1,
        hints: [
          "High existing debt + high interest rates make extra borrowing risky and expensive.",
          "Because the airline is a **PLC**, what permanent interest-free external source can raise £120m?",
        ],
        explanation:
          "As a **PLC** already carrying heavy debt during high interest rates, **issuing new share capital** raises £120m permanently with **zero mandatory interest repayments** (at the trade-off of shareholder dilution and future dividend expectations).",
      },
      {
        id: "sources-cashflow-breakeven-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Study the 3-month cash-flow forecast for *Peak Climbing Gym*:\n\n| (£) | Jan | Feb | Mar |\n|---|---|---|---| \n| Opening Balance | 4,000 | 1,500 | (2,000) |\n| Total Cash Inflows | 8,000 | 7,500 | 12,000 |\n| Total Cash Outflows | 10,500 | 11,000 | 9,000 |\n| Net Cash Flow | (2,500) | (3,500) | 3,000 |\n| Closing Balance | 1,500 | (2,000) | **Z** |\n\nWhat is the value of **Z (March Closing Balance)**, and in which month(s) does the gym require an **overdraft** at month-end?",
        options: [
          "Z = £5,000; overdraft needed in January and February",
          "Z = £1,000; overdraft needed at the end of February only",
          "Z = (£5,000); overdraft needed in February and March",
          "Z = £1,000; overdraft needed in January, February and March",
        ],
        answerIndex: 1,
        hints: [
          "Calculate Z = March Opening (−2,000) + March Net Cash Flow (+3,000) = +£1,000.",
          "Check Closing Balances across Jan (+1,500), Feb (−2,000) and Mar (+1,000): only negative closing balances need an overdraft!",
        ],
        explanation:
          "**Z** = {{-2000 + 3000 = 1000}} (**+£1,000**). Note that January has a negative *Net Cash Flow* `(2,500)` yet still finishes with `+£1,500` in the bank! Only **February** ends with a negative **Closing Balance** `(2,000)`, requiring an overdraft.",
      },
      {
        id: "sources-cashflow-breakeven-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "Why does switching warehouse workers from **fixed annual salaries** to **piece-rate pay per parcel** lower a courier firm's **break-even output** during quiet months (assuming total cost at peak is similar)?",
        options: [
          "Piece-rate shifts fixed salary overheads into variable costs, reducing Fixed Costs in the break-even numerator",
          "Piece-rate wages automatically double monthly Fixed Costs by 100% during quiet trading periods",
          "Paying workers per parcel mathematically makes the courier's Selling Price per parcel infinite",
          "Fixed annual warehouse salaries are already recorded as zero on standard break-even charts",
        ],
        answerIndex: 0,
        hints: [
          "Look at `BEP = Fixed Costs ÷ (SP − VC)` when £10,000/month of fixed salaries shifts into per-unit VC!",
          "During a quiet recession slump, paying per parcel means zero idle fixed payroll.",
        ],
        explanation:
          "Converting fixed salaries into variable piece-rate **slashes Fixed Costs**, lowering the minimum volume needed to survive quiet troughs (linking Topic 2.4 Remuneration directly to Topic 3.3 Break-Even!).",
      },
      {
        id: "sources-cashflow-breakeven-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-charts-mos",
        question:
          "A craft soda maker currently sells **12,000 cans/month** at **£2.00/can**, with **Variable Cost = £0.80/can** and **Fixed Costs = £9,600/month**. A supermarket offers to stock the cans if the maker cuts wholesale Selling Price to **£1.60/can**, forecasting volume will jump to **18,000 cans/month** (Fixed Costs rise by **£1,600/month** for extra bottling lease). Compare **old vs new monthly profit**.",
        options: [
          "Monthly profit rises from £4,800 to £6,400",
          "Monthly profit stays unchanged at £4,800",
          "The soda maker makes a monthly loss of £1,600",
          "Monthly profit falls from £4,800 to £3,200",
        ],
        answerIndex: 3,
        hints: [
          "Old profit: 12,000 × (£2.00 − £0.80) − £9,600 = £14,400 − £9,600 = £4,800.",
          "New profit: 18,000 × (£1.60 − £0.80) − (£9,600 + £1,600) = £14,400 − £11,200 = £3,200!",
        ],
        explanation:
          "Old profit = **£4,800**. Under the supermarket deal, Contribution falls by a third from £1.20 to £0.80 (`18,000 × £0.80 = £14,400` total contribution), while Fixed Costs rise to £11,200 — **cutting monthly profit from £4,800 down to £3,200** despite 50% higher volume!",
      },
      {
        id: "sources-cashflow-breakeven-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A regional manufacturer wants to install solar panels on its factory roof and discovers a **local government green transition grant** covering £25,000. What is the main advantage AND main catch of a **government grant**?",
        options: [
          "Advantage: Never has to be repaid and carries zero interest; Catch: Strict eligibility criteria (e.g. carbon targets/job creation) and lengthy application paperwork",
          "Advantage: Instant cash in 5 minutes with no forms; Catch: Government takes 51% voting control of the firm",
          "Advantage: Doubles the firm's bank overdraft rate; Catch: Must be repaid with 18% interest within 6 months",
          "Advantage: Only sole traders qualify; Catch: All factory machines must be sold",
        ],
        answerIndex: 0,
        hints: [
          "Grants are non-repayable, interest-free awards — why doesn't every business get one effortlessly?",
          "Think strict green/regional job conditions and competitive red tape.",
        ],
        explanation:
          "**Government grants** require **neither repayment nor interest nor equity dilution**, but applicants face **strict qualifying conditions**, audits and time-consuming applications with no guarantee of approval.",
      },
      {
        id: "sources-cashflow-breakeven-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "If global cocoa shortages push a chocolate maker's **Variable Cost per bar** up from **£0.90 to £1.30** (while Fixed Costs and £2.50 Selling Price remain unchanged), how does the **Total Cost (TC)** line move on its break-even chart?",
        options: [
          "TC shifts parallel upwards to a higher vertical intercept without changing its slope",
          "TC stays anchored at (0, £FC) but pivots steeper upwards, raising Break-Even Output",
          "TC stays anchored at (0, £FC) but pivots flatter downwards, lowering Break-Even Output",
          "TC drops straight down to start at the origin (0, £0) with zero fixed overheads",
        ],
        answerIndex: 1,
        hints: [
          "Fixed Costs did NOT change — so at Output = 0, TC still starts at exact same `(0, £FC)`!",
          "Each bar adds £1.30 instead of £0.90, so TC's slope becomes steeper.",
        ],
        explanation:
          "Because Fixed Costs are unchanged, TC stays anchored at `(0, £FC)` and **pivots steeper upwards**, intersecting TR further right (**higher Break-Even Output, smaller Margin of Safety**).",
      },
      {
        id: "sources-cashflow-breakeven-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cash-flow-forecasting",
        question:
          "In an Edexcel 4BS1 **12-mark 'Evaluate'** question asking whether a rapidly expanding food wholesaler suffering negative monthly cash balances should use **debt factoring** or a **bank overdraft**, what distinguishes a **Grade 9 (Level 3)** conclusion?",
        options: [
          "Defining cash inflows and outflows in general terms without mentioning the wholesaler's invoices or thin margins",
          "Recommending issuing PLC shares on the Stock Exchange as a quick way to pay next Friday's electricity bill",
          "Weighing factoring's 10–15% invoice fee against an overdraft's variable interest and recall risk, judged by gross margin and debtors",
          "Claiming that because the food wholesaler's sales are expanding rapidly, its bank balance must actually be positive",
        ],
        answerIndex: 2,
        hints: [
          "Compare the exact financial mechanics of both short-term options in context!",
          "If the food wholesaler operates on razor-thin **8% gross margins**, giving 12% to a debt factor would turn every sale into a loss!",
        ],
        explanation:
          "Food wholesalers typically have **thin gross margins** — surrendering 10–15% to a debt factor could wipe out profit completely, making an agreed **bank overdraft** (plus tighter credit control) superior *unless* bad debts/slow payers cannot be chased internally (**AJIM** in action!).",
      },
      {
        id: "sources-cashflow-breakeven-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-charts-mos",
        question:
          "On a standard labelled break-even chart, what is plotted on the **horizontal axis (x-axis)** and the **vertical axis (y-axis)**?",
        options: [
          "Horizontal axis: Profit (£); Vertical axis: Selling Price per unit (£)",
          "Horizontal axis: Costs & Revenue (£); Vertical axis: Output in units",
          "Horizontal axis: Months of the year; Vertical axis: Closing Cash Balance (£)",
          "Horizontal axis: Output in units; Vertical axis: Costs & Revenue (£)",
        ],
        answerIndex: 3,
        hints: [
          "Remember how Total Revenue and Total Costs climb vertically in £ as production volume moves right along the base axis.",
        ],
        explanation:
          "A break-even chart plots **Output (Units)** along the **horizontal x-axis** and **Costs & Revenue (£)** along the **vertical y-axis**. A frequent slip is reversing the two axes or confusing a break-even chart with a monthly cash-flow time graph.",
      },
      {
        id: "sources-cashflow-breakeven-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "A bicycle workshop has a **Break-Even Output of 260 bikes per quarter**, **Contribution of £45 per bike**, and actually sells **220 bikes** during a wet winter quarter. What is the workshop's **Margin of Safety** and resulting **quarterly profit or loss**?",
        options: [
          "Margin of Safety = −40 bikes (40 below break-even); Quarterly loss of £1,800",
          "Margin of Safety = +40 bikes (40 above break-even); Quarterly profit of £1,800",
          "Margin of Safety = 220 bikes; Quarterly profit of £9,900",
          "Margin of Safety = 0 bikes; The workshop breaks even with £0 loss",
        ],
        answerIndex: 0,
        hints: [
          "Margin of Safety = `Actual Output − Break-Even Output` = `220 − 260` (keep the negative sign!).",
          "Multiply the shortfall of 40 bikes below break-even by the £45 contribution per bike.",
        ],
        explanation:
          "Margin of Safety = {{220 - 260 = -40}} (**−40 bikes** — sitting inside the loss wedge to the left of break-even!). Profit/Loss = {{-40 * 45 = -1800}} (**£1,800 loss**). Students often compute `260 − 220 = +40` and mistakenly report a £1,800 profit!",
      },
      {
        id: "sources-cashflow-breakeven-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A family-owned bakery Ltd takes out a **£60,000 bank loan** at 8% interest to install new ovens instead of using **retained profit**. How does choosing the bank loan affect the bakery's **break-even chart**?",
        options: [
          "Total Revenue shifts parallel upwards because loan cash counts as extra monthly sales revenue",
          "Total Cost pivots flatter because bank loan interest lowers Variable Cost per loaf baked",
          "Fixed Costs and Total Costs shift parallel upwards due to loan interest, raising Break-Even Output",
          "Break-Even Output stays unchanged because bank loan interest is excluded from business costs",
        ],
        answerIndex: 2,
        hints: [
          "Recall how **loan interest** is classified among business costs — does it change with the number of loaves baked?",
          "When Fixed Costs increase on a break-even chart, which way do FC and TC move?",
        ],
        explanation:
          "**Loan interest** is a **Fixed Cost** paid regardless of output, so choosing a bank loan over interest-free retained profit shifts both **FC and TC parallel upwards**, pushing **Break-Even Output higher** and shrinking Margin of Safety. Never treat loan proceeds as sales revenue!",
      },
      {
        id: "sources-cashflow-breakeven-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cash-flow-forecasting",
        question:
          "A luxury shoe brand pays **£45,000 upfront in August** for autumn Italian leather stock, sells the shoes for **£75,000 cash in October**, and pays **£10,000 per month** in wages and rent every month. Ignoring other items, how do **August Net Cash Flow** and **October Net Cash Flow** compare?",
        options: [
          "August NCF is (£10,000) and October NCF is +£20,000 because leather cost is matched to October sales",
          "August NCF is +£35,000 and October NCF is +£65,000 because stock counts as an immediate cash inflow",
          "August NCF is (£45,000) and October NCF is +£75,000 because monthly wages are excluded from cash flow",
          "August NCF is (£55,000) and October NCF is +£65,000 because cash outflows hit in the month actually paid",
        ],
        answerIndex: 3,
        hints: [
          "Cash-flow forecasts record money in the exact month cash physically leaves or enters the bank account — NOT matched to the month stock is sold!",
          "Add August's £45,000 leather payment + £10,000 wages/rent for August outflows; subtract £10,000 wages/rent from October's £75,000 cash sales.",
        ],
        explanation:
          "August Net Cash Flow = {{0 - (45000 + 10000) = -55000}} (**`(£55,000)`**); October Net Cash Flow = {{75000 - 10000 = 65000}} (**`+£65,000`**). Matching the £45,000 leather bill against October sales (`+£20,000`) confuses **accrual accounting profit** with **actual cash-flow timing**!",
      },
      {
        id: "sources-cashflow-breakeven-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "costs-revenue-profit",
        question:
          "A furniture maker currently rents a small workshop (**Fixed Costs = £6,000/month**, **Variable Cost = £50/chair**). Moving to an automated factory doubles Fixed Costs to **£12,000/month** while cutting Variable Cost to **£30/chair**. At **400 chairs per month**, which site has lower **Total Costs** and by how much?",
        options: [
          "Small workshop is £6,000 cheaper because its monthly Fixed Costs are half as large",
          "Both sites have identical Total Costs of £24,000 at 400 chairs per month",
          "Automated factory is £2,000 cheaper (£24,000 vs £26,000) as VC savings outweigh higher rent",
          "Small workshop is £2,000 cheaper (£24,000 vs £26,000) because automation raises Variable Cost",
        ],
        answerIndex: 2,
        hints: [
          "Compute Small Workshop TC at 400 chairs: `£6,000 + (400 × £50)`.",
          "Compute Automated Factory TC at 400 chairs: `£12,000 + (400 × £30)`, then compare!",
        ],
        explanation:
          "Small workshop TC = {{6000 + (400 * 50) = 26000}} (£26,000); Automated factory TC = {{12000 + (400 * 30) = 24000}} (**£24,000**) — making the automated factory **£2,000 cheaper** (`400 × £20 = £8,000` variable savings minus £6,000 extra rent). Judging by Fixed Costs alone misses huge variable-cost economies at high output!",
      },
    ],
  },
  {
    id: "sources-cashflow-breakeven-m4",
    title: "MCQ Paper 4 — Capital vs Revenue Expenditure, Finance Choices & Cash-Flow Mechanics",
    questions: [
      {
        id: "sources-cashflow-breakeven-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internal-external-finance",
        question:
          "Which of the following purchases is an example of **revenue expenditure** for a high-street hair salon?",
        options: [
          "Buying the freehold shop premises to operate from for 25 years",
          "Installing six hydraulic styling chairs with a 7-year expected lifespan",
          "Buying monthly hair shampoo, conditioner and paying stylists' wages",
          "Purchasing an EPOS computer booking and till system lasting 5 years",
        ],
        answerIndex: 2,
        hints: [
          "Revenue expenditure covers day-to-day running expenses consumed within 12 months, not multi-year fixed assets.",
        ],
        explanation:
          "**Shampoo, conditioner and stylists' wages** are day-to-day running costs consumed within a year (**revenue expenditure**), whereas freehold premises, 7-year styling chairs and an EPOS computer system are **capital expenditure** (> 1 year). Students often mistake durable equipment like chairs for revenue items.",
      },
      {
        id: "sources-cashflow-breakeven-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internal-external-finance",
        question:
          "Why is a brand-new sole-trader dog-walking startup **unable** to use **retained profit** to buy its first van on Day 1 of trading?",
        options: [
          "A brand-new startup has not yet traded long enough to earn post-tax profits to keep inside the business",
          "Retained profit is legally restricted to public limited companies listed on a Stock Exchange",
          "Commercial banks forbid sole traders from reinvesting profits into non-current capital assets",
          "Retained profit can only finance short-term revenue expenditure such as fuel and dog leads",
        ],
        answerIndex: 0,
        hints: [
          "Think about where **retained profit** comes from — profit earned in previous trading periods after tax and drawings/dividends!",
        ],
        explanation:
          "**Retained profit** comes from past profitable trading, so it is **unavailable to brand-new startups** (and loss-making firms). Recommending retained profit to a Day 1 Paper 1 startup is one of the most frequent Edexcel 4BS1 exam errors!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cash-flow-forecasting",
        question:
          "On a Pearson Edexcel 4BS1 cash-flow forecast table, what does a **Closing Balance** printed as **`(4,250)`** indicate?",
        options: [
          "A positive cash reserve of +£4,250 safely set aside in a savings account",
          "A provisional estimate of +£4,250 awaiting final confirmation from the auditor",
          "Annual non-cash depreciation of £4,250 deducted from fixed machinery values",
          "A negative bank balance (cash deficit) of −£4,250 requiring overdraft cover",
        ],
        answerIndex: 3,
        hints: [
          "In accounting and Edexcel cash-flow tables, brackets `( )` around a number always denote a specific mathematical sign.",
        ],
        explanation:
          "Brackets **`(4,250)`** always mean **negative `−£4,250`** (a cash deficit / overdrawn bank balance). Treating bracketed figures as positive `+£4,250` wrecks both that month's Closing Balance and the next month's Opening Balance!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cash-flow-forecasting",
        question:
          "Which of the following items should be recorded under **Total Cash Inflows (Receipts)** in June's cash-flow forecast?",
        options: [
          "Invoices sent to trade customers in June that are not due to be paid until August",
          "Cash payments arriving in June from credit customers settling April invoices",
          "Monthly workshop electricity bills and employee wages paid in June",
          "Annual non-cash depreciation recorded on factory delivery vans in June",
        ],
        answerIndex: 1,
        hints: [
          "Only actual liquid money **entering** the bank account or till **during June** counts as a June Cash Inflow!",
        ],
        explanation:
          "**Payments arriving in June from earlier credit sales** physically enter the bank account in June (**Cash Inflow**). Unpaid June credit invoices enter August's forecast (not June's), wages/electricity are **Cash Outflows**, and depreciation is a **non-cash** accounting adjustment.",
      },
      {
        id: "sources-cashflow-breakeven-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A sole-trader mechanic injects **£12,000 of personal savings** to equip a new MOT garage bay. What is the main **drawback** of relying on owner's personal savings here?",
        options: [
          "The amount available is limited and puts the mechanic's personal nest-egg at direct risk alongside unlimited liability",
          "Personal savings carry higher variable interest charges than an unagreed commercial bank overdraft",
          "Using personal savings forces the sole trader to surrender 30% voting control to outside shareholders",
          "Owner's personal savings must legally be repaid to the bank within 90 days of launching the garage",
        ],
        answerIndex: 0,
        hints: [
          "Owner's savings have zero interest and zero ownership dilution — so what personal financial risk does the sole trader take on?",
          "Connect personal nest-egg exposure with a sole trader's **unlimited liability**.",
        ],
        explanation:
          "**Owner's personal savings** are interest-free and keep 100% control, **but** funds are usually modest and put the entrepreneur's personal nest-egg directly at risk (compounded by **unlimited liability** if the garage fails). Confusing internal savings with debt interest or equity dilution is a classic mistake.",
      },
      {
        id: "sources-cashflow-breakeven-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A dental clinic Ltd wants to purchase a **£350,000 freehold clinic building** to occupy for the next **25 years**. Which external source of finance best matches the asset's time horizon and cost?",
        options: [
          "A short-term bank overdraft attached to the clinic's current account",
          "60-day supplier trade credit from dental-consumables wholesalers",
          "A 20-year commercial mortgage secured directly on the freehold clinic",
          "Debt factoring of unpaid patient dental check-up invoices",
        ],
        answerIndex: 2,
        hints: [
          "Match a 25-year **capital expenditure** (freehold property) with a dedicated **long-term (> 1 year)** property loan.",
          "Which long-term finance source spans 15–30 years at relatively low interest because it is secured on premises?",
        ],
        explanation:
          "A **commercial mortgage** (15–30 years) is specifically designed for buying land and premises at a relatively low interest rate matched to the building's multi-decade life. Funding a £350,000 building with short-term overdraft, trade credit or factoring risks sudden insolvency!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "What is the primary **security risk** a logistics company accepts when using a **commercial mortgage** to buy a distribution warehouse?",
        options: [
          "The mortgage lender automatically gains 51% of ordinary shares and can replace the managing director",
          "Commercial mortgages cannot last longer than 12 months and must be cleared in one lump sum",
          "The company never gains legal ownership of the warehouse even after paying the final instalment",
          "The loan is secured against the warehouse, allowing the bank to repossess the property upon default",
        ],
        answerIndex: 3,
        hints: [
          "Why do banks offer relatively low interest rates on commercial mortgages compared with unsecured borrowing?",
          "What happens to the collateral (the warehouse) if the company cannot keep up with monthly repayments?",
        ],
        explanation:
          "Because a **commercial mortgage** is secured on the premises, the bank can **repossess and sell the warehouse** if the firm defaults on repayments. Unlike leasing, the buyer does own the building (and unlike equity, no shares are surrendered).",
      },
      {
        id: "sources-cashflow-breakeven-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "Why might the founders of a profitable **private limited company (Ltd)** prefer selling new **private shares** to invited relatives rather than converting to a **PLC** and floating on a Stock Exchange?",
        options: [
          "Private limited companies pay 0% corporation tax whereas public limited companies pay 60% tax",
          "Private share issues keep ownership among approved investors and avoid public hostile takeover risk",
          "Stock Exchange flotations only raise small sums under £10,000 whereas private sales raise billions",
          "Private shares must be repaid with variable overdraft interest within 6 months of issue",
        ],
        answerIndex: 1,
        hints: [
          "Compare who can buy shares in an **Ltd** (invited/approved buyers only) versus a **PLC** (anyone on the public Stock Exchange!).",
          "What strategic threat arises when rivals can freely buy >50% of your voting shares on the open market?",
        ],
        explanation:
          "An **Ltd** restricts share transfers to invited buyers (e.g. family or trusted angels), protecting founders from a **hostile takeover** and heavy Stock Exchange disclosure rules — whereas a **PLC** raises far larger sums at the cost of open public ownership.",
      },
      {
        id: "sources-cashflow-breakeven-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Study the 2-month cash-flow extract for *LoomCraft Textiles*:\n\n| (£) | March | April |\n|---|---|---|\n| Opening Balance | 1,800 | **M** |\n| Total Cash Inflows | 7,200 | 8,900 |\n| Total Cash Outflows | 9,700 | 7,500 |\n| Net Cash Flow | (2,500) | 1,400 |\n| Closing Balance | **M** | **N** |\n\nWhat are the correct values for **M (March Closing / April Opening)** and **N (April Closing Balance)**?",
        options: [
          "M = £4,300 and N = £5,700",
          "M = (£700) and N = £2,100",
          "M = (£700) and N = £700",
          "M = (£700) and N = (£2,100)",
        ],
        answerIndex: 2,
        hints: [
          "March Closing **M** = March Opening (`+1,800`) + March Net Cash Flow (`−2,500`) — remember `(2,500)` is negative!",
          "Carry **M** (`−£700`) into April Opening, then add April's `+£1,400` Net Cash Flow to get **N**.",
        ],
        explanation:
          "March Closing **M** = {{1800 - 2500 = -700}} (**`(£700)`**). April Closing **N** = {{-700 + 1400 = 700}} (**£700**). Picking `M = £4,300` adds `2,500` as positive instead of negative, while `N = £2,100` treats `(£700)` as `+£700`!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Why is funding an **£85,000 robotic bottling line** (10-year lifespan) using a **bank overdraft** considered poor financial management?",
        options: [
          "Overdrafts charge high variable interest and are repayable on demand, risking sudden insolvency if called in",
          "Bank overdrafts cannot legally exceed 5% APR and lock the firm into a 25-year fixed repayment contract",
          "Using an overdraft automatically hands 40% of the bottler's ordinary shares to the high-street bank",
          "Overdrafts only fund long-term factory premises and cannot legally pay equipment suppliers",
        ],
        answerIndex: 0,
        hints: [
          "Compare the asset's 10-year life with the short-term, recallable nature of a bank overdraft.",
          "What happens if the bank exercises its legal right to cancel the overdraft next month while £85,000 is tied up in bolted-down machinery?",
        ],
        explanation:
          "An **overdraft** is **short-term finance** with **high variable APR** that is **repayable on demand** — if the bank recalls £85,000 while cash is locked inside a 10-year bottling line, the firm faces sudden insolvency. Match long-term capital assets to long-term finance!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A building contractor buys **£10,000** of bricks on **60-day trade credit**, though the supplier offers a **4% early-settlement cash discount** if paid within 7 days. If the contractor takes the full 60 days to protect short-term cash flow, how much cash discount is **forfeited**?",
        options: ["£40", "£9,600", "£600", "£400"],
        answerIndex: 3,
        hints: [
          "Calculate 4% of the £10,000 brick invoice (`10,000 × 0.04`).",
          "Read carefully: the question asks for the **discount forfeited**, NOT the discounted invoice total!",
        ],
        explanation:
          "4% of £10,000 = {{10000 * 0.04 = 400}} (**£400** forfeited). Taking 60-day trade credit boosts short-term liquidity interest-free, **but** forfeiting early-settlement discounts carries an implicit cost. Picking `£9,600` gives the discounted invoice amount rather than the £400 saving lost!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "In July, *Riverbank Canoe Hire* starts with an **Opening Balance of £2,400**, pays **Total Cash Outflows of £8,100**, and finishes July with a **Closing Balance of £950**. What were July's **Total Cash Inflows**?",
        options: ["£9,550", "£6,650", "£9,050", "£5,700"],
        answerIndex: 1,
        hints: [
          "Find July's Net Cash Flow first: `Closing (£950) − Opening (£2,400) = −£1,450`.",
          "Since cash *dropped* by £1,450, Inflows must be £1,450 **smaller** than Outflows (£8,100)!",
        ],
        explanation:
          "July Net Cash Flow = {{950 - 2400 = -1450}} (−£1,450). Since `Inflows − £8,100 = −£1,450`, Total Cash Inflows = {{8100 - 1450 = 6650}} (**£6,650**). Picking `£9,550` adds £1,450 instead of subtracting it — which would push Closing Balance up to £3,850!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "In September, *Horizon Printing Ltd* invoices **£24,000** of print jobs (**half paid in cash in September; half on 30-day credit**), receives **£9,000 cash** from August credit customers, buys a **£15,000** binding machine in cash, and pays **£11,000** in September wages and ink. What is September's **Net Cash Flow**?",
        options: ["(£5,000)", "£7,000", "£10,000", "(£14,000)"],
        answerIndex: 0,
        hints: [
          "September Cash Inflows = cash half of September sales (`50% × £24,000 = £12,000`) + August receivables paid in September (`£9,000`) = `£21,000`.",
          "September Cash Outflows = `£15,000` binding machine + `£11,000` wages/ink = `£26,000`; compute `Inflows − Outflows`.",
        ],
        explanation:
          "September Cash Inflows = {{12000 + 9000 = 21000}} (£21,000); Outflows = {{15000 + 11000 = 26000}} (£26,000); Net Cash Flow = {{21000 - 26000 = -5000}} (**`(£5,000)`**). Picking `£7,000` wrongly includes the £12,000 unpaid credit sales in September cash, while `£10,000` forgets the £15,000 capital purchase!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A commercial photography studio needs **£9,000** of high-end camera bodies whose digital sensors become outdated every **2 years** and need specialist calibration. Why is **leasing** often better than a **bank loan** here?",
        options: [
          "Leasing transfers permanent legal ownership of the cameras to the studio on Day 1 with £0 monthly cost",
          "Leasing is an internal source of finance that earns tax-free bank interest every month",
          "The lessor covers specialist maintenance and lets the studio upgrade to newer sensors without owning obsolete kit",
          "Bank loans are legally forbidden for purchasing technology or photography equipment under £50,000",
        ],
        answerIndex: 2,
        hints: [
          "Focus on two clues in the stem: **fast 2-year obsolescence** and **costly calibration/maintenance**.",
          "Who pays for servicing and bears obsolescence risk under a lease agreement?",
        ],
        explanation:
          "With fast-obsolescing tech, **leasing** shifts maintenance and sensor-obsolescence risk onto the leasing company while allowing regular upgrades — avoiding owning outdated cameras outright. Unlike Hire Purchase or a loan, the studio never owns the kit (which is actually an advantage here!).",
      },
      {
        id: "sources-cashflow-breakeven-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "A clothing wholesaler forecasts a **(£12,000)** Closing Balance in November before strong December trading restores positive cash. Which action improves November's Closing Balance **without** paying bank interest or selling invoices at a 12% factoring discount?",
        options: [
          "Allowing retail store customers an extra 30 days to settle their November clothing invoices",
          "Paying fabric mills cash on delivery in November while buying a new delivery van outright in cash",
          "Issuing new ordinary shares on the Stock Exchange to pay November's temporary utility bills",
          "Negotiating longer 60-day trade credit from fabric suppliers and chasing overdue customer invoices earlier",
        ],
        answerIndex: 3,
        hints: [
          "To fix a temporary November deficit interest-free, delay November cash **outflows** and accelerate cash **inflows**!",
          "Check each choice for whether it speeds up inflows or slows down outflows without bank borrowing or factoring fees.",
        ],
        explanation:
          "Extending **supplier trade credit** pushes November stock outflows into December/January, while **chasing receivables** speeds cash inflows into November — both interest-free! Giving customers longer credit or paying cash upfront drains November cash further.",
      },
      {
        id: "sources-cashflow-breakeven-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "internal-external-finance",
        question:
          "A catering firm compares two ways to finance a **£24,000** refrigerated van over **48 months**:\n- **Bank Loan**: Borrow £24,000 and repay **£595 per month** for 48 months\n- **Hire Purchase**: Pay a **20% deposit** upfront plus **48 monthly instalments of £505**\n\nCompare the **total finance charge** (extra paid above £24,000) of both options.",
        options: [
          "Bank loan costs £4,560 extra while Hire Purchase costs £240 extra (ignoring the deposit)",
          "Bank loan costs £4,560 extra while Hire Purchase costs £5,040 extra — Bank loan is £480 cheaper",
          "Bank loan costs £5,040 extra while Hire Purchase costs £4,560 extra — Hire Purchase is £480 cheaper",
          "Both options cost exactly £4,800 extra above the £24,000 cash price over 48 months",
        ],
        answerIndex: 1,
        hints: [
          "Bank Loan total = `48 × £595 = £28,560`; subtract £24,000 for total interest (`£4,560`).",
          "Hire Purchase total = `(20% × £24,000) + (48 × £505) = £4,800 + £24,240 = £29,040`; subtract £24,000 (`£5,040`)!",
        ],
        explanation:
          "Bank loan total = {{48 * 595 = 28560}} → interest = {{28560 - 24000 = 4560}} (**£4,560**). HP total = {{4800 + (48 * 505) = 4800 + 24240 = 29040}} → finance charge = {{29040 - 24000 = 5040}} (**£5,040**), so the **bank loan is £480 cheaper** (and needs no £4,800 deposit!). Forgetting the 20% deposit falsely makes HP look £240 extra!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cash-flow-forecasting",
        question:
          "Study the 3-month cash-flow forecast for *Pinewood Caravan Park*:\n\n| (£) | Jan | Feb | Mar |\n|---|---|---|---|\n| Opening Balance | **X** | (1,100) | (2,900) |\n| Total Cash Inflows | 4,500 | 5,200 | 10,800 |\n| Total Cash Outflows | 7,100 | 7,000 | 6,600 |\n| Net Cash Flow | (2,600) | (1,800) | 4,200 |\n| Closing Balance | (1,100) | (2,900) | **Y** |\n\nWhat are the correct values for **X (January Opening Balance)** and **Y (March Closing Balance)**?",
        options: [
          "X = £1,500 and Y = £1,300",
          "X = (£3,700) and Y = £7,100",
          "X = £1,500 and Y = £7,100",
          "X = (£1,500) and Y = (£1,300)",
        ],
        answerIndex: 0,
        hints: [
          "Work backwards in January: `X + (−2,600) = −1,100` → add `2,600` to `−1,100` to find **X**!",
          "For **Y**, add March Net Cash Flow (`+4,200`) to March Opening Balance (`−2,900`, watch the brackets!).",
        ],
        explanation:
          "In January, `X − 2,600 = −1,100`, so **X** = {{-1100 + 2600 = 1500}} (**£1,500**). In March, **Y** = {{-2900 + 4200 = 1300}} (**£1,300**). Picking `Y = £7,100` treats `(2,900)` as positive `+2,900`, while `X = (£3,700)` subtracts `2,600` instead of adding it!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cash-flow-forecasting",
        question:
          "A boutique hotel forecasts a **+£18,000 Net Cash Flow** in April after receiving a **£25,000 bank loan** into April's inflows, even though day-to-day operating outflows exceed guest inflows by **£7,000**. Why must managers scrutinise the breakdown of inflows carefully?",
        options: [
          "Because bank loans are non-cash expenses and should never appear anywhere in a cash-flow forecast",
          "Because receiving a £25,000 bank loan guarantees the hotel made £18,000 operating profit in April",
          "Because the positive £18,000 headline hides a £7,000 underlying operating cash drain masked by debt",
          "Because a positive Net Cash Flow automatically eliminates the hotel's obligation to repay the loan",
        ],
        answerIndex: 2,
        hints: [
          "Separate *one-off borrowed cash* (£25,000 loan receipt) from *recurring trading cash flow* (−£7,000).",
          "What happens in May once the one-off £25,000 loan inflow is gone and loan repayments begin?",
        ],
        explanation:
          "Loan proceeds are a genuine cash inflow in April, **but** the +£18,000 headline masks a **−£7,000 operating cash deficit** (`−7,000 + 25,000 = +18,000`). Mistaking debt-funded cash inflows for healthy trading profits is a classic trap — in May, ongoing deficits plus new loan repayments could trigger insolvency!",
      },
      {
        id: "sources-cashflow-breakeven-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "internal-external-finance",
        question:
          "A toy retailer needs **£15,000** for just **2 months** (1/6 of a year) to bridge a pre-Christmas stock peak, holding £0 deficit for the rest of the year. Compare:\n- **Bank Overdraft**: **18% p.a.** simple interest paid strictly for the 2 months actually overdrawn\n- **1-Year Fixed Bank Loan**: £15,000 at **8% flat annual interest** with no early-repayment option\n\nWhich option has the **lower total interest cost**, and by how much?",
        options: [
          "The 1-year bank loan is £1,500 cheaper because 8% p.a. is much lower than 18% p.a.",
          "The bank overdraft is £750 cheaper (£450 vs £1,200) because interest applies only to the 2 months used",
          "The bank overdraft is £1,500 more expensive (£2,700 vs £1,200) regardless of how long cash is needed",
          "Both options cost £1,200 in interest because £15,000 is borrowed in each case",
        ],
        answerIndex: 1,
        hints: [
          "Overdraft interest = `£15,000 × 18% × (2/12)` (only 2 months!).",
          "1-year Loan interest = `£15,000 × 8%` for the full year; compare the two £ figures!",
        ],
        explanation:
          "Overdraft interest for 2 months = {{15000 * 0.18 * (2 / 12) = 450}} (**£450**), whereas the 1-year loan costs {{15000 * 0.08 = 1200}} (**£1,200**) — making the **overdraft £750 cheaper**! Comparing headline APRs (`18% vs 8%`) without accounting for duration (`2 months vs 12 months`) is a classic student trap.",
      },
      {
        id: "sources-cashflow-breakeven-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cash-flow-forecasting",
        question:
          "A commercial baker forecasts positive Closing Balances every month from January to June, yet runs out of liquid cash in May when two major hotel clients delay paying **£14,000** of invoices and flour costs surge **18%**. What key lesson does this illustrate?",
        options: [
          "Cash-flow forecasts are legally worthless because businesses can never predict rent or salaries",
          "Profitable bakeries should stop using cash-flow forecasts and rely purely on annual profit figures",
          "Once a 6-month forecast is printed in January, managers are forbidden from revising it before July",
          "Forecasts are estimates vulnerable to external shocks, so they need regular updates plus an overdraft buffer",
        ],
        answerIndex: 3,
        hints: [
          "Why did the January forecast fail to match May reality? Think late-paying debtors and raw-material inflation.",
          "How should prudent managers combine a living forecast with contingency planning?",
        ],
        explanation:
          "Cash-flow forecasts rely on **assumptions and estimates** vulnerable to external shocks (late-paying trade receivables and ingredient inflation), so managers must **update forecasts regularly** and arrange a contingency **bank overdraft** in advance. Abandoning forecasts altogether leaves the business flying blind!",
      },
    ],
  },
  {
    id: "sources-cashflow-breakeven-m5",
    title: "MCQ Paper 5 — Costs, Contribution, Break-Even & Target-Profit Mastery",
    questions: [
      {
        id: "sources-cashflow-breakeven-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "costs-revenue-profit",
        question:
          "Which expense at an independent podcast recording studio is best classified as a **semi-variable cost**?",
        options: [
          "Annual studio buildings rent fixed at £18,000 under a 5-year lease",
          "Electricity contract charging a £180 monthly standing fee plus £0.28 per kWh used",
          "Disposable foam microphone covers costing £1.50 per visiting podcast guest",
          "Fixed monthly salary of £2,900 paid to the studio's sound operations manager",
        ],
        answerIndex: 1,
        hints: [
          "Look for a cost combining BOTH a fixed standing charge (> £0 at zero recordings) AND a usage-based variable fee.",
        ],
        explanation:
          "An **electricity tariff with a £180 standing fee plus £0.28 per kWh** blends a fixed element with a usage-driven variable element (**semi-variable cost**). Rent and manager salaries are pure fixed costs, while per-guest foam covers are pure variable costs.",
      },
      {
        id: "sources-cashflow-breakeven-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "costs-revenue-profit",
        question:
          "A wooden toy workshop sells **1,200 hand-painted train sets** in November at **£18.50 each**. What is its **Total Revenue** (turnover) for November?",
        options: ["£18,500", "£21,600", "£24,000", "£22,200"],
        answerIndex: 3,
        hints: [
          "Total Revenue = Selling Price × Quantity Sold = `£18.50 × 1,200`.",
        ],
        explanation:
          "Total Revenue = {{1200 * 18.50 = 22200}} (**£22,200**). Picking `£21,600` multiplies by £18.00 and drops the £0.50 per train set (`1,200 × £0.50 = £600`).",
      },
      {
        id: "sources-cashflow-breakeven-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-calculation",
        question:
          "An acoustic guitar workshop sells each guitar for **£320** with a **Variable Cost of £135 per guitar** (spruce tonewood, strings and lacquer). What is the **contribution per guitar**?",
        options: ["£185", "£455", "£135", "£320"],
        answerIndex: 0,
        hints: [
          "Contribution per unit = Selling Price − Variable Cost per unit.",
        ],
        explanation:
          "Contribution per guitar = {{320 - 135 = 185}} (**£185**). Picking `£455` mistakenly adds Variable Cost to Selling Price instead of subtracting it!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-calculation",
        question:
          "At a business's exact **Break-Even Output**, which financial statement is ALWAYS true?",
        options: [
          "Total Revenue equals Fixed Costs alone, and Variable Costs equal £0",
          "Total Revenue exceeds Total Costs, generating maximum possible monthly profit",
          "Total Revenue equals Total Costs, and Total Contribution equals Fixed Costs (Profit = £0)",
          "Variable Costs equal Selling Price, making Contribution per unit equal £0",
        ],
        answerIndex: 2,
        hints: [
          "Break-even is the exact output point where the business makes **£0 profit and £0 loss**.",
        ],
        explanation:
          "At break-even, **`TR = TC`** (so **Profit = £0**) — equivalently, **Total Contribution exactly equals Fixed Costs**. Students often wrongly assume `TR = FC` at break-even, forgetting that Variable Costs must also be covered!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "A smoothie bar has monthly **Fixed Costs of £2,700**, **Variable Cost of £1.60 per smoothie**, and **Selling Price of £4.60 per smoothie**. During a quiet January it sells **750 smoothies**. What is January's **profit or loss**?",
        options: [
          "£450 profit",
          "£450 loss",
          "£2,250 profit",
          "£750 profit",
        ],
        answerIndex: 1,
        hints: [
          "Find Contribution per smoothie (`£4.60 − £1.60 = £3.00`) and Total Contribution (`750 × £3.00 = £2,250`).",
          "Subtract Fixed Costs (£2,700) from Total Contribution (£2,250) — watch the sign!",
        ],
        explanation:
          "Total Contribution = {{750 * 3 = 2250}} (£2,250). Profit/Loss = {{2250 - 2700 = -450}} (**£450 loss**). Picking `£2,250 profit` forgets to subtract Fixed Costs, while `£450 profit` reverses the subtraction and drops the minus sign!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "A stainless-steel water-bottle factory has monthly **Fixed Costs of £36,000** and **Variable Cost of £4.00 per bottle**. When monthly output rises from **3,000 bottles** to **9,000 bottles**, how does **Average Unit Cost** change?",
        options: [
          "It falls from £16.00 to £8.00 per bottle as Fixed Costs are spread over triple the output",
          "It stays constant at £16.00 per bottle because Variable Cost per bottle is unchanged",
          "It falls from £12.00 to £4.00 per bottle because Variable Costs vanish at higher volume",
          "It rises from £8.00 to £16.00 per bottle because Total Costs rise from £48,000 to £72,000",
        ],
        answerIndex: 0,
        hints: [
          "At 3,000 bottles: `TC = £36,000 + £12,000 = £48,000` → divide by 3,000.",
          "At 9,000 bottles: `TC = £36,000 + £36,000 = £72,000` → divide by 9,000.",
        ],
        explanation:
          "At 3,000 bottles, AC = {{48000 / 3000 = 16.00}} (£16.00); at 9,000 bottles, AC = {{72000 / 9000 = 8.00}} (**£8.00**). Fixed Cost per bottle drops from £12 to £4 while £4 VC remains constant. Picking `£12.00 to £4.00` computes Fixed Cost per unit alone and forgets the £4 Variable Cost!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A cycling-jacket brand has monthly **Fixed Costs of £16,200**, **Variable Cost of £23 per jacket**, and **Selling Price of £68 per jacket**. What are its monthly **Break-Even Output** and **Break-Even Revenue**?",
        options: [
          "239 jackets and £16,200 break-even revenue",
          "360 jackets and £16,200 break-even revenue",
          "360 jackets and £24,480 break-even revenue",
          "705 jackets and £47,940 break-even revenue",
        ],
        answerIndex: 2,
        hints: [
          "Contribution per jacket = `£68 − £23 = £45` → Break-Even Output = `£16,200 ÷ £45`.",
          "Multiply Break-Even Output (360 jackets) by Selling Price (£68) to find Break-Even Revenue!",
        ],
        explanation:
          "Contribution = {{68 - 23 = 45}} (£45); Break-Even Output = {{16200 / 45 = 360}} (**360 jackets**); Break-Even Revenue = {{360 * 68 = 24480}} (**£24,480**). Picking `£16,200` forgets that revenue must also cover `360 × £23 = £8,280` Variable Costs, while `239 jackets` wrongly divides Fixed Costs by Selling Price!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A wedding photography studio has annual **Fixed Costs of £19,500**, **Variable Cost of £280 per wedding** (album printing and travel), and charges **£1,200 per wedding**. What is the **minimum whole number of weddings** per year required so the studio does **not** make a loss?",
        options: ["21 weddings", "17 weddings", "70 weddings", "22 weddings"],
        answerIndex: 3,
        hints: [
          "Contribution per wedding = `£1,200 − £280 = £920`; compute `£19,500 ÷ £920 = 21.195...`",
          "Test 21 weddings: `21 × £920 = £19,320` (< £19,500 Fixed Costs = a £180 loss!) — so you must round UP!",
        ],
        explanation:
          "Exact break-even = {{19500 / 920 = 21.20}} weddings. At 21 weddings the studio still loses £180 (`21 × £920 − £19,500 = −£180`), so it needs **22 whole weddings** to avoid a loss. Rounding down to `21 weddings` is a classic Edexcel exam slip, while `17 weddings` divides by Selling Price (£1,200)!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A luxury dog-bed brand has **quarterly** (3-month) Fixed Costs of **£12,000**, **Variable Cost of £14 per bed**, and **Selling Price of £44 per bed**. What is its **annual** (12-month) **break-even output**?",
        options: ["1,600 beds", "400 beds", "1,200 beds", "4,800 beds"],
        answerIndex: 0,
        hints: [
          "WATCH THE TIME UNIT: how many **quarters** (3-month periods) are in a 12-month year? Multiply £12,000 by **4**!",
          "Divide annual Fixed Costs (`£48,000`) by Contribution per bed (`£44 − £14 = £30`).",
        ],
        explanation:
          "There are 4 quarters in a year, so Annual Fixed Costs = {{12000 * 4 = 48000}} (£48,000). Contribution = {{44 - 14 = 30}} (£30), giving Annual BEP = {{48000 / 30 = 1600}} (**1,600 beds**). Picking `400 beds` forgets to annualise quarterly costs, while `4,800 beds` multiplies by 12 as if £12,000 were monthly!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A camping-tent brand sells tents for **£85** with **Variable Cost of £35 per tent**. Its monthly **Break-Even Output is 420 tents**. What are its monthly **Fixed Costs**?",
        options: ["£35,700", "£21,000", "£14,700", "£50,400"],
        answerIndex: 1,
        hints: [
          "At break-even, `Fixed Costs = Break-Even Output × Contribution per unit`.",
          "Find Contribution (`£85 − £35 = £50`) and multiply by 420 tents!",
        ],
        explanation:
          "Contribution per tent = {{85 - 35 = 50}} (£50). At break-even, Fixed Costs = {{420 * 50 = 21000}} (**£21,000**). Picking `£35,700` multiplies by Selling Price (£85 — giving Break-Even Revenue instead of Fixed Costs!), while `£14,700` multiplies by Variable Cost!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "Why is **Contribution per unit** (`£12`) NOT the same metric as **Profit per unit** for an independent notebook publisher?",
        options: [
          "Because Contribution per unit deducts Fixed Costs twice before subtracting Variable Cost",
          "Because Contribution per unit equals Selling Price plus Variable Cost rather than their difference",
          "Because Profit per unit ignores raw-material Variable Costs whereas Contribution includes them",
          "Because Contribution ignores Fixed Costs — it pays off Fixed Costs first and only becomes profit after break-even",
        ],
        answerIndex: 3,
        hints: [
          "Check the formula for Contribution (`SP − VC`) — which major cost category is completely absent from that formula?",
          "What does each unit's £12 contribution pay off *before* the business earns a single £1 of net profit?",
        ],
        explanation:
          "**Contribution (`SP − VC`)** excludes **Fixed Costs** — up to the Break-Even Point, every £12 contributes towards paying off fixed overheads, and only turns into profit **after** Fixed Costs are covered. Calling contribution 'profit per unit' is a top Edexcel misconception!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "A meal-kit startup sells boxes for **£19.00**, while ingredients, chilled ice-packs and courier delivery (**Variable Costs**) total **£21.50 per box**, alongside **£8,000/month** in Fixed Costs. What happens if the startup doubles sales from **1,000 to 2,000 boxes**?",
        options: [
          "Its monthly loss shrinks because higher output spreads £8,000 Fixed Costs over more boxes",
          "It breaks even at 3,200 boxes because Fixed Costs divided by £2.50 equals 3,200",
          "Its monthly loss widens by £2,500 because every extra box generates −£2.50 negative contribution",
          "Its monthly profit rises by £19,000 because Total Revenue doubles from £19,000 to £38,000",
        ],
        answerIndex: 2,
        hints: [
          "Compute Contribution per box = `£19.00 − £21.50` — notice it is **NEGATIVE (−£2.50)**!",
          "Compare loss at 1,000 boxes (`−£10,500`) against loss at 2,000 boxes (`−£13,000`).",
        ],
        explanation:
          "Because `Selling Price (£19.00) < Variable Cost (£21.50)`, each box yields **−£2.50 negative contribution**, so selling 1,000 extra boxes **deepens the monthly loss by {{1000 * 2.50 = 2500}} (£2,500)** (from −£10,500 to −£13,000). Assuming higher volume always fixes losses ignores whether `SP > VC`!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A craft cider mill has monthly **Fixed Costs of £13,500**, **Variable Cost of £1.25 per bottle**, and **Selling Price of £3.75 per bottle**. How many bottles must it sell per month to earn a **target profit of £6,500**?",
        options: [
          "5,400 bottles",
          "8,000 bottles",
          "2,600 bottles",
          "5,334 bottles",
        ],
        answerIndex: 1,
        hints: [
          "Contribution per bottle = `£3.75 − £1.25 = £2.50`.",
          "Apply `Target Output = (Fixed Costs + Target Profit) ÷ Contribution` = `(£13,500 + £6,500) ÷ £2.50`.",
        ],
        explanation:
          "Contribution = {{3.75 - 1.25 = 2.50}} (£2.50). Target output = {{(13500 + 6500) / 2.50 = 20000 / 2.50 = 8000}} (**8,000 bottles**). Picking `5,400 bottles` finds zero-profit break-even (`13,500 ÷ 2.50`), while `2,600 bottles` divides target profit alone by £2.50 and forgets Fixed Costs!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "A festival ticket promoter earns a **Contribution of £18 per ticket** and achieves a **Margin of Safety of 650 tickets** on a weekend concert. Without even knowing Fixed Costs, what is the concert's **Total Profit**?",
        options: [
          "£11,700",
          "£6,500",
          "Cannot be calculated without knowing Fixed Costs",
          "£18,000",
        ],
        answerIndex: 0,
        hints: [
          "Remember what happens to every single unit sold *beyond* the Break-Even Point once Fixed Costs are paid off!",
          "Use the shortcut profit equation: `Profit = Margin of Safety × Contribution per unit`.",
        ],
        explanation:
          "Once break-even is passed, every extra ticket adds its full £18 contribution straight to profit: **Profit** = {{650 * 18 = 11700}} (**£11,700**). Claiming Fixed Costs are required misses the core Margin-of-Safety shortcut!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "A dental-supply firm sells **4,000 electric toothbrush heads** at **£5.50** each, with **Total Costs of £17,600** (including **£6,400 Fixed Costs**). What are its **Variable Cost per unit** and **Total Contribution**?",
        options: [
          "VC = £4.40 per unit; Total Contribution = £4,400",
          "VC = £2.80 per unit; Total Contribution = £4,400",
          "VC = £2.80 per unit; Total Contribution = £10,800",
          "VC = £1.60 per unit; Total Contribution = £15,600",
        ],
        answerIndex: 2,
        hints: [
          "Step 1: Total Variable Costs = `TC (£17,600) − FC (£6,400) = £11,200`; divide by 4,000 units for VC per unit.",
          "Step 2: Total Contribution = `Total Revenue (4,000 × £5.50 = £22,000) − Total Variable Costs (£11,200)` (do NOT subtract FC!).",
        ],
        explanation:
          "TVC = {{17600 - 6400 = 11200}} → VC/unit = {{11200 / 4000 = 2.80}} (**£2.80**). Total Contribution = {{22000 - 11200 = 10800}} (**£10,800**). Picking `£4,400` subtracts £6,400 Fixed Costs to give *Profit* instead of Total Contribution, while `£4.40` divides Total Costs by 4,000 (giving Average Cost, not VC)!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-calculation",
        question:
          "A modular-desk maker currently has monthly **Fixed Costs of £18,000**, **Variable Cost of £70/desk**, and **Selling Price of £130/desk**. Leasing an automated CNC saw raises monthly Fixed Costs by **£4,500** while cutting Variable Cost by **£15/desk** (Selling Price stays £130). How does monthly **Break-Even Output** change?",
        options: [
          "Break-even rises from 300 to 375 desks because Fixed Costs increased by £4,500",
          "Break-even falls from 300 to 240 desks because Variable Cost dropped by £15 per desk",
          "Break-even rises from 300 to 409 desks because both Fixed and Variable Costs changed",
          "Break-even stays unchanged at 300 desks, while each desk sold above 300 adds £75 profit instead of £60",
        ],
        answerIndex: 3,
        hints: [
          "Old BEP = `£18,000 ÷ (£130 − £70) = £18,000 ÷ £60 = 300 desks`.",
          "New FC = `£22,500`; New Contribution = `£130 − £55 = £75` → compute `£22,500 ÷ £75`!",
        ],
        explanation:
          "Old BEP = {{18000 / 60 = 300}} desks. New FC = £22,500 and New Contribution = {{130 - 55 = 75}} (£75), so New BEP = {{22500 / 75 = 300}} (**unchanged at 300 desks**), while profit per unit above break-even rises from £60 to £75! Picking `375 desks` forgets the £15 VC cut, while `240 desks` forgets the £4,500 lease rise!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-calculation",
        question:
          "A running-shoe brand has annual **Fixed Costs of £120,000**, **Variable Cost of £28 per pair**, and aims for an **annual target profit of £48,000** on forecast sales of **4,000 pairs**. What **Selling Price per pair** must it charge?",
        options: ["£42.00", "£58.00", "£70.00", "£40.00"],
        answerIndex: 2,
        hints: [
          "First find required Total Contribution = `Fixed Costs (£120,000) + Target Profit (£48,000) = £168,000`.",
          "Divide £168,000 by 4,000 pairs (`£42.00` Contribution per pair), then add back £28.00 Variable Cost!",
        ],
        explanation:
          "Required Contribution per pair = {{(120000 + 48000) / 4000 = 168000 / 4000 = 42}} (£42.00). Adding Variable Cost gives Selling Price = {{42 + 28 = 70}} (**£70.00**). Stopping at `£42.00` forgets to add Variable Cost, while `£58.00` (`£30 + £28`) only breaks even and ignores the £48,000 target profit!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "costs-revenue-profit",
        question:
          "An artisan pie bakery compares two retail units for selling pies at **£6.00 each**:\n- **Unit A (High Street)**: Fixed Costs = **£5,000/month**, Variable Cost = **£2.00/pie**\n- **Unit B (Retail Park)**: Fixed Costs = **£3,200/month**, Variable Cost = **£2.50/pie**\n\nAt monthly sales of **2,500 pies**, which unit earns higher monthly profit and by how much?",
        options: [
          "Unit B earns £550 more profit (£5,550 vs £5,000) as £1,800 rent savings outweigh £1,250 extra VC",
          "Unit A earns £550 more profit (£5,550 vs £5,000) because its contribution per pie is £0.50 higher",
          "Unit B earns £1,800 more profit because its monthly Fixed Costs are £1,800 lower than Unit A",
          "Unit A earns £1,250 more profit because its Total Variable Costs are £1,250 lower than Unit B",
        ],
        answerIndex: 0,
        hints: [
          "Unit A profit = `2,500 × (£6.00 − £2.00) − £5,000 = £10,000 − £5,000 = £5,000`.",
          "Unit B profit = `2,500 × (£6.00 − £2.50) − £3,200 = £8,750 − £3,200 = £5,550`; compare!",
        ],
        explanation:
          "Unit A profit = {{(2500 * 4) - 5000 = 5000}} (£5,000); Unit B profit = {{(2500 * 3.50) - 3200 = 5550}} (**£5,550**) — **Unit B wins by £550** (`£1,800` fixed savings minus `2,500 × £0.50 = £1,250` extra VC). Focusing solely on Fixed Costs (`£1,800`) or Variable Costs (`£1,250`) ignores the trade-off between both!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-charts-mos",
        question:
          "A regional coach operator runs an airport shuttle with **Fixed Costs of £9,600/week**, **Variable Cost of £4 per passenger**, and **Ticket Price of £20**. It currently carries **800 passengers/week**. By what **percentage** can weekly passenger numbers fall before the shuttle enters a loss?",
        options: ["33.3%", "75.0%", "20.0%", "25.0%"],
        answerIndex: 3,
        hints: [
          "Find Break-Even Output = `£9,600 ÷ (£20 − £4) = 600 passengers` and Margin of Safety = `800 − 600 = 200 passengers`.",
          "Express Margin of Safety (200) as a percentage of **current actual passengers (800)**, NOT of break-even (600)!",
        ],
        explanation:
          "Contribution = £16; BEP = {{9600 / 16 = 600}} passengers; Margin of Safety = {{800 - 600 = 200}} passengers. Percentage buffer = {{(200 / 800) * 100 = 25}} (**25.0%**). Picking `33.3%` wrongly divides 200 by break-even (600) instead of actual demand (800), while `75.0%` gives `BEP ÷ Actual`!",
      },
      {
        id: "sources-cashflow-breakeven-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-calculation",
        question:
          "A board-game publisher has **Fixed Costs of £27,000**, **Variable Cost of £6 per game**, and **Selling Price of £21 per game**. After selling **1,800 regular games**, a charity requests a one-off special order of **250 extra games** at **£11 per game** (Fixed Costs unchanged; regular sales unaffected). How does accepting this order change **total profit**?",
        options: [
          "Total profit falls by £2,500 because £11 is £10 below the regular £21 Selling Price",
          "Total profit rises by £1,250 because Fixed Costs are covered and each extra game earns £5 contribution",
          "Total profit rises by £2,750 because the full £11 special-order revenue adds directly to profit",
          "Total profit falls by £1,500 because each extra game incurs £6 Variable Cost plus £11 Fixed Cost",
        ],
        answerIndex: 1,
        hints: [
          "First check regular break-even: `£27,000 ÷ (£21 − £6) = 1,800 games` — so all £27,000 of Fixed Costs are ALREADY covered!",
          "Calculate extra contribution on the 250 charity games: `250 × (£11 − £6)`.",
        ],
        explanation:
          "Because `1,800 regular games` already cover 100% of Fixed Costs (`1,800 × £15 = £27,000`), each special-order game adds `£11 − £6 = +£5` straight to profit: {{250 * 5 = 1250}} (**+£1,250**). Comparing £11 against regular price (£21) or Average Cost wrongly treats sunk Fixed Costs as extra variable costs!",
      },
    ],
  },
  {
    id: "sources-cashflow-breakeven-m6",
    title: "MCQ Paper 6 — Break-Even Charts, Margin of Safety & Synoptic Finance Judgement",
    questions: [
      {
        id: "sources-cashflow-breakeven-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-charts-mos",
        question:
          "On a standard break-even chart, what does the triangular area **to the left** of the Break-Even Point (where Total Cost lies above Total Revenue) represent?",
        options: [
          "The Margin of Safety buffer showing how far sales can safely decline",
          "The Profit Wedge showing surplus revenue earned above all operating costs",
          "Total Fixed Costs incurred exclusively when output exceeds factory capacity",
          "The Loss Wedge showing where Total Costs exceed Total Revenue and losses occur",
        ],
        answerIndex: 3,
        hints: [
          "Look at which line sits higher to the left of the intersection: `TC > TR` means costs exceed sales income.",
        ],
        explanation:
          "Left of the Break-Even Point, **`TC > TR`**, forming the **Loss Wedge** (whereas right of BEP, `TR > TC` forms the **Profit Wedge**). Students often confuse the Profit Wedge and Loss Wedge or mistake the vertical gap for Margin of Safety.",
      },
      {
        id: "sources-cashflow-breakeven-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-charts-mos",
        question:
          "How is **Margin of Safety** read directly from a completed break-even chart?",
        options: [
          "The vertical £ gap between the Total Revenue and Fixed Cost lines at zero output",
          "The horizontal distance along the output axis between Break-Even Output and Actual Output",
          "The vertical £ distance between the Total Revenue and Total Cost lines right of break-even",
          "The height of the horizontal Fixed Cost line above the origin on the vertical axis",
        ],
        answerIndex: 1,
        hints: [
          "Is Margin of Safety measured in **£ vertically** or in **units horizontally** along the x-axis?",
        ],
        explanation:
          "**Margin of Safety** (`Actual Output − Break-Even Output`) is measured **horizontally in units** along the x-axis, whereas the **vertical £ gap** between TR and TC right of BEP measures **Total Profit**. Mixing up the vertical Profit gap and horizontal Margin of Safety is a classic chart error!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "breakeven-charts-mos",
        question:
          "A café negotiates a **bulk-buying discount** on roasted coffee beans that cuts its **Variable Cost per cup** from **£0.90 to £0.65** while Fixed Costs and Selling Price remain unchanged. How does its **break-even chart** change?",
        options: [
          "Total Cost stays anchored at (0, £FC) and pivots flatter downwards, lowering Break-Even Output",
          "Fixed Cost and Total Cost both shift parallel downwards to a lower vertical intercept",
          "Total Revenue pivots steeper upwards from (0, £0), leaving the Total Cost line untouched",
          "Total Cost stays anchored at (0, £FC) and pivots steeper upwards, raising Break-Even Output",
        ],
        answerIndex: 0,
        hints: [
          "Coffee beans are a **Variable Cost**, so at 0 cups sold Total Costs still equal exact same Fixed Costs `(0, £FC)`!",
        ],
        explanation:
          "Lower Variable Cost per cup reduces the slope of **Total Cost** while keeping its `(0, £FC)` intercept unchanged — **TC pivots flatter**, intersecting TR further left (**lower Break-Even Output, wider Margin of Safety**). Only a Fixed Cost cut shifts TC parallel downwards!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internal-external-finance",
        question:
          "Which external source of finance requires **no repayment and zero interest**, provided the business satisfies strict regional job-creation or green-energy eligibility criteria?",
        options: [
          "A 15-year commercial mortgage",
          "An agreed current-account bank overdraft",
          "A targeted government grant",
          "A 4-year Hire Purchase agreement",
        ],
        answerIndex: 2,
        hints: [
          "Think of public-sector awards supporting regional employment or low-carbon investment with strict qualifying rules.",
        ],
        explanation:
          "A **government grant** is non-repayable, interest-free external finance that dilutes zero equity — though strict location/environmental conditions and lengthy competitive applications apply. Unlike grants, mortgages, overdrafts and HP all require repayment plus finance charges.",
      },
      {
        id: "sources-cashflow-breakeven-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "A regional cinema chain cuts its **Selling Price** from **£11 to £9 per ticket** during a summer promotion while Fixed Costs and Variable Costs stay unchanged. How does the **Total Revenue (TR)** line move on its break-even chart?",
        options: [
          "TR shifts parallel downwards so it crosses below zero on the vertical axis",
          "TR stays anchored at (0, £0) and pivots steeper upwards, lowering Break-Even Output",
          "TR stays unchanged while the Total Cost line pivots steeper upwards from (0, £FC)",
          "TR stays anchored at (0, £0) and pivots flatter downwards, raising Break-Even Output",
        ],
        answerIndex: 3,
        hints: [
          "At 0 tickets sold, Revenue is still £0 — so TR always starts at `(0, £0)`!",
          "Each ticket now generates £9 instead of £11, so TR climbs more slowly and crosses TC further to the right.",
        ],
        explanation:
          "Cutting Selling Price keeps TR anchored at `(0, £0)` and **pivots TR flatter downwards**, shrinking unit contribution so **Break-Even Output shifts right (higher)**. Shifting TR parallel downwards is incorrect because zero sales must always give £0 revenue!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "An outdoor-gear shop renegotiates its high-street lease, **cutting monthly fixed rent by £2,000** while Selling Price and Variable Cost per item remain unchanged. How do the lines on its break-even chart move?",
        options: [
          "Both the Fixed Cost line and Total Cost line shift parallel downwards by £2,000, lowering Break-Even Output",
          "Only the Fixed Cost line shifts downwards while the Total Cost line remains anchored at its old intercept",
          "The Total Cost line pivots flatter downwards from its original vertical intercept without shifting parallel",
          "The Total Revenue line shifts parallel upwards by £2,000 while both cost lines remain stationary",
        ],
        answerIndex: 0,
        hints: [
          "Remember `Total Cost = Fixed Cost + Total Variable Cost` — so moving Fixed Cost moves TC's starting point too!",
          "Since Variable Cost per unit did NOT change, does the slope of TC change or stay parallel?",
        ],
        explanation:
          "Cutting rent by £2,000 shifts **both FC and TC parallel downwards** by £2,000 (unchanged VC slope), intersecting TR further left (**lower Break-Even Output, wider Margin of Safety**). A common error is shifting FC alone and forgetting to lower TC!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "Why is standard break-even chart analysis **difficult to apply reliably** to a large **Paper 2 supermarket PLC** stocking 25,000 different grocery products?",
        options: [
          "Supermarket PLCs are legally banned from calculating fixed store overheads or staff salaries",
          "Break-even is a single-product model, whereas supermarkets sell thousands of items with different margins",
          "Supermarkets have zero Variable Costs because food suppliers give all grocery stock away free",
          "Break-even charts can only plot output up to 1,000 units before the axes become mathematically invalid",
        ],
        answerIndex: 1,
        hints: [
          "Check the key **AO4 evaluation limitations** of break-even in Edexcel 4BS1: how many products does one break-even chart model?",
          "Compare selling one model of surfboard versus 25,000 grocery lines ranging from milk to electricals.",
        ],
        explanation:
          "Standard break-even is a **single-product model** — it becomes awkward for **multi-product** retailers like supermarket PLCs whose 25,000 items have vastly different selling prices, variable costs and contributions. Using a single average contribution can severely distort strategic decisions.",
      },
      {
        id: "sources-cashflow-breakeven-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "Why are the straight linear **Total Revenue** and **Total Cost** lines drawn on a textbook break-even chart often unrealistic for a growing manufacturer?",
        options: [
          "Because Total Revenue always starts above zero on the vertical axis even before any item is sold",
          "Because Fixed Costs automatically drop to £0 once a factory operates past its Break-Even Point",
          "Because selling higher volume often requires price cuts curving TR down, while bulk discounts flatten TC",
          "Because variable raw-material costs stay strictly constant regardless of how many units are produced",
        ],
        answerIndex: 2,
        hints: [
          "Think what happens in real markets when a factory tries to sell 50% more units (pricing) or orders double the steel (supplier terms)!",
          "Does TR stay straight when promotional discounts are offered, and does TC stay straight when bulk discounts or overtime shifts kick in?",
        ],
        explanation:
          "Real-world TR often **curves downwards** when firms cut prices to shift higher volume, while TC **flattens** from bulk-buying discounts (or steps up when extra factory capacity/overtime is needed) — contradicting the straight-line assumption of basic break-even charts!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "A florist prepares **500 bouquets** for Mother's Day (**FC = £1,800**, **VC = £6/bouquet**, **SP = £18/bouquet**, break-even = 150 bouquets). However, **120 bouquets wilt unsold** at closing time (so only 380 sell). Compared with the chart's 500-unit forecast profit of **£4,200**, what is the florist's **actual profit**?",
        options: [
          "£2,760 because the 120 unsold bouquets incurred zero Variable Costs",
          "£2,040 (£2,160 below forecast) because break-even unrealistically assumes all 500 produced sell",
          "£4,200 because Fixed Costs of £1,800 were already covered after 150 bouquets",
          "A £360 loss because break-even jumped to 500 bouquets once flowers wilted",
        ],
        answerIndex: 1,
        hints: [
          "All **500 bouquets were made**, so Total Costs remain `£1,800 + (500 × £6) = £4,800`!",
          "Only **380 bouquets sold**, so Actual Revenue = `380 × £18 = £6,840`; compute `Actual TR − Actual TC`!",
        ],
        explanation:
          "Actual TR = {{380 * 18 = 6840}} (£6,840), while TC for all 500 bouquets produced is {{1800 + (500 * 6) = 4800}} (£4,800), leaving **£2,040 profit** (`£2,160` below forecast!). Picking `£2,760` ignores the £720 spent on stems for the 120 unsold bouquets — proving why assuming `Output = Sales` fails for perishables!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "A growing **Paper 1** printing company (**18 staff**) needs a **£36,000** laminator. How does **leasing** it for **£900/month** instead of buying it outright for **£36,000 cash** affect **Month 1 Closing Cash Balance**?",
        options: [
          "Month 1 Closing Cash Balance is £36,000 higher because leasing involves zero cash outflow in Month 1",
          "Month 1 Closing Cash Balance is identical because both options record equal annual depreciation",
          "Month 1 Closing Cash Balance is £900 lower because lease rentals double total cash outflows",
          "Month 1 Closing Cash Balance is £35,100 higher (£900 outflow vs £36,000), protecting liquidity",
        ],
        answerIndex: 3,
        hints: [
          "Compare Month 1 cash outflow under Leasing (`£900`) versus outright cash purchase (`£36,000`).",
          "Remember depreciation is a non-cash accounting charge that never enters a cash-flow forecast!",
        ],
        explanation:
          "Leasing creates a **£900** Month 1 cash outflow instead of **£36,000**, leaving Month 1 Closing Cash Balance **{{36000 - 900 = 35100}} (£35,100) higher** and preventing a sudden cash-flow deficit. Picking `£36,000 higher` forgets to deduct Month 1's £900 lease payment!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "A boutique gym has monthly **Fixed Costs of £10,800**, **Variable Cost of £8 per member**, and charges **£44/month**. It currently has **400 members**. If the landlord cuts monthly rent by **£1,800** (fees and VC unchanged), how much does the gym's **Margin of Safety** widen?",
        options: [
          "Margin of Safety widens by 50 members (from 100 to 150 members)",
          "Margin of Safety shrinks by 50 members (from 300 to 250 members)",
          "Margin of Safety widens by 150 members (from 250 to 400 members)",
          "Margin of Safety stays unchanged at 100 members because actual membership is still 400",
        ],
        answerIndex: 0,
        hints: [
          "Contribution = `£44 − £8 = £36`. Old BEP = `£10,800 ÷ £36 = 300 members` → Old MoS = `400 − 300 = 100 members`.",
          "New FC = `£9,000` → New BEP = `£9,000 ÷ £36 = 250 members` → find New MoS and compare!",
        ],
        explanation:
          "Old BEP = {{10800 / 36 = 300}} (MoS = 100 members). After the £1,800 rent cut, New BEP = {{9000 / 36 = 250}} (MoS = {{400 - 250 = 150}} members) — widening Margin of Safety by **50 members**! Confusing the drop in BEP (`300 → 250`) with a *shrinkage* in Margin of Safety reverses the direction!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internal-external-finance",
        question:
          "A profitable **Paper 1 partnership** of three architects needs **£40,000** to upgrade CAD workstations without bringing in a fourth partner or borrowing from a bank. Which finance option matches both their **legal structure** and preference?",
        options: [
          "Issuing £40,000 of new private ordinary shares to family investors",
          "Floating new shares on the London Stock Exchange via a public IPO",
          "Using retained profit from past fees or selling surplus older office equipment",
          "Taking out a 25-year commercial mortgage secured on the CAD computers",
        ],
        answerIndex: 2,
        hints: [
          "Check legal structure first: an unincorporated **partnership** has NO shares at all!",
          "Which internal sources avoid both bank debt and adding another partner?",
        ],
        explanation:
          "Because a partnership is **unincorporated**, it **cannot issue shares** (private or public), and mortgages are long-term debt for buildings — leaving **retained profit** or **selling surplus assets** as the exact debt-free, control-preserving internal fit!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "A smartphone-case maker produces **5,000 cases/month** (Fixed Costs = £10,000; Variable Cost = £3.00/case). To expand to **8,000 cases/month**, it rents an extra storage unit for **£2,000/month** while winning a bulk plastic discount cutting Variable Cost to **£2.50/case**. How does **Average Unit Cost** change?",
        options: [
          "Average unit cost rises from £5.00 to £5.25 because the extra storage unit raises Fixed Costs",
          "Average unit cost falls from £5.00 to £4.50 because only the £0.50 bulk discount reduces unit cost",
          "Average unit cost stays unchanged at £5.00 because higher Fixed Costs cancel out bulk discounts",
          "Average unit cost falls from £5.00 to £4.00 because both FC spreading and bulk VC savings lower cost",
        ],
        answerIndex: 3,
        hints: [
          "At 5,000 cases: `TC = £10,000 + (5,000 × £3.00) = £25,000` → divide by 5,000 (`£5.00`).",
          "At 8,000 cases: `TC = £12,000 + (8,000 × £2.50) = £32,000` → divide by 8,000 (`£4.00`)!",
        ],
        explanation:
          "At 5,000 cases, AC = {{25000 / 5000 = 5.00}} (£5.00). At 8,000 cases, AC = {{32000 / 8000 = 4.00}} (**£4.00**) — FC/unit falls from £2.00 to £1.50 AND VC/unit falls from £3.00 to £2.50! Picking `£4.50` counts only the £0.50 bulk discount and forgets Fixed Cost spreading!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "Study the 3-month cash-flow forecast for *Solstice Solar Installers Ltd*:\n\n| (£) | Apr | May | Jun |\n|---|---|---|---|\n| Opening Balance | 2,200 | 600 | **(1,900)** |\n| Total Cash Inflows | 11,400 | 12,500 | 16,200 |\n| Total Cash Outflows | 13,000 | 15,000 | 14,900 |\n| Net Cash Flow | (1,600) | (2,500) | **1,300** |\n| Closing Balance | 600 | (1,900) | **K** |\n\nEven though **June's Net Cash Flow is positive (+£1,300)**, what is **K (June's Closing Balance)** and why?",
        options: [
          "K = £3,200 because June's +£1,300 surplus is added to £1,900",
          "K = (£600) because June's +£1,300 surplus is smaller than May's carried-forward (£1,900) deficit",
          "K = £1,300 because every month's bank balance resets to £0 on the first day of the month",
          "K = (£3,200) because positive Net Cash Flow is subtracted from a negative Opening Balance",
        ],
        answerIndex: 1,
        hints: [
          "Watch the brackets on June's Opening Balance: `(1,900)` means `−£1,900`!",
          "Compute `June Closing K = −1,900 + 1,300`.",
        ],
        explanation:
          "June Closing **K** = {{-1900 + 1300 = -600}} (**`(£600)`**): a positive monthly Net Cash Flow can still leave a **negative Closing Balance** if the carried-forward Opening Balance was deeply overdrawn! Picking `£3,200` treats `(1,900)` as positive `+1,900`!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-calculation",
        question:
          "A camping-stove maker currently has **Fixed Costs = £15,000/month**, **Variable Cost = £12/stove**, and **Selling Price = £32/stove**, selling **1,000 stoves/month**. Two simultaneous changes occur: monthly rent rises by **£3,000** while Selling Price rises to **£37/stove** (demand holds at 1,000 stoves). What is the net effect on **Break-Even Output** and **Monthly Profit**?",
        options: [
          "Break-even falls by 30 stoves (750 to 720) and monthly profit rises by £2,000 (£5,000 to £7,000)",
          "Break-even rises by 150 stoves (750 to 900) and monthly profit falls by £3,000 (£5,000 to £2,000)",
          "Break-even falls by 150 stoves (750 to 600) and monthly profit rises by £5,000 (£5,000 to £10,000)",
          "Break-even rises by 30 stoves (750 to 780) and monthly profit rises by £2,000 (£5,000 to £7,000)",
        ],
        answerIndex: 0,
        hints: [
          "Old: Contribution = `£20`, BEP = `15,000 ÷ 20 = 750`, Profit = `(1,000 − 750) × £20 = £5,000`.",
          "New: FC = `£18,000`, Contribution = `£37 − £12 = £25` → New BEP = `18,000 ÷ 25 = 720`; New Profit = `(1,000 − 720) × £25`!",
        ],
        explanation:
          "Old BEP = {{15000 / 20 = 750}} (Profit = £5,000). New BEP = {{18000 / 25 = 720}} (**down 30 stoves**) and New Profit = {{280 * 25 = 7000}} (**up £2,000** — +£5,000 price revenue minus £3,000 extra rent). Picking `900 stoves` models the rent hike alone while ignoring the £5 price increase!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "internal-external-finance",
        question:
          "*EcoFerry PLC* (Paper 2 — 1,400 staff) requires **£60 million** to build electric hybrid ferries lasting 20 years. It holds **£22 million in retained profit** (though pension-fund shareholders expect stable annual dividends), has **low existing debt (low gearing)**, and central-bank **interest rates have just fallen to 3.25%**. Which funding plan demonstrates strongest **AJIM** judgement?",
        options: [
          "Financing the entire £60m ferry fleet with a variable-rate bank overdraft repayable on demand",
          "Using 100% of the £22m retained profit, cancelling dividends and financing £38m via 30-day trade credit",
          "Combining modest retained profit with a low-interest long-term bank loan/mortgage matched to ferry life",
          "Asking the chief executive to fund the £60m hybrid ferry build from personal household savings",
        ],
        answerIndex: 2,
        hints: [
          "Notice the exact case-study clues: **low existing gearing**, **cheap 3.25% interest rates**, **20-year capital assets**, and **dividend-focused PLC shareholders**!",
          "Which route exploits cheap debt safely without wiping out dividends, diluting shares or violating asset-life matching?",
        ],
        explanation:
          "With **low gearing** and **low 3.25% interest rates**, pairing modest retained profit with a **long-term loan/marine mortgage** matches the ferries' 20-year asset life, avoids diluting PLC shareholders and preserves dividends — whereas using an overdraft or 30-day trade credit for £60m ferries creates catastrophic liquidity risk!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "breakeven-calculation",
        question:
          "A craft brewery currently breaks even at **2,000 kegs per month** with **Fixed Costs of £30,000** and **Variable Cost of £25.00 per keg**. If malted-barley inflation pushes Variable Cost up to **£28.00 per keg**, what **new Selling Price per keg** must the brewery charge to keep Break-Even Output unchanged at **2,000 kegs**?",
        options: ["£40.00", "£37.00", "£45.00", "£43.00"],
        answerIndex: 3,
        hints: [
          "To break even at 2,000 kegs with £30,000 Fixed Costs, what **Contribution per keg** is required (`£30,000 ÷ 2,000`)?",
          "Add that required £15.00 Contribution to the **new** £28.00 Variable Cost!",
        ],
        explanation:
          "Required Contribution = {{30000 / 2000 = 15}} (£15.00/keg). With Variable Cost up to £28.00, New Selling Price = {{28 + 15 = 43}} (**£43.00** — passing the £3 cost hike onto the old £40.00 price). Picking `£40.00` gives the old Selling Price, while `£37.00` subtracts £3 instead of adding it!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cash-flow-forecasting",
        question:
          "A seasonal ski-hire firm holds **£40,000** of unpaid corporate-group invoices (due in 60 days) and faces a temporary **£30,000 cash gap** for **1 month** only. Its gross profit margin on rentals is **15%**. Compare:\n- **Debt Factoring**: 12% fee on the £40,000 invoices\n- **Bank Overdraft**: 14% p.a. simple interest on £30,000 for **1 month** (1/12 of a year)\n\nWhy is the agreed bank overdraft decisively superior here?",
        options: [
          "The overdraft costs £4,200 vs £4,800 factoring fee — saving £600 over the single winter month",
          "The overdraft costs just £350 for 1 month vs £4,800 factoring fee — saving £4,450 and protecting margins",
          "Debt factoring is £4,450 cheaper because 12% is lower than the bank overdraft's 14% annual rate",
          "Both options cost £4,800 because short-term finance always charges 12% of outstanding invoices",
        ],
        answerIndex: 1,
        hints: [
          "Factoring fee = `12% × £40,000 = £4,800` (almost wiping out the firm's 15% gross margin!).",
          "1-month Overdraft interest = `£30,000 × 14% × (1/12)` — remember 14% is an *annual* rate!",
        ],
        explanation:
          "1-month overdraft interest = {{30000 * 0.14 / 12 = 350}} (**£350**) vs factoring fee = {{40000 * 0.12 = 4800}} (**£4,800**) — saving **£4,450** and preserving thin 15% margins! Picking `£4,200` forgets to divide the 14% annual interest rate by 12 months!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "costs-revenue-profit",
        question:
          "A bakery has monthly **Fixed Costs of £6,000** and **Variable Cost of £2.00 per loaf**. A trainee manager claims: *'If we double output from 1,500 to 3,000 loaves, our Average Unit Cost will cut exactly in half.'* Why is this claim **mathematically wrong**?",
        options: [
          "Only Fixed Cost per loaf halves (£4 to £2), while £2 Variable Cost stays fixed — so AC falls from £6 to £4, not £3",
          "Doubling loaf production automatically doubles monthly Fixed Costs to £12,000, keeping AC stuck at £6.00",
          "Variable Cost per loaf doubles from £2 to £4 when output rises, pushing Average Unit Cost up to £8.00",
          "Average Unit Cost actually drops by more than half (from £6 to £2) because Fixed Costs fall to £0",
        ],
        answerIndex: 0,
        hints: [
          "Compute Average Cost at 1,500 loaves: `(£6,000 ÷ 1,500) + £2.00 = £4.00 + £2.00 = £6.00`.",
          "Compute Average Cost at 3,000 loaves: `(£6,000 ÷ 3,000) + £2.00 = £2.00 + £2.00 = £4.00` — compare £4.00 against half of £6.00 (£3.00)!",
        ],
        explanation:
          "At 1,500 loaves, AC = {{(6000 / 1500) + 2 = 6.00}} (£6.00). At 3,000 loaves, AC = {{(6000 / 3000) + 2 = 4.00}} (**£4.00**, NOT £3.00) because only **Fixed Cost per unit** halves (`£4 → £2`) while **Variable Cost per unit** stays £2.00. Assuming total Average Cost halves when output doubles is a subtle quantitative trap!",
      },
      {
        id: "sources-cashflow-breakeven-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "internal-external-finance",
        question:
          "A **Paper 1** artisan gelato startup (**6 staff**, **sole trader**) needs **£18,000** to acquire two Italian batch freezers (7-year life) before opening Day 1. Which recommendation would **LOSE marks** on Edexcel 4BS1 for violating legal-structure and startup constraints?",
        options: [
          "Combining the owner's personal savings with a 5-year small-business bank loan backed by a cash-flow forecast",
          "Using Hire Purchase with a 15% deposit so the sole trader owns the batch freezers after 48 monthly payments",
          "Funding the £18,000 using past retained profit and a public share flotation on the London Stock Exchange",
          "Leasing the batch freezers over 5 years so the lessor covers compressor repairs and upfront cash stays liquid",
        ],
        answerIndex: 2,
        hints: [
          "Check BOTH constraints in the stem: **brand-new Day 1 startup** AND **unincorporated sole trader**!",
          "Which choice proposes finance sources that are legally impossible for a sole trader and unavailable on Day 1?",
        ],
        explanation:
          "A brand-new **Day 1 startup** has **£0 retained profit**, and an unincorporated **sole trader** has **no share capital** (and ONLY a **PLC** can float on the London Stock Exchange!). Personal savings + loan, Hire Purchase, and leasing are all valid, horizon-matched Paper 1 sole-trader options.",
      },
    ],
  },
];
