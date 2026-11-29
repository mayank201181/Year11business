import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "accounts-ratios-m1",
    title: "Paper 1: Financial Statements & Core Margins",
    questions: [
      {
        id: "accounts-ratios-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "Which line on a Statement of Comprehensive Income is calculated directly by subtracting **Cost of Sales** from **Revenue**?",
        options: [
          "Gross Profit",
          "Operating Profit",
          "Profit for the Year",
          "Retained Profit",
        ],
        answerIndex: 0,
        hints: [
          "Think about the very first profit subtotal at the top of an Income Statement.",
          "Overhead expenses, interest and tax have NOT been deducted yet.",
        ],
        explanation:
          "**Gross Profit** equals `Revenue − Cost of Sales`. Operating Profit additionally deducts overhead expenses, Profit for the Year deducts finance costs and tax, and Retained Profit also deducts dividends.",
      },
      {
        id: "accounts-ratios-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "A handmade soap maker earns Revenue of £95,000. Essential oils, wax and packaging cost £34,000, while workshop rent, insurance and marketing cost £29,000. What is its **Operating Profit**?",
        options: ["£61,000", "£66,000", "£34,000", "£32,000"],
        answerIndex: 3,
        hints: [
          "First subtract direct Cost of Sales (£34,000) from Revenue (£95,000) to get Gross Profit.",
          "Then subtract overhead Expenses (£29,000) from Gross Profit.",
        ],
        explanation:
          "Gross Profit = £95,000 − £34,000 = £61,000. Subtracting overhead expenses of £29,000 gives **Operating Profit = £32,000**. Choosing £61,000 stops too early at Gross Profit.",
      },
      {
        id: "accounts-ratios-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "For an artisan pizzeria, which of the following would be classified under **Cost of Sales** rather than **Expenses**?",
        options: [
          "Mozzarella cheese and pizza dough ingredients",
          "Annual buildings insurance for the restaurant",
          "Monthly salary of the head-office bookkeeper",
          "Interest paid on a 5-year commercial bank loan",
        ],
        answerIndex: 0,
        hints: [
          "Cost of Sales includes direct inputs physically used up in making each unit sold.",
          "Rent, insurance and admin salaries are overhead expenses; loan interest is a finance cost.",
        ],
        explanation:
          "**Mozzarella cheese and pizza dough** vary directly with each pizza baked and sold, making them **Cost of Sales**. Insurance and bookkeeper salaries are overhead **Expenses**, while loan interest is a **Finance Cost**.",
      },
      {
        id: "accounts-ratios-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "financial-position",
        question:
          "Which item appears under **Non-Current Assets** on a Statement of Financial Position?",
        options: [
          "Trade receivables owed by credit customers within 30 days",
          "Unsold finished hoodies in the warehouse",
          "Refrigerated delivery vans used by the business for 6 years",
          "A 10-year commercial mortgage from a high-street bank",
        ],
        answerIndex: 2,
        hints: [
          "An asset is something the business *owns*; 'Non-Current' means kept for use for more than 12 months.",
          "Mortgages are liabilities, while receivables and stock are Current Assets.",
        ],
        explanation:
          "**Refrigerated delivery vans** are owned by the firm for long-term operational use (> 1 year), making them **Non-Current Assets**. Receivables and unsold hoodies are Current Assets; a mortgage is a Non-Current Liability.",
      },
      {
        id: "accounts-ratios-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "financial-position",
        question:
          "Harbour Books Ltd holds Current Assets of £84,000 and Current Liabilities of £52,000. Its Non-Current Assets are £210,000. What is its **Working Capital (Net Current Assets)**?",
        options: ["£158,000", "£136,000", "£242,000", "£32,000"],
        answerIndex: 3,
        hints: [
          "Working Capital measures short-term day-to-day liquidity only — ignore Non-Current Assets!",
          "Apply `Working Capital = Current Assets − Current Liabilities`.",
        ],
        explanation:
          "**Working Capital** = Current Assets (£84,000) − Current Liabilities (£52,000) = **£32,000**. Non-Current Assets (£210,000) are long-term assets and do not enter Working Capital.",
      },
      {
        id: "accounts-ratios-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "A sports retailer buys tennis rackets for £60 each (Cost of Sales) and sells them for £100 each (Revenue). What are its **Gross Profit Margin** and **Markup** respectively?",
        options: [
          "Gross Profit Margin = 66.67%; Markup = 40%",
          "Gross Profit Margin = 60%; Markup = 40%",
          "Gross Profit Margin = 40%; Markup = 60%",
          "Gross Profit Margin = 40%; Markup = 66.67%",
        ],
        answerIndex: 3,
        hints: [
          "First find Gross Profit per racket: £100 − £60 = £40.",
          "GPM divides £40 by Revenue (£100); Markup divides £40 by Cost of Sales (£60).",
        ],
        explanation:
          "Gross Profit = £40. **Gross Profit Margin** = `(£40 ÷ £100) × 100 = 40%`. **Markup** = `(£40 ÷ £60) × 100 = 66.67%`. Swapping the denominators is the #1 Edexcel 4BS1 finance trap!",
      },
      {
        id: "accounts-ratios-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "Cedar Furniture Ltd generated Revenue of £400,000, Gross Profit of £180,000, and Overhead Expenses of £110,000. What is its **Operating Profit Margin**?",
        options: ["45%", "27.5%", "38.89%", "17.5%"],
        answerIndex: 3,
        hints: [
          "First calculate Operating Profit = Gross Profit (£180,000) − Expenses (£110,000).",
          "Divide Operating Profit by Revenue (£400,000) and multiply by 100.",
        ],
        explanation:
          "Operating Profit = £180,000 − £110,000 = £70,000. **Operating Profit Margin** = `(£70,000 ÷ £400,000) × 100 = 17.5%`. Note that `45%` is the Gross Profit Margin (`£180k ÷ £400k`).",
      },
      {
        id: "accounts-ratios-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "Orbit Robotics Ltd reports Operating Profit of £72,000 on Revenue of £600,000. On its Statement of Financial Position, Total Equity is £320,000 and Non-Current Liabilities are £160,000. What is its **Return on Capital Employed (ROCE)**?",
        options: ["12%", "22.5%", "15%", "45%"],
        answerIndex: 2,
        hints: [
          "Ignore Revenue (£600,000) — dividing Operating Profit by Revenue gives OPM, not ROCE!",
          "Capital Employed = Total Equity (£320,000) + Non-Current Liabilities (£160,000).",
        ],
        explanation:
          "Capital Employed = £320,000 + £160,000 = £480,000. **ROCE** = `(£72,000 ÷ £480,000) × 100 = 15%`. Choosing `12%` mistakenly divides by Revenue instead of Capital Employed.",
      },
      {
        id: "accounts-ratios-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Meadow Garden Centre has Inventory of £54,000, Trade Receivables of £26,000, Cash of £16,000, and Current Liabilities of £60,000. What is its **Acid-Test Ratio**?",
        options: ["1.6 : 1", "1.17 : 1", "0.9 : 1", "0.7 : 1"],
        answerIndex: 3,
        hints: [
          "Notice the question lists Inventory, Receivables and Cash separately rather than Total Current Assets.",
          "Liquid assets exclude Inventory, leaving only Trade Receivables (£26,000) + Cash (£16,000).",
        ],
        explanation:
          "Liquid assets = £26,000 + £16,000 = £42,000 (equivalent to Total Current Assets £96,000 − Inventory £54,000). **Acid-Test Ratio** = `£42,000 ÷ £60,000 = 0.7 : 1`. `1.6 : 1` is the Current Ratio.",
      },
      {
        id: "accounts-ratios-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "How should **Trade Payables** and **Bank Overdraft** be classified on a Statement of Financial Position?",
        options: [
          "Current Assets",
          "Non-Current Liabilities",
          "Equity (Shareholders' Funds)",
          "Current Liabilities",
        ],
        answerIndex: 3,
        hints: [
          "Both represent money the business *owes* to external parties.",
          "Both must normally be repaid within 12 months (or on demand for an overdraft).",
        ],
        explanation:
          "Suppliers (trade payables) expect settlement within 30–90 days and bank overdrafts are repayable on demand within 12 months, so both are **Current Liabilities**.",
      },
      {
        id: "accounts-ratios-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "Coral Swimwear Ltd reports Profit for the Year of £88,000 and pays £30,000 in dividends to shareholders. Where does the remaining **£58,000 of Retained Profit** appear on its Statement of Financial Position?",
        options: [
          "Added to Total Equity (Reserves)",
          "Listed solely under Non-Current Liabilities",
          "Deducted from Non-Current Assets as depreciation",
          "Recorded as Trade Receivables",
        ],
        answerIndex: 0,
        hints: [
          "Retained profit belongs to the company's shareholders and stays invested in the business.",
          "Check the bottom funding section of the Statement of Financial Position.",
        ],
        explanation:
          "Undistributed profit (**Retained Profit** of £58,000) accumulates inside **Total Equity** alongside Share Capital, increasing the net worth of the company.",
      },
      {
        id: "accounts-ratios-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Why is **Inventory** subtracted from Current Assets when calculating the **Acid-Test Ratio**?",
        options: [
          "Inventory legally belongs to suppliers until customers buy it",
          "Inventory is a Non-Current Asset kept for more than five years",
          "Inventory is the least liquid current asset and may not convert quickly into cash at full value",
          "Inventory has already been subtracted inside Trade Payables",
        ],
        answerIndex: 2,
        hints: [
          "Compare cash in the till against boxes of unsold stock sitting in a warehouse.",
          "Can you pay tomorrow's electricity bill directly with unsold boxes if demand dries up?",
        ],
        explanation:
          "**Inventory is the least liquid current asset**: goods can perish, fall out of fashion, or require steep price cuts and weeks of waiting before turning into cash.",
      },
      {
        id: "accounts-ratios-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "Between 2024 and 2025, a bakery chain's **Gross Profit Margin stayed constant at 62%**, while its **Operating Profit Margin fell from 18% to 9%**. Which event best explains this pattern?",
        options: [
          "Wholesale flour and butter prices doubled while menu prices stayed frozen",
          "Corporation tax rates increased by 6 percentage points",
          "High-street shop rents and head-office marketing salaries rose sharply relative to sales",
          "Shareholder dividend payouts were doubled by the board",
        ],
        answerIndex: 2,
        hints: [
          "If flour prices had doubled without menu price rises, GPM itself would have fallen.",
          "What sits *between* Gross Profit and Operating Profit on the Income Statement?",
        ],
        explanation:
          "Because **Expenses (overheads)** sit between Gross Profit and Operating Profit, a stable GPM paired with a tumbling OPM proves **overhead expenses** such as rent and marketing salaries grew faster than revenue. Tax and dividends sit *below* Operating Profit.",
      },
      {
        id: "accounts-ratios-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "A precision engineering firm reports Total Assets of £950,000, Current Liabilities of £150,000, Non-Current Liabilities of £300,000, and Operating Profit of £112,000. What is its **ROCE**?",
        options: ["14%", "11.79%", "8.96%", "22.4%"],
        answerIndex: 0,
        hints: [
          "Use the asset-side identity: `Capital Employed = Total Assets − Current Liabilities`.",
          "Check: Net Assets (Equity) = £950k − £150k − £300k = £500k, so Equity + Non-Current Liabilities also gives £800k!",
        ],
        explanation:
          "Capital Employed = Total Assets (£950,000) − Current Liabilities (£150,000) = **£800,000** (do NOT add £300k Non-Current Liabilities on top of £950k, as £950k already funds them!). **ROCE** = `(£112,000 ÷ £800,000) × 100 = 14%`.",
      },
      {
        id: "accounts-ratios-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "Which action would **immediately increase** a manufacturer's **Current Ratio** without changing its Operating Profit at the moment of the transaction?",
        options: [
          "Paying £25,000 cash to buy raw-material inventory",
          "Collecting £18,000 cash owed by existing Trade Receivables",
          "Purchasing a £40,000 CNC lathe using cash from the company bank account",
          "Refinancing a £60,000 short-term bank overdraft into a 5-year bank loan",
        ],
        answerIndex: 3,
        hints: [
          "Test how each transaction changes Total Current Assets and Total Current Liabilities.",
          "Swapping one Current Asset for another (cash ↔ stock or cash ↔ receivables) leaves Total Current Assets unchanged!",
        ],
        explanation:
          "Replacing a £60,000 **overdraft (Current Liability)** with a **5-year loan (Non-Current Liability)** cuts Current Liabilities while leaving Current Assets untouched, immediately lifting the Current Ratio. Buying a machine for cash *reduces* Current Assets.",
      },
      {
        id: "accounts-ratios-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "A high-street bookshop posts an **Operating Loss of £25,000**, yet sells its freehold building for a one-off £300,000 gain, leaving a healthy **Profit for the Year**. Why does a bank manager focus on **Operating Profit** before approving a 5-year loan?",
        options: [
          "Operating Profit always equals the exact cash balance sitting in the shop's bank account",
          "Operating Profit reflects repeatable earnings from normal trading rather than a non-recurring asset sale",
          "Profit for the Year excludes corporation tax and finance costs on commercial loans",
          "Operating Profit ignores fixed shop rent and staff wages when measuring annual performance",
        ],
        answerIndex: 1,
        hints: [
          "Can the bookshop sell its flagship building every single year to pay off a 5-year loan?",
          "Ask which profit line measures the underlying profitability of normal day-to-day book sales.",
        ],
        explanation:
          "**Operating Profit** measures sustainable profit from core day-to-day trading before one-off property disposals, showing whether the bookshop can reliably service a 5-year loan. A common trap is assuming **Profit for the Year** guarantees repeatable cash inflows or excludes tax — in reality, it sits *after* tax and can be flattered by non-recurring gains.",
      },
      {
        id: "accounts-ratios-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "Beacon Ceramics Ltd reports **Total Equity of £540,000** on its Statement of Financial Position, including **£350,000 of Share Capital** originally invested by founders. What does the remaining **£190,000** represent?",
        options: [
          "Cumulative Retained Profit (Reserves) kept inside the business from prior years' profits",
          "Unpaid Trade Payables owed to clay and glaze wholesalers within the next 60 days",
          "Cash physically held in the pottery studio's bank account on the balance-sheet date",
          "A 10-year commercial bank loan secured against the company's kiln workshop",
        ],
        answerIndex: 0,
        hints: [
          "Recall the two main lines that make up **Total Equity** at the bottom of a Statement of Financial Position.",
          "One line is original Share Capital; what is the second equity line built up over profitable years?",
        ],
        explanation:
          "Total Equity consists of **Share Capital** plus cumulative **Retained Profit (Reserves)** — undistributed profits ploughed back into the firm (`£540,000 − £350,000 = £190,000`). Students often confuse Reserves with **Cash**, forgetting that retained profit is a funding source on the equity side rather than a pile of cash in the bank.",
      },
      {
        id: "accounts-ratios-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "An artisan bakery posts a **Gross Profit Margin of 65%** and an **Operating Profit Margin of 19%**. What does the **46 percentage-point gap** between GPM and OPM reveal?",
        options: [
          "Direct flour, butter and packaging costs absorb 46p of every £1 of bakery sales",
          "Overhead expenses such as rent and wages absorb 46p of every £1 of bakery sales",
          "Corporation tax and bank loan interest absorb 46p of every £1 of bakery sales",
          "Shareholder dividend payouts absorb 46p of every £1 of bakery sales revenue",
        ],
        answerIndex: 1,
        hints: [
          "Check which exact cost line sits *between* Gross Profit and Operating Profit on an Income Statement.",
          "Both GPM and OPM share the same denominator (**Revenue**), so subtracting OPM from GPM isolates that middle line!",
        ],
        explanation:
          "Because `Operating Profit = Gross Profit − Expenses`, the `65% − 19% = 46%` gap shows **overhead expenses** consume **46p of every £1 of revenue**. A classic student error is attributing that gap to **Cost of Sales** (which is actually `100% − 65% = 35p` per £1) or to tax and interest (which sit *below* Operating Profit).",
      },
      {
        id: "accounts-ratios-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-position",
        question:
          "A winter-wear retailer withdraws **£30,000 from its business bank account** to purchase **£30,000 of wool coats** for resale. How does this transaction immediately affect **Working Capital** and the **Acid-Test Ratio**?",
        options: [
          "Both Working Capital and the Acid-Test Ratio fall sharply because £30,000 leaves the bank",
          "Both Working Capital and the Acid-Test Ratio remain unchanged because total Current Assets are constant",
          "Working Capital stays unchanged, while the Acid-Test Ratio falls immediately",
          "Working Capital rises by £30,000, while the Acid-Test Ratio stays unchanged",
        ],
        answerIndex: 2,
        hints: [
          "Cash (−£30,000) and Inventory (+£30,000) are BOTH **Current Assets** — what happens to Total Current Assets?",
          "Now test the Acid-Test numerator (`Current Assets − Inventory`): does swapping Cash for Inventory reduce Liquid Assets?",
        ],
        explanation:
          "Swapping £30,000 of Cash for £30,000 of Inventory leaves **Total Current Assets** and **Working Capital** unchanged, yet **Liquid Assets (`CA − Inventory`) drop by £30,000**, lowering the **Acid-Test Ratio** immediately. Students often mistakenly assume both metrics stay flat or both drop together.",
      },
      {
        id: "accounts-ratios-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "Maple Plastics Ltd earned **Operating Profit of £108,000** and achieved a **ROCE of 12%**. Its Statement of Financial Position lists **Non-Current Liabilities of £260,000**. What is its **Total Equity**?",
        options: ["£900,000", "£640,000", "£1,160,000", "£792,000"],
        answerIndex: 1,
        hints: [
          "First rearrange `ROCE = (Operating Profit ÷ Capital Employed) × 100` to find **Capital Employed** (`£108,000 ÷ 0.12`).",
          "Next use `Capital Employed = Total Equity + Non-Current Liabilities` to isolate Total Equity.",
        ],
        explanation:
          "Capital Employed = `£108,000 ÷ 0.12 = £900,000`. Subtracting Non-Current Liabilities (`£260,000`) gives **Total Equity = £640,000**. Stopping at `£900,000` forgets to remove long-term debt, while `£1,160,000` mistakenly adds Non-Current Liabilities instead of subtracting them.",
      },
    ],
  },
  {
    id: "accounts-ratios-m2",
    title: "Paper 2: Stakeholder Interpretation & Ratio Diagnostics",
    questions: [
      {
        id: "accounts-ratios-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "Which stakeholder group primarily examines **Operating Profit** and **Profit for the Year** to assess whether a Plc can sustain and grow annual **dividend** payments?",
        options: [
          "Local environmental pressure groups",
          "Shareholders and institutional investors",
          "Part-time seasonal warehouse temps",
          "Competitor delivery drivers",
        ],
        answerIndex: 1,
        hints: [
          "Dividends are paid out of Profit for the Year to the legal owners of an incorporated company.",
          "Who owns shares in a Public Limited Company?",
        ],
        explanation:
          "**Shareholders and institutional investors** own shares in the Plc and rely on Profit for the Year to fund both cash dividends and capital growth via retained profit.",
      },
      {
        id: "accounts-ratios-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "liquidity-ratios",
        question:
          "A raw-material supplier offering 60 days **trade credit** to a small clothing factory will be MOST interested in which ratios before extending credit?",
        options: [
          "Current Ratio and Acid-Test Ratio",
          "Markup percentage only",
          "Dividend yield per share",
          "Labour turnover rate",
        ],
        answerIndex: 0,
        hints: [
          "A trade creditor wants reassurance that its invoice will be paid in cash within 60 days.",
          "Which pair of ratios specifically measures short-term debt-paying ability?",
        ],
        explanation:
          "Trade suppliers become **Current Liabilities** (trade payables) and therefore scrutinise **Current and Acid-Test Ratios** to check the buyer has sufficient liquid assets to pay on time.",
      },
      {
        id: "accounts-ratios-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "In an Income Statement extract, **Gross Profit** is £215,000, **Cost of Sales** is £145,000, **Expenses** are £130,000, and **Finance Costs plus Tax** are £19,000. What was the firm's **Revenue**?",
        options: ["£70,000", "£345,000", "£85,000", "£360,000"],
        answerIndex: 3,
        hints: [
          "Since `Gross Profit = Revenue − Cost of Sales`, work upwards from Gross Profit!",
          "Expenses and Finance Costs happen *below* Gross Profit, so they are distractors here.",
        ],
        explanation:
          "Rearranging `Gross Profit = Revenue − Cost of Sales` gives **Revenue** = £215,000 + £145,000 = **£360,000**. Subtracting £145,000 instead of adding gives the trap £70,000.",
      },
      {
        id: "accounts-ratios-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "Pinewood Studios Ltd has Non-Current Assets of £620,000, Current Assets of £180,000, Current Liabilities of £110,000, and Non-Current Liabilities of £240,000. What is its **Total Equity**?",
        options: ["£800,000", "£690,000", "£450,000", "£350,000"],
        answerIndex: 2,
        hints: [
          "Remember the balance sheet identity: `Total Equity = Net Assets = Total Assets − Total Liabilities`.",
          "Total Assets = £620k + £180k = £800k; Total Liabilities = £110k + £240k = £350k.",
        ],
        explanation:
          "Total Assets (£800,000) − Total Liabilities (£350,000) = **£450,000 Net Assets**, which equals **Total Equity** (`£690,000` is Capital Employed before deducting the £240,000 long-term loan).",
      },
      {
        id: "accounts-ratios-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "A coffee roaster purchases green beans and bags for £4.00 per pack and applies a **Markup of 75%**. What is the **Gross Profit Margin** on each pack sold?",
        options: ["75%", "57.14%", "25%", "42.86%"],
        answerIndex: 3,
        hints: [
          "75% Markup on £4.00 cost means Gross Profit = `0.75 × £4.00 = £3.00`, so Selling Price = `£7.00`.",
          "Now calculate Gross Profit Margin = `(Gross Profit ÷ Selling Price) × 100`.",
        ],
        explanation:
          "Gross Profit = 75% of £4.00 = £3.00, making Revenue per pack £4.00 + £3.00 = £7.00. **GPM** = `(£3.00 ÷ £7.00) × 100 = 42.86%`.",
      },
      {
        id: "accounts-ratios-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "Central bank savings interest rates rise from **2% to 6%**, while a retailer's **ROCE falls from 8.5% to 5.2%**. Why will potential investors view this unfavourably?",
        options: [
          "A ROCE of 5.2% means the retailer made an operating loss in pound terms",
          "Investors could now earn a higher 6% return risk-free in a bank deposit than by risking capital in the retailer",
          "Higher bank interest rates automatically reduce the retailer's Gross Profit Margin",
          "A ROCE below 6% makes the business legally insolvent within 30 days",
        ],
        answerIndex: 1,
        hints: [
          "Positive ROCE (5.2%) still means positive Operating Profit, not a loss.",
          "Compare the 5.2% risky business return against the 6.0% risk-free bank deposit return.",
        ],
        explanation:
          "Shareholders demand a risk premium above safe bank savings. Earning **5.2% ROCE** when a **risk-free bank account pays 6%** fails to reward investors for commercial risk.",
      },
      {
        id: "accounts-ratios-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "A tile wholesaler holds Current Assets of £360,000 and Current Liabilities of £80,000, giving a **Current Ratio of 4.5 : 1**. What is the strongest Grade 9 criticism of this ratio?",
        options: [
          "The wholesaler lacks sufficient short-term assets to pay next month's trade payables",
          "Current Liabilities currently exceed Current Assets by a shortfall of £280,000",
          "Too much capital sits unproductively in idle cash or excess stock instead of lifting ROCE",
          "HMRC imposes automatic liquidity fines on companies whose Current Ratio exceeds 2.5 : 1",
        ],
        answerIndex: 2,
        hints: [
          "At 4.5 : 1, the firm has £4.50 of current assets for every £1 of short-term debt — liquidity is certainly NOT too low!",
          "Ask what opportunity cost arises from hoarding £360,000 in warehouse tiles or non-interest cash.",
        ],
        explanation:
          "A Current Ratio of **4.5 : 1** far exceeds the `1.5–2 : 1` guide, indicating **idle working capital** (excessive inventory incurring storage costs or idle cash) that could be invested in productive growth to boost **ROCE**.",
      },
      {
        id: "accounts-ratios-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Why can a national supermarket chain operate safely with an **Acid-Test Ratio of 0.6 : 1**, whereas a bespoke furniture maker at **0.6 : 1** would face severe danger?",
        options: [
          "Supermarkets never hold any Current Liabilities on their balance sheets",
          "Supermarkets turn stock into checkout cash within days while taking 60 days trade credit from suppliers",
          "Supermarkets are exempt from paying employee wages until the end of the financial year",
          "Furniture makers sell exclusively for cash before buying timber",
        ],
        answerIndex: 1,
        hints: [
          "Compare how fast milk and bread turn into cash versus custom oak dining tables.",
          "Also compare customer payment terms (instant card/cash) against supplier payment terms (60-day credit).",
        ],
        explanation:
          "Supermarkets enjoy **rapid stock turnover and instant customer cash inflows** alongside long supplier credit terms, continuously replenishing cash without needing a `1 : 1` Acid-Test buffer.",
      },
      {
        id: "accounts-ratios-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Which practice is an example of **window dressing** a Statement of Financial Position right before the 31 December year-end?",
        options: [
          "Recording annual machinery depreciation according to consistent accounting standards",
          "Delaying routine supplier payments until 2 January and running a brief flash sale to temporarily swell year-end cash",
          "Publishing five-year historical summaries in the annual report",
          "Appointing independent external auditors to check inventory counts",
        ],
        answerIndex: 1,
        hints: [
          "Window dressing means legally flattering the single-day balance-sheet photograph so liquidity looks stronger than normal.",
          "Look for temporary year-end timing tricks.",
        ],
        explanation:
          "Manipulating payment and promotional timing right around 31 December makes the year-end snapshot look artificially cash-rich — classic **window dressing**.",
      },
      {
        id: "accounts-ratios-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "An organic juice brand raises bottle prices by 15% hoping to boost its **Gross Profit Margin**, but total Gross Profit in pounds actually **falls**. What is the most likely reason?",
        options: [
          "Demand was highly price elastic because shoppers easily switched to rival smoothie brands",
          "Overhead head-office rent increased by 10%",
          "Corporation tax rates were raised by the government",
          "Raising selling prices always reduces Gross Profit Margin per unit",
        ],
        answerIndex: 0,
        hints: [
          "Overhead rent and tax do not affect Gross Profit at all.",
          "Think about how quantity demanded responds to a 15% price hike when close substitutes exist.",
        ],
        explanation:
          "When demand is **price elastic**, a 15% price rise causes a **more than 15% slump in quantity sold**, shrinking Total Revenue and total Gross Profit in pounds despite a higher margin per bottle.",
      },
      {
        id: "accounts-ratios-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "Which operational decision is most likely to **increase ROCE** over the coming year, assuming product quality is maintained?",
        options: [
          "Borrowing £500,000 via a long-term loan to buy vacant land that sits unused",
          "Selling an idle, underused warehouse and automating admin workflows to cut overhead expenses",
          "Hoarding £200,000 of extra buffer stock funded by a new 10-year debenture",
          "Issuing £300,000 of new shares and holding the proceeds as idle cash in a current account",
        ],
        answerIndex: 1,
        hints: [
          "Recall `ROCE = (Operating Profit ÷ Capital Employed) × 100`.",
          "Look for an action that lifts Operating Profit AND/OR trims idle Capital Employed.",
        ],
        explanation:
          "Cutting admin overheads **raises Operating Profit** (the numerator), while disposing of idle non-current assets allows long-term capital to be trimmed (**lowering Capital Employed**), lifting **ROCE** from both sides.",
      },
      {
        id: "accounts-ratios-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Which critical business strength is **completely omitted** from numerical ratio analysis of published accounts?",
        options: [
          "Short-term liquidity coverage of Current Liabilities by cash and receivables",
          "Percentage of total sales revenue absorbed directly by variable Cost of Sales",
          "Qualitative strengths such as staff motivation, brand loyalty and R&D pipeline",
          "Long-term bank debt and debentures measured relative to Total Equity reserves",
        ],
        answerIndex: 2,
        hints: [
          "Financial statements only record monetary, historical numbers.",
          "Which option describes non-financial, qualitative drivers of future competitiveness?",
        ],
        explanation:
          "Published accounts record historical monetary figures only; **qualitative factors** like staff morale, customer satisfaction and upcoming innovations never appear directly in ratios.",
      },
      {
        id: "accounts-ratios-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "A gadget retailer has a **Current Ratio of 2.1 : 1** and an **Acid-Test Ratio of 0.5 : 1**. Its Current Liabilities are £200,000. What is the exact value of its **Inventory**?",
        options: ["£420,000", "£100,000", "£320,000", "£220,000"],
        answerIndex: 2,
        hints: [
          "Use Current Ratio `2.1 = Current Assets ÷ £200,000` to find Total Current Assets.",
          "Use Acid-Test Ratio `0.5 = (Current Assets − Inventory) ÷ £200,000` to find Liquid Assets, then take the difference!",
        ],
        explanation:
          "Current Assets = `2.1 × £200,000 = £420,000`. Liquid Assets (`CA − Inventory`) = `0.5 × £200,000 = £100,000`. Therefore **Inventory** = `£420,000 − £100,000 = £320,000`.",
      },
      {
        id: "accounts-ratios-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "income-statement",
        question:
          "On 1 December, a stationery company sells £40,000 of paper on **60 days credit** (the paper originally cost £22,000). How does this sale affect **Gross Profit** and **Cash** in December's accounts?",
        options: [
          "Gross Profit rises by £18,000 in December; Cash does not increase until the customer pays in January/February",
          "Neither Gross Profit nor Cash changes until February",
          "Cash rises by £40,000 immediately; Gross Profit stays unchanged until February",
          "Gross Profit rises by £40,000 and Cash rises by £18,000 in December",
        ],
        answerIndex: 0,
        hints: [
          "Income Statements follow the accruals rule: revenue and cost of sales are recognised when goods are delivered/invoiced.",
          "When does cash actually arrive on a 60-day credit invoice?",
        ],
        explanation:
          "Under accruals accounting, **Gross Profit rises immediately in December by £18,000** (`£40k − £22k`), recorded alongside £40,000 of **Trade Receivables**, while **Cash receives £0** until settlement 60 days later.",
      },
      {
        id: "accounts-ratios-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "Firms Alpha and Beta both operate in retail. Alpha is a **discount grocery chain** (OPM `3.8%`, ROCE `19%`), while Beta is a **bespoke Bond Street watchmaker** (OPM `26%`, ROCE `11%`). Which judgement is financially accurate?",
        options: [
          "Alpha is failing because its 3.8% OPM is far below Beta's 26% OPM",
          "Alpha generates higher return per £1 of long-term capital invested via high asset/stock turnover despite thin margins",
          "Beta must slash watch prices immediately to copy Alpha's 3.8% OPM",
          "OPM and ROCE must always move in the exact same direction across industries",
        ],
        answerIndex: 1,
        hints: [
          "Compare ROCE (`19%` vs `11%`) alongside the two completely different business models.",
          "How can a 3.8% margin supermarket achieve 19% ROCE?",
        ],
        explanation:
          "Alpha turns over enormous sales volume per £1 of Capital Employed, allowing a thin `3.8%` OPM to generate a superior **19% ROCE** — proving ratios must only be benchmarked against **same-industry** business models.",
      },
      {
        id: "accounts-ratios-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "Why does a rival Plc's board of directors carefully study a competitor's published **Statement of Comprehensive Income** each year?",
        options: [
          "To benchmark its own GPM, OPM and cost control and identify pricing or market-share opportunities",
          "To collect corporation tax directly from the competitor's Profit for the Year on behalf of HMRC",
          "To enforce mandatory legal limits on the annual dividend paid to the competitor's shareholders",
          "To inspect the competitor's daily petty-cash till receipts and individual employee wage slips",
        ],
        answerIndex: 0,
        hints: [
          "Think about how a competitor uses public profit margins to evaluate its own strategic position.",
          "Published annual statements never contain private daily till receipts, nor do rivals collect tax.",
        ],
        explanation:
          "Competitors benchmark **GPM, OPM and revenue growth** against rivals to judge cost efficiency and spot pricing or expansion gaps. A common misconception is thinking published statements reveal private transaction details like **daily till receipts** or allow rivals to restrict each other's dividends.",
      },
      {
        id: "accounts-ratios-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "An asset-light software agency posts a **ROCE of 34%**, whereas a regional passenger railway operator posts a **ROCE of 9%**. Why is judging the railway operator as 'badly managed' from this comparison flawed?",
        options: [
          "Software agencies exclude staff salaries and office rent when calculating their Operating Profit",
          "Railway operators are required to add Current Liabilities into their Capital Employed denominator",
          "Software agencies divide Gross Profit rather than Operating Profit by Capital Employed",
          "Railways require massive Non-Current Assets in trains and depots, enlarging Capital Employed compared with software firms",
        ],
        answerIndex: 3,
        hints: [
          "Compare the physical long-term assets needed to run laptops in an office versus locomotives, tracks and stations.",
          "Remember the third ROCE benchmark rule: only compare against **same-industry** rivals!",
        ],
        explanation:
          "Capital-heavy industries like railways carry enormous **Non-Current Assets**, creating a huge **Capital Employed** denominator that naturally yields lower ROCE than asset-light software agencies. Students often fall into the trap of comparing ROCE across completely different sectors instead of benchmarking against **same-industry competitors**.",
      },
      {
        id: "accounts-ratios-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Two competing haulage Plcs operate identical fleets of lorries, yet **Firm A** depreciates lorries over 4 years while **Firm B** depreciates them over 8 years. How does this accounting choice limit cross-firm ratio analysis?",
        options: [
          "Different depreciation policies alter weekly cash inflows received from haulage customers",
          "Shorter depreciation schedules automatically remove Trade Payables from Current Liabilities",
          "Different depreciation policies alter reported Operating Profit and Non-Current Assets, distorting OPM and ROCE comparisons",
          "Different depreciation rules prevent either company from calculating Gross Profit Margin from Revenue",
        ],
        answerIndex: 2,
        hints: [
          "Remember depreciation is an accounting **Expense** (overhead) that also reduces the book value of Non-Current Assets.",
          "Check which ratios depend on Operating Profit and Capital Employed!",
        ],
        explanation:
          "Varying **depreciation and asset-valuation policies** change annual Overhead Expenses (affecting **Operating Profit and OPM**) and Non-Current Asset book values (affecting **Capital Employed and ROCE**), distorting direct comparisons. A frequent trap is assuming depreciation changes **actual cash inflows** — it is a non-cash accounting charge.",
      },
      {
        id: "accounts-ratios-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "A national supermarket lowers everyday shelf prices, reducing its **Operating Profit Margin from 5% to 4%**, yet its total **Operating Profit** in pounds rises from **£40m to £48m**. What must have happened to its **Revenue**?",
        options: [
          "Revenue rose sharply from £800m to £1,200m, outweighing the narrower 4% margin per £1 of sales",
          "Revenue stayed constant at £800m while lower corporation tax boosted Operating Profit by £8m",
          "Revenue fell from £1,000m to £800m because every price cut automatically shrinks total turnover",
          "Revenue grew slightly from £800m to £960m while Operating Profit rose by cutting dividends",
        ],
        answerIndex: 0,
        hints: [
          "Rearrange `OPM = Operating Profit ÷ Revenue` to calculate Revenue in BOTH years: `Revenue = Operating Profit ÷ OPM`!",
          "Compute `£40m ÷ 0.05` for Year 1 and `£48m ÷ 0.04` for Year 2.",
        ],
        explanation:
          "Year 1 Revenue = `£40m ÷ 0.05 = £800m`; Year 2 Revenue = `£48m ÷ 0.04 = £1,200m`. A 50% volume-driven surge in Revenue more than offset the 1 percentage-point margin cut. Students often assume a **lower OPM automatically means falling pound profit**, or mistakenly think **corporation tax or dividends** affect Operating Profit.",
      },
      {
        id: "accounts-ratios-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "A hotel Plc sells its freehold hotel buildings and immediately **leases them back** on a 15-year contract, using the sale proceeds to repay long-term mortgages. Why can **ROCE jump upwards** even though financial risk rises?",
        options: [
          "Annual lease rent is added onto Operating Profit rather than deducted as an overhead expense",
          "Selling buildings eliminates all Current Liabilities and guarantees a 100% Gross Profit Margin",
          "Leasing hotels converts Non-Current Assets into Inventory, boosting the Current Ratio automatically",
          "Repaying long-term mortgages shrinks Capital Employed sharply, while locking the Plc into fixed annual lease obligations",
        ],
        answerIndex: 3,
        hints: [
          "Recall `ROCE = (Operating Profit ÷ Capital Employed) × 100` — what happens to the denominator when long-term mortgages are repaid?",
          "Even if Operating Profit dips slightly from new lease rent, a massive drop in Capital Employed can lift the ratio — but what new recurring commitment exists?",
        ],
        explanation:
          "Using property sale proceeds to pay off long-term mortgages slashes **Capital Employed** (the denominator), causing **ROCE** to jump even as the Plc becomes locked into unavoidable **fixed annual lease rent** during downturns. A tempting trap is thinking **lease rent increases Operating Profit** — rent is an overhead expense that *reduces* it.",
      },
    ],
  },
  {
    id: "accounts-ratios-m3",
    title: "Paper 3: Multi-Step Exam Calculations & 4BS1 Synoptic Traps",
    questions: [
      {
        id: "accounts-ratios-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "On a published Statement of Comprehensive Income, figures printed inside brackets such as **(142)** indicate:",
        options: [
          "Estimated forecast numbers that have not been audited",
          "Amounts to be subtracted (costs, expenses or losses)",
          "Foreign currency figures awaiting conversion",
          "Bonus dividends reserved for directors",
        ],
        answerIndex: 1,
        hints: [
          "Look at Cost of Sales `(200)` right underneath Revenue `500`.",
          "Accounting conventions avoid minus signs that are easy to smudge.",
        ],
        explanation:
          "In accounting tables, parentheses `(142)` denote **negative / subtracted** figures (deductions such as Cost of Sales, Expenses, Finance Costs, Tax or net losses).",
      },
      {
        id: "accounts-ratios-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "financial-position",
        question:
          "Which formula correctly calculates **Net Assets** on a Statement of Financial Position?",
        options: [
          "Total Assets + Total Liabilities",
          "Non-Current Assets − Non-Current Liabilities",
          "Total Assets − Total Liabilities",
          "Current Assets − Inventory",
        ],
        answerIndex: 2,
        hints: [
          "'Net' means after deducting *all* debts (both Current and Non-Current Liabilities) from *all* assets.",
          "Net Assets always balances Total Equity.",
        ],
        explanation:
          "**Net Assets = Total Assets − Total Liabilities** (equivalently `Non-Current Assets + Working Capital − Non-Current Liabilities`), matching **Total Equity**.",
      },
      {
        id: "accounts-ratios-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "Tidal Surfboards Ltd reports Revenue of £320,000 and a **Gross Profit Margin of 35%**. What was its **Cost of Sales**?",
        options: ["£112,000", "£285,000", "£192,000", "£208,000"],
        answerIndex: 3,
        hints: [
          "First find Gross Profit: `35% of £320,000`.",
          "Be careful — the question asks for **Cost of Sales**, NOT Gross Profit (`Revenue − Gross Profit`)!",
        ],
        explanation:
          "Gross Profit = `0.35 × £320,000 = £112,000`. Subtracting from Revenue gives **Cost of Sales** = `£320,000 − £112,000 = £208,000` (`65%` of Revenue). `£112,000` is the Gross Profit trap!",
      },
      {
        id: "accounts-ratios-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "A cycle repair workshop buys spare tyres at £16 each and sells them at £28 each. Calculate its **Markup** to 2 decimal places.",
        options: ["42.86%", "57.14%", "75%", "175%"],
        answerIndex: 2,
        hints: [
          "Gross Profit per tyre = £28 − £16 = £12.",
          "Markup divides Gross Profit (£12) by **Cost of Sales (£16)**, not £28!",
        ],
        explanation:
          "Gross Profit = £12. **Markup** = `(£12 ÷ £16) × 100 = 75%`. (`42.86%` is the Gross Profit Margin `£12 ÷ £28 × 100`, while `175%` forgets to subtract cost first).",
      },
      {
        id: "accounts-ratios-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "Summit Sportswear Plc has Revenue of £1,500,000, Cost of Sales of £840,000, Expenses of £410,000, Finance Costs of £35,000, and Corporation Tax of £53,000. What is its **Profit for the Year**?",
        options: ["£250,000", "£660,000", "£215,000", "£162,000"],
        answerIndex: 3,
        hints: [
          "Walk step-by-step down the ladder: Gross Profit → Operating Profit → Profit for the Year.",
          "Remember to subtract BOTH Finance Costs (£35,000) and Corporation Tax (£53,000) from Operating Profit.",
        ],
        explanation:
          "Gross Profit = £1,500k − £840k = £660k. Operating Profit = £660k − £410k = £250k. **Profit for the Year** = £250k − £35k − £53k = **£162,000**.",
      },
      {
        id: "accounts-ratios-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "Amber Logistics Plc achieved a **ROCE of 16%** last year using **Capital Employed of £750,000**. Its Overhead Expenses were £190,000. What was its **Gross Profit**?",
        options: ["£120,000", "£70,000", "£280,000", "£310,000"],
        answerIndex: 3,
        hints: [
          "First find Operating Profit from `16% = (Operating Profit ÷ £750,000) × 100`.",
          "Then add back Overhead Expenses (£190,000) to reach Gross Profit!",
        ],
        explanation:
          "Operating Profit = `0.16 × £750,000 = £120,000`. Since `Operating Profit = Gross Profit − Expenses`, **Gross Profit** = `£120,000 + £190,000 = £310,000`.",
      },
      {
        id: "accounts-ratios-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Verve Cosmetics Ltd holds Total Current Assets of £210,000 (of which Inventory is £84,000) and Current Liabilities of £140,000. Calculate its **Current Ratio** and **Acid-Test Ratio**.",
        options: [
          "Current Ratio = 1.5 : 1; Acid-Test Ratio = 0.9 : 1",
          "Current Ratio = 1.5 : 1; Acid-Test Ratio = 0.6 : 1",
          "Current Ratio = 0.67 : 1; Acid-Test Ratio = 0.9 : 1",
          "Current Ratio = 2.1 : 1; Acid-Test Ratio = 1.5 : 1",
        ],
        answerIndex: 0,
        hints: [
          "Current Ratio = `£210,000 ÷ £140,000`.",
          "Acid-Test numerator = `£210,000 − £84,000 = £126,000`; divide by `£140,000`.",
        ],
        explanation:
          "**Current Ratio** = `£210,000 ÷ £140,000 = 1.5 : 1`. Liquid Assets = `£210,000 − £84,000 = £126,000`, so **Acid-Test Ratio** = `£126,000 ÷ £140,000 = 0.9 : 1` (`0.6 : 1` divides Inventory itself by £140k!).",
      },
      {
        id: "accounts-ratios-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "If a business has **Current Assets of £65,000** and **Current Liabilities of £92,000**, what is its **Working Capital** and what immediate risk does it face?",
        options: [
          "Working Capital = £27,000; risk of paying excess corporation tax",
          "Working Capital = −£27,000; risk of cash-flow insolvency if trade payables or overdrafts are called in",
          "Working Capital = £157,000; risk of holding idle cash",
          "Working Capital = −£27,000; automatic increase in Gross Profit Margin",
        ],
        answerIndex: 1,
        hints: [
          "Compute `£65,000 − £92,000` keeping careful track of the negative sign.",
          "What happens if short-term creditors demand £92,000 when total short-term assets are only £65,000?",
        ],
        explanation:
          "Working Capital = `£65,000 − £92,000 = −£27,000` (net current liabilities). Unless the firm has ultra-fast cash turnover, it risks **illiquidity / insolvency** if creditors press for immediate payment.",
      },
      {
        id: "accounts-ratios-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "In November 2025, a solar-panel manufacturer takes out a **£2 million 10-year bank loan** to build a second factory that will not open until late 2026. What is the most likely effect on its **2025 year-end ROCE**?",
        options: [
          "ROCE jumps higher in 2025 because the £2m long-term bank loan is recorded as Revenue",
          "ROCE dips in 2025 as Capital Employed rises by £2m before the new factory earns Operating Profit",
          "ROCE stays completely unaffected because 10-year bank loans are classified as Current Liabilities",
          "ROCE doubles in 2025 because annual loan Finance Costs are added directly onto Operating Profit",
        ],
        answerIndex: 1,
        hints: [
          "A 10-year loan is a **Non-Current Liability**, so it enters Capital Employed on day 1.",
          "Has the unfinished factory produced any extra Operating Profit yet in 2025?",
        ],
        explanation:
          "The £2m Non-Current Liability swells **Capital Employed** (the denominator) immediately at year-end 2025 while contributing £0 to 2025 **Operating Profit** (the numerator), temporarily depressing **ROCE**.",
      },
      {
        id: "accounts-ratios-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "Which strategy would improve a clothing retailer's **Operating Profit Margin** WITHOUT changing its **Gross Profit Margin**?",
        options: [
          "Switching to a lower-cost overseas fabric factory",
          "Raising dress selling prices by 10% across all stores",
          "Renegotiating store leases and cutting head-office utility bills",
          "Reducing corporation tax rates through government R&D credits",
        ],
        answerIndex: 2,
        hints: [
          "Fabric costs and selling prices change Gross Profit Margin as well as OPM.",
          "Tax sits *below* Operating Profit, so it changes neither GPM nor OPM!",
        ],
        explanation:
          "Store rent and head-office utilities are **Overhead Expenses** deducted *after* Gross Profit, so cutting them leaves **GPM unchanged** while raising **Operating Profit and OPM**.",
      },
      {
        id: "accounts-ratios-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "Why might employees and trade unions examine a large Plc's **Statement of Comprehensive Income** before annual pay negotiations?",
        options: [
          "To verify that strong Operating Profit and rising OPM make a real-terms wage rise affordable",
          "To calculate the exact personal VAT refund owed to employees on household shopping",
          "To check whether Trade Receivables currently exceed Non-Current Assets on the balance sheet",
          "To set the central bank's national base interest rate for upcoming commercial mortgages",
        ],
        answerIndex: 0,
        hints: [
          "Think about how a trade union builds a persuasive case for higher wages.",
          "If Operating Profit surged by 35%, can management credibly claim they cannot afford a pay rise?",
        ],
        explanation:
          "Employees and unions use strong **Operating Profit / Profit for the Year** figures as evidence that the business can afford higher wages or bonuses without threatening survival.",
      },
      {
        id: "accounts-ratios-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "A gourmet chocolate firm has Revenue of £600,000, **Operating Profit Margin of 14%**, and Overhead Expenses of £156,000. What is its **Gross Profit Margin**?",
        options: ["26%", "12%", "35%", "40%"],
        answerIndex: 3,
        hints: [
          "Calculate Operating Profit first: `14% of £600,000`.",
          "Add Overhead Expenses (£156,000) to Operating Profit to recover Gross Profit, then divide by £600,000!",
        ],
        explanation:
          "Operating Profit = `0.14 × £600,000 = £84,000`. Gross Profit = `£84,000 + £156,000 = £240,000`. **Gross Profit Margin** = `(£240,000 ÷ £600,000) × 100 = 40%`.",
      },
      {
        id: "accounts-ratios-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-position",
        question:
          "A Pound Sterling **depreciation** (WPIDEC) hits a UK bike assembler that **imports** carbon frames from Taiwan and sells exclusively to UK cyclists at fixed prices. Which immediate ratio impact is most likely?",
        options: [
          "Imported Cost of Sales rises in £, squeezing both Gross Profit Margin and Operating Profit Margin",
          "Imported Cost of Sales falls in £, boosting Gross Profit Margin",
          "Non-Current Liabilities double overnight while Gross Profit Margin rises",
          "Gross Profit Margin stays unchanged because imports are overhead expenses",
        ],
        answerIndex: 0,
        hints: [
          "Under WPIDEC (Weak Pound Imports Dearer Exports Cheaper), Taiwanese frames cost MORE in £.",
          "Bicycle frames are direct **Cost of Sales**, and UK selling prices are fixed.",
        ],
        explanation:
          "A weaker pound makes **imported components dearer**, inflating **Cost of Sales** while fixed UK prices cap Revenue — directly compressing **Gross Profit Margin** and flowing down into a lower **Operating Profit Margin**.",
      },
      {
        id: "accounts-ratios-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "Adopting **Just-in-Time (JIT)** lean stock management (slashing warehouse inventory while keeping cash and payables steady) has what effect on the gap between a firm's **Current Ratio** and **Acid-Test Ratio**?",
        options: [
          "The Acid-Test Ratio becomes numerically larger than the Current Ratio",
          "The gap between the Current Ratio and Acid-Test Ratio narrows towards zero",
          "Both ratios fall to zero even when the firm holds plenty of cash",
          "The gap widens dramatically because JIT multiplies warehouse stock",
        ],
        answerIndex: 1,
        hints: [
          "Write the difference between the two ratios: `Current Ratio − Acid-Test Ratio = Inventory ÷ Current Liabilities`.",
          "What happens to `Inventory ÷ Current Liabilities` as Inventory shrinks close to £0 under JIT?",
        ],
        explanation:
          "Because the mathematical difference between the two ratios is `Inventory ÷ Current Liabilities`, slashing Inventory towards zero under **JIT** brings the **Current Ratio and Acid-Test Ratio very close together**.",
      },
      {
        id: "accounts-ratios-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "In an Edexcel 4BS1 **12-mark 'Evaluate'** question comparing two acquisition targets using two years of financial extracts, what separates a **Level 3 Grade 9** response from a mid-band answer?",
        options: [
          "Defining Revenue, Assets and Liabilities at length in the opening paragraph without calculating any ratios",
          "Computing ROCE, profitability and liquidity ratios in market context and weighing non-financial/window-dressing limits before judging",
          "Listing six generic textbook ratio formulas in bullet points without mentioning either target business by name",
          "Selecting whichever target reports the highest total Revenue in pounds while ignoring debt and liabilities completely",
        ],
        answerIndex: 1,
        hints: [
          "Edexcel 12-mark mark schemes reward integrated AO2 (context), AO3 (analytical chains using calculated ratios) and AO4 (balanced evaluation + 'it depends' judgement).",
          "Definitions alone earn zero AO4 evaluation marks.",
        ],
        explanation:
          "Top-band **Grade 9 12-mark evaluation** integrates calculated profitability/ROCE and liquidity ratios in context, contrasts the two firms' operational models, critiques historical/window-dressing blind spots, and delivers a decisive **AJIM** judgement.",
      },
      {
        id: "accounts-ratios-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "Ridgeway Printers Ltd prints and sells **4,500 photobooks at £24 each**. Paper, ink and binding cost **£9 per book**. Studio rent and admin salaries total **£42,000**, while loan interest is **£4,500** and corporation tax is **£5,000**. What is its **Profit for the Year**?",
        options: ["£25,500", "£67,500", "£16,000", "£21,000"],
        answerIndex: 2,
        hints: [
          "Calculate total Revenue (`4,500 × £24`) and total Cost of Sales (`4,500 × £9`) first.",
          "Walk all the way down the Income Statement: subtract Expenses (£42,000), then subtract BOTH interest (£4,500) and tax (£5,000).",
        ],
        explanation:
          "Revenue = `4,500 × £24 = £108,000`; Cost of Sales = `4,500 × £9 = £40,500`; Gross Profit = `£67,500`; Operating Profit = `£67,500 − £42,000 = £25,500`. Deducting interest (`£4,500`) and tax (`£5,000`) gives **Profit for the Year = £16,000**. Stopping at `£25,500` forgets finance costs and tax, while `£21,000` omits corporation tax.",
      },
      {
        id: "accounts-ratios-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "Solent Marine Ltd holds **Non-Current Assets of £740,000**, **Current Assets of £190,000**, and **Current Liabilities of £110,000**. Its **Share Capital** is £380,000 and **Retained Profit Reserves** are £160,000. What are its **Non-Current Liabilities**?",
        options: ["£280,000", "£390,000", "£500,000", "£170,000"],
        answerIndex: 0,
        hints: [
          "Find Total Assets (`£740k + £190k`) and Total Equity (`£380k + £160k`).",
          "Since `Total Assets − Total Liabilities = Total Equity`, find Total Liabilities first, then subtract Current Liabilities (`£110k`)!",
        ],
        explanation:
          "Total Assets = `£930,000` and Total Equity = `£540,000`, so Total Liabilities = `£930,000 − £540,000 = £390,000`. Subtracting Current Liabilities (`£110,000`) leaves **Non-Current Liabilities = £280,000**. Choosing `£390,000` stops at Total Liabilities without removing short-term debts, while `£500,000` adds Current Liabilities instead of subtracting.",
      },
      {
        id: "accounts-ratios-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "A furniture Ltd takes out a **£100,000 five-year bank loan at 7% annual interest** and immediately uses the cash to settle **£100,000 of interest-free Trade Payables**. What is the financial impact on its **liquidity ratios** and future **Profit for the Year**?",
        options: [
          "Both liquidity ratios fall immediately as Non-Current Liabilities rise, while Gross Profit falls",
          "The Acid-Test Ratio stays unchanged because Cash did not rise, while Operating Profit increases",
          "The Current Ratio rises while the Acid-Test Ratio falls because Inventory changes automatically",
          "Both liquidity ratios rise immediately as Current Liabilities fall, while new Finance Costs reduce future Profit for the Year",
        ],
        answerIndex: 3,
        hints: [
          "Moving £100,000 out of Trade Payables (**Current Liabilities**) into a 5-year loan (**Non-Current Liabilities**) shrinks the denominator of BOTH liquidity ratios!",
          "Next check the Income Statement: how does paying 7% annual loan interest affect Profit for the Year?",
        ],
        explanation:
          "Paying off £100,000 of **Current Liabilities** with a 5-year **Non-Current Liability** reduces the denominator of both the Current and Acid-Test Ratios, lifting liquidity immediately; however, £7,000/year in new **Finance Costs** reduces future **Profit for the Year**. A common trap is assuming liquidity only improves when Cash increases.",
      },
      {
        id: "accounts-ratios-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "A lighting retailer buys desk lamps at **£32 each** and sets its selling price using a **Markup of 87.5%**. Its supplier then increases the wholesale cost to **£36 per lamp**, while the retailer keeps its selling price fixed. What is the retailer's **new Gross Profit Margin**?",
        options: ["66.67%", "46.67%", "40%", "60%"],
        answerIndex: 2,
        hints: [
          "First find the fixed selling price: `£32 + (87.5% of £32) = £32 × 1.875`.",
          "With the new cost of £36, calculate new Gross Profit (`Selling Price − £36`) and divide by Selling Price!",
        ],
        explanation:
          "Original Selling Price = `£32 × 1.875 = £60`. After the supplier hike to £36, new Gross Profit = `£60 − £36 = £24`, giving **new GPM** = `(£24 ÷ £60) × 100 = 40%`. Choosing `66.67%` mistakenly calculates the new **Markup** (`£24 ÷ £36 × 100`), while `46.67%` is the old GPM before costs rose.",
      },
      {
        id: "accounts-ratios-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "Forge Metalworks Ltd holds **Current Assets of £180,000** (including **Inventory of £90,000**) and **Current Liabilities of £150,000**. It sells an idle stamping press (Non-Current Asset) for **£45,000 cash**. What are its **new Current Ratio** and **new Acid-Test Ratio**?",
        options: [
          "Current Ratio = 1.5 : 1; Acid-Test Ratio = 0.9 : 1",
          "Current Ratio = 1.2 : 1; Acid-Test Ratio = 0.6 : 1",
          "Current Ratio = 1.5 : 1; Acid-Test Ratio = 0.6 : 1",
          "Current Ratio = 1.2 : 1; Acid-Test Ratio = 0.9 : 1",
        ],
        answerIndex: 0,
        hints: [
          "Receiving £45,000 cash increases **both** Total Current Assets and Liquid Assets (`CA − Inventory`) by £45,000.",
          "Divide new Current Assets (`£225,000`) and new Liquid Assets (`£135,000`) by unchanged Current Liabilities (`£150,000`).",
        ],
        explanation:
          "Cash rises by £45,000, lifting Current Assets to `£225,000` (**Current Ratio** = `£225k ÷ £150k = 1.5 : 1`) and Liquid Assets to `£225k − £90k = £135,000` (**Acid-Test Ratio** = `£135k ÷ £150k = 0.9 : 1`). Picking `1.2 : 1` and `0.6 : 1` reports the old ratios before the surplus machine was converted into cash.",
      },
    ],
  },
  {
    id: "accounts-ratios-m4",
    title: "MCQ Paper 4 — Financial Statements, Equity & Profit Appropriation",
    questions: [
      {
        id: "accounts-ratios-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "How does the timeframe measured by a **Statement of Comprehensive Income** differ from a **Statement of Financial Position**?",
        options: [
          "Both statements measure total sales revenue earned on one single date at year-end",
          "An Income Statement is a snapshot on one date, whereas a Financial Position statement spans 12 months",
          "An Income Statement records trading performance over a period, whereas a Financial Position statement is a snapshot on one date",
          "An Income Statement covers five years of cash flows, whereas a Financial Position statement covers one month",
        ],
        answerIndex: 2,
        hints: [
          "Think of the study-guide analogy: which statement acts like a *video recording* and which acts like a *freeze-frame photograph*?",
          "Look at the heading of each table: 'for the year ended 31 Dec' versus 'as at 31 Dec'.",
        ],
        explanation:
          "A **Statement of Comprehensive Income** tracks trading flows over an entire period (usually 12 months, like a video), whereas a **Statement of Financial Position** freezes assets, liabilities and equity on a single date (like a photograph). Students frequently reverse the two timeframes under exam pressure.",
      },
      {
        id: "accounts-ratios-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "financial-position",
        question:
          "A pharmaceutical Plc holds **drug patents valid for 12 years** alongside **£45m of finished vaccines** awaiting next month's hospital dispatch. How should these two items be classified respectively?",
        options: [
          "Patents = Non-Current Assets; finished vaccines = Current Assets (Inventory)",
          "Patents = Current Assets; finished vaccines = Non-Current Assets (Property)",
          "Patents = Total Equity (Reserves); finished vaccines = Current Liabilities",
          "Patents = Non-Current Liabilities; finished vaccines = Current Assets (Cash)",
        ],
        answerIndex: 0,
        hints: [
          "Apply the 12-month ownership test to each item separately: kept > 1 year versus sold < 1 year.",
          "Both items are *owned* by the business (assets), so eliminate Liabilities and Equity immediately.",
        ],
        explanation:
          "Multi-year **drug patents** provide long-term operational value (> 12 months) as **Non-Current Assets**, whereas **finished vaccines** ready for next month's sale are **Current Assets (Inventory)**. A common trap is assuming only physical buildings or machinery count as Non-Current Assets, overlooking long-term patents.",
      },
      {
        id: "accounts-ratios-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "For a denim jeans manufacturer, which cost should be recorded under **Expenses (Overheads)** rather than **Cost of Sales**?",
        options: [
          "Rolls of indigo denim cloth cut into trouser legs on the factory floor",
          "Metal zips, brass rivets and stitched leather waist patches per pair",
          "Direct factory machinist wages paid per pair of jeans sewn for sale",
          "Annual digital marketing adverts and head-office receptionist pay",
        ],
        answerIndex: 3,
        hints: [
          "Ask which cost stays running even if the factory produces zero extra pairs of jeans this week.",
          "Fabric, zips and direct assembly labour vary directly with output, making them Cost of Sales.",
        ],
        explanation:
          "**Digital marketing adverts and head-office receptionist pay** are indirect running overheads (**Expenses**) not physically built into each pair of jeans. Students often misclassify **direct factory machinist labour** as an overhead when it actually belongs inside **Cost of Sales**.",
      },
      {
        id: "accounts-ratios-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "financial-position",
        question:
          "Which pair of items belongs strictly under **Non-Current Liabilities** on a Statement of Financial Position?",
        options: [
          "Trade payables and a short-term bank overdraft",
          "A 15-year commercial mortgage and 8-year company debentures",
          "Ordinary share capital and cumulative retained profit reserves",
          "Freehold factory premises and automated packaging machinery",
        ],
        answerIndex: 1,
        hints: [
          "A liability is a debt owed to external parties; 'Non-Current' means due for repayment in MORE than 12 months.",
          "Eliminate Equity items (share capital/reserves) and short-term debts due within one year.",
        ],
        explanation:
          "Both a **15-year mortgage** and **8-year debentures** are external debts repayable over more than 12 months (**Non-Current Liabilities**). A frequent mistake is selecting **Trade payables and bank overdraft**, which are due within 12 months and therefore **Current Liabilities**.",
      },
      {
        id: "accounts-ratios-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "income-statement",
        question:
          "On a Statement of Comprehensive Income, **Finance Costs** (net loan interest) and **Taxation** are deducted directly from which subtotal to calculate **Profit for the Year**?",
        options: [
          "Operating Profit",
          "Gross Profit",
          "Total Revenue",
          "Retained Profit",
        ],
        answerIndex: 0,
        hints: [
          "Walk down the Edexcel ladder: `Revenue → Gross Profit → Operating Profit → Profit for the Year`.",
          "Overhead Expenses have already been subtracted before Finance Costs and Taxation appear.",
        ],
        explanation:
          "**Profit for the Year = Operating Profit − Finance Costs − Taxation**. Deducting interest and tax from **Gross Profit** skips overhead expenses completely, whereas **Retained Profit** sits *below* Profit for the Year after dividends are paid.",
      },
      {
        id: "accounts-ratios-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "Pennine Honey Ltd sells **18,000 jars** of wildflower honey at **£5.50 each**. Glass jars, labels and raw honey cost **£38,000**, while delivery van leases and marketing cost **£24,000**. What is its **Gross Profit**?",
        options: ["£37,000", "£99,000", "£61,000", "£75,000"],
        answerIndex: 2,
        hints: [
          "First compute Revenue using `Selling Price × Quantity Sold` (`18,000 × £5.50`).",
          "Gross Profit subtracts direct Cost of Sales (£38,000) ONLY — ignore van leases and marketing (£24,000)!",
        ],
        explanation:
          "Revenue = `18,000 × £5.50 = £99,000`. Subtracting direct Cost of Sales (`£38,000`) gives **Gross Profit = £61,000**. Choosing `£37,000` goes one step too far by subtracting overhead expenses (`£24,000`), which gives Operating Profit instead.",
      },
      {
        id: "accounts-ratios-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "Meridian Glass Ltd earned **Operating Profit of £142,000**, paid **Finance Costs of £17,000** and **Corporation Tax of £23,000**, and ploughed **£64,000 into Retained Profit**. How much was distributed to shareholders as **Dividends**?",
        options: ["£78,000", "£102,000", "£55,000", "£38,000"],
        answerIndex: 3,
        hints: [
          "First find Profit for the Year: `£142,000 − £17,000 − £23,000`.",
          "Since `Profit for the Year = Dividends + Retained Profit`, subtract £64,000 from Profit for the Year.",
        ],
        explanation:
          "Profit for the Year = `£142,000 − £17,000 − £23,000 = £102,000`. Subtracting Retained Profit (`£64,000`) gives **Dividends = £38,000**. Choosing `£78,000` mistakenly subtracts £64,000 directly from Operating Profit before deducting interest and tax.",
      },
      {
        id: "accounts-ratios-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "Why must **Net Assets** ALWAYS equal **Total Equity** on a correctly constructed Statement of Financial Position?",
        options: [
          "Company law forces every profitable firm to hold Cash equal to its original Share Capital",
          "Double-entry bookkeeping records every transaction on both sides — where funds came from and what assets they are held as",
          "External auditors adjust Inventory upwards each December until Current Assets equal Current Liabilities",
          "Shareholders must donate extra personal cash whenever Non-Current Assets depreciate",
        ],
        answerIndex: 1,
        hints: [
          "Think about the accounting identity: every pound of assets owned had to be funded either by debt (Liabilities) or owners (Equity).",
          "Recall the bookkeeping principle that keeps both halves of the balance sheet equal at all times.",
        ],
        explanation:
          "Under **double-entry bookkeeping**, every transaction has two equal sides — tracking both the funding source (Equity or Liabilities) and how those funds are held (Assets) — guaranteeing `Total Assets − Total Liabilities = Total Equity`. It is NOT caused by artificial auditor adjustments or matching Cash to Share Capital.",
      },
      {
        id: "accounts-ratios-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "Alder Precision Ltd holds **Non-Current Assets £510,000**, **Inventory £55,000**, **Trade Receivables £40,000**, **Cash £25,000**, **Trade Payables £50,000**, **Bank Overdraft £20,000**, and a **6-year Bank Loan £180,000**. What is its **Capital Employed**?",
        options: ["£380,000", "£630,000", "£560,000", "£740,000"],
        answerIndex: 2,
        hints: [
          "Sum Total Assets (`£510k + £55k + £40k + £25k`) and sum Current Liabilities (`£50k + £20k`).",
          "Apply `Capital Employed = Total Assets − Current Liabilities` (do NOT subtract the 6-year Bank Loan!).",
        ],
        explanation:
          "Current Assets = `£120,000`, giving Total Assets = `£630,000`. Current Liabilities = `£50k + £20k = £70,000`. Thus **Capital Employed** = `£630,000 − £70,000 = £560,000` (check: Equity `£380k` + 6-year Loan `£180k` = `£560k`). Selecting `£380,000` mistakenly subtracts the long-term loan to give Net Assets instead.",
      },
      {
        id: "accounts-ratios-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "A timber merchant delivers **£14,000 of oak floorboards** to a flooring contractor on **30 days trade credit**. How is this unpaid £14,000 invoice recorded on the **timber merchant's** Statement of Financial Position?",
        options: [
          "Under Current Assets as Trade Receivables",
          "Under Current Liabilities as Trade Payables",
          "Under Non-Current Assets as Inventory",
          "Under Total Equity as Retained Profit",
        ],
        answerIndex: 0,
        hints: [
          "Check whose balance sheet the question asks about: the **timber merchant** is the *seller* waiting to receive money!",
          "Will the merchant receive cash within 12 months, or pay cash out?",
        ],
        explanation:
          "Because the flooring contractor owes £14,000 *to* the timber merchant within 30 days, it is recorded on the merchant's balance sheet as **Trade Receivables (Current Asset)**. Choosing **Trade Payables** reverses perspective — it is only a Trade Payable on the *contractor's* balance sheet!",
      },
      {
        id: "accounts-ratios-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "A craft cider brewer earned **Revenue of £310,000** with **Cost of Sales of £125,000**. Its **Finance Costs** were £12,000, **Corporation Tax** was £14,000, and **Profit for the Year** was **£49,000**. What were its **Overhead Expenses**?",
        options: ["£136,000", "£110,000", "£75,000", "£162,000"],
        answerIndex: 1,
        hints: [
          "Find Gross Profit from the top (`£310k − £125k`) AND Operating Profit from the bottom (`£49k + £12k + £14k`).",
          "Overhead Expenses equal the exact difference between Gross Profit and Operating Profit!",
        ],
        explanation:
          "Gross Profit = `£310k − £125k = £185,000`. Working upwards from Profit for the Year, Operating Profit = `£49k + £12k + £14k = £75,000`. Therefore **Overhead Expenses** = `£185,000 − £75,000 = £110,000`. Picking `£136,000` forgets to add back Finance Costs and Tax first.",
      },
      {
        id: "accounts-ratios-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "A profitable courier Ltd reports **Profit for the Year of £110,000**, yet its cash balance drops by **£85,000** during the same year. Which event best explains how Profit can be strong while Cash falls?",
        options: [
          "Paying driver salaries reduces Cash twice without appearing on the Statement of Comprehensive Income",
          "Issuing new ordinary shares to investors immediately deducts cash from the company bank account",
          "Recording higher direct fuel Cost of Sales automatically adds cash into the business bank account",
          "Buying £160,000 of electric vans outright in cash drains the bank immediately without deducting £160,000 in full from profit",
        ],
        answerIndex: 3,
        hints: [
          "Remember **Profit ≠ Cash**: capital purchases of Non-Current Assets hit the bank account in full on day 1.",
          "Does the full £160,000 purchase price of electric vans get subtracted as one year's Expense on the Income Statement?",
        ],
        explanation:
          "Purchasing **Non-Current Assets** (electric vans) for £160,000 cash drains the bank account immediately, whereas only annual depreciation appears in Expenses — explaining why a profitable business can lose cash. Students often forget capital expenditure and mistakenly assume **wages** omit the Income Statement.",
      },
      {
        id: "accounts-ratios-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "Why is maintaining healthy positive **Working Capital** vital to a small manufacturing firm?",
        options: [
          "It funds everyday purchases of raw materials, wages and utilities while waiting for credit customers to pay",
          "It guarantees the manufacturer never has to pay corporation tax on its annual Operating Profit",
          "It eliminates the need to invest in any Non-Current Assets such as factory buildings or machinery",
          "It automatically raises the firm's Gross Profit Margin on every finished unit sold",
        ],
        answerIndex: 0,
        hints: [
          "Recall what **Working Capital** (`Current Assets − Current Liabilities`) actually finances during the weekly cash cycle.",
          "It protects day-to-day liquidity, NOT tax exemptions or gross margins.",
        ],
        explanation:
          "Positive **Working Capital** provides the day-to-day liquidity cushion needed to buy stock and pay wages, rent and suppliers while credit customers settle invoices. A common misconception is linking Working Capital directly to **Gross Profit Margin** or **tax exemptions**.",
      },
      {
        id: "accounts-ratios-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "In Edexcel 4BS1, how do the statutory financial reporting requirements of a large **Public Limited Company (Plc)** differ from an unincorporated **sole trader**?",
        options: [
          "A sole trader must publish audited accounts on the stock exchange, whereas a Plc keeps accounts private",
          "Only unincorporated sole traders are permitted to calculate Gross Profit and Operating Profit",
          "A Plc must publish audited statutory financial statements for shareholders and the public, whereas a sole trader keeps accounts private",
          "A Plc is legally barred from retaining profits in Reserves and must pay 100% as dividends",
        ],
        answerIndex: 2,
        hints: [
          "Contrast Paper 1 unincorporated micro-firms against Paper 2 stock-market listed Plcs (>250 staff).",
          "Who needs transparent, audited public accounts to decide whether to buy or hold listed shares?",
        ],
        explanation:
          "Because a **Plc** sells shares publicly to institutional investors, it must publish **audited statutory financial statements**, whereas a **sole trader** has no obligation to disclose accounts to the public or competitors. Plcs certainly retain profits in Reserves for growth.",
      },
      {
        id: "accounts-ratios-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "financial-position",
        question:
          "A growing tech Ltd issues **£250,000 of new ordinary shares** to a private investor in exchange for cash. How does this immediately affect its **Statement of Financial Position**?",
        options: [
          "Non-Current Liabilities rise by £250,000 while Total Equity remains completely unchanged",
          "Cash (Current Assets) rises by £250,000 and Share Capital (Total Equity) rises by £250,000",
          "Cash rises by £250,000 and Current Liabilities rise by £250,000, leaving Net Assets unchanged",
          "Operating Profit rises by £250,000 while Share Capital falls by £250,000",
        ],
        answerIndex: 1,
        hints: [
          "Selling shares brings cash into the business AND increases the owners' equity stake — is share capital a debt that must be repaid?",
          "Check both halves of the balance sheet: Assets (+£250k Cash) and Equity (+£250k Share Capital).",
        ],
        explanation:
          "Issuing new shares raises **Cash (Current Assets)** by £250,000 and **Share Capital (Total Equity)** by £250,000, lifting Net Assets by £250,000. A classic trap is treating share capital as a **Liability** or recording share proceeds as **Operating Profit** on the Income Statement.",
      },
      {
        id: "accounts-ratios-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-position",
        question:
          "At the start of 2025, Crest Robotics Ltd had **Share Capital of £200,000** and **Retained Profit Reserves of £140,000**. During 2025 it issued **£60,000 of new shares**, earned **Profit for the Year of £95,000**, and paid **£35,000 in dividends**. What is its **Closing Total Equity**?",
        options: ["£400,000", "£495,000", "£435,000", "£460,000"],
        answerIndex: 3,
        hints: [
          "Start with Opening Total Equity (`£200k + £140k = £340k`), then add the new Share Capital (`£60k`).",
          "Remember only **Retained Profit** (`Profit for the Year − Dividends`) stays inside Equity — do NOT add the full £95,000!",
        ],
        explanation:
          "Opening Equity = `£340,000`. Adding £60,000 of new shares gives `£400,000`, and adding 2025 Retained Profit (`£95,000 − £35,000 = £60,000`) gives **Closing Total Equity = £460,000**. Choosing `£495,000` forgets to deduct the £35,000 dividend paid out to shareholders.",
      },
      {
        id: "accounts-ratios-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "income-statement",
        question:
          "Quarry Aggregates Plc reports **Gross Profit of £620,000**, **Overhead Expenses of £490,000**, **Finance Costs of £155,000**, and **Corporation Tax of £0**. What does this statement reveal?",
        options: [
          "Direct quarrying Cost of Sales exceeded Revenue, creating a £130,000 Gross Loss on trading",
          "Operations earned +£130,000 Operating Profit, but heavy interest caused a £25,000 Loss for the Year",
          "Overhead expenses completely wiped out Gross Profit before bank loan interest was even deducted",
          "The company must still pay £130,000 in mandatory dividends despite making an overall net loss",
        ],
        answerIndex: 1,
        hints: [
          "Compute Operating Profit first (`£620k − £490k`), then subtract Finance Costs (`£155k`).",
          "Notice that the business is profitable at the *operating* level before turning negative at the bottom line!",
        ],
        explanation:
          "Operating Profit = `£620k − £490k = +£130,000`, showing profitable day-to-day quarrying, yet £155,000 of **Finance Costs** tips the bottom line into a **−£25,000 Loss for the Year**. Students often misread a net loss as proving **overheads** or **direct costs** caused the deficit.",
      },
      {
        id: "accounts-ratios-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-position",
        question:
          "Aurora Solar Plc reports **Total Assets of £4.6m**, **Current Liabilities of £0.8m**, and **Non-Current Liabilities of £1.5m**. What are its **Capital Employed** and **Net Assets** respectively?",
        options: [
          "Capital Employed = £3.8m; Net Assets = £2.3m",
          "Capital Employed = £2.3m; Net Assets = £3.8m",
          "Capital Employed = £3.1m; Net Assets = £2.3m",
          "Capital Employed = £3.8m; Net Assets = £3.1m",
        ],
        answerIndex: 0,
        hints: [
          "Use `Capital Employed = Total Assets − Current Liabilities` (`£4.6m − £0.8m`).",
          "Use `Net Assets = Total Assets − Total Liabilities` (`£4.6m − (£0.8m + £1.5m)`).",
        ],
        explanation:
          "**Capital Employed** = `£4.6m − £0.8m = £3.8m` (representing Total Equity £2.3m + Non-Current Liabilities £1.5m). **Net Assets** = `£4.6m − £2.3m Total Liabilities = £2.3m`. Swapping the two figures (`£2.3m` and `£3.8m`) confuses long-term capital with pure shareholder equity.",
      },
      {
        id: "accounts-ratios-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "income-statement",
        question:
          "In its first year, an electronics wholesaler buys stock for **£180,000 cash**, sells all of it for **£300,000 on 90 days credit**, and pays **£70,000 cash** in overhead expenses. At year-end, no customer has paid yet. What are its **Operating Profit** and **net trading cash flow**?",
        options: [
          "Operating Profit = +£50,000; Net trading cash flow = +£50,000",
          "Operating Profit = −£250,000; Net trading cash flow = −£250,000",
          "Operating Profit = +£120,000; Net trading cash flow = −£180,000",
          "Operating Profit = +£50,000; Net trading cash flow = −£250,000",
        ],
        answerIndex: 3,
        hints: [
          "Under accruals accounting, the £300,000 invoiced sales count as Revenue right away: `£300k − £180k − £70k`.",
          "For cash flow, compare cash actually received (`£0`) against total cash paid out (`£180k + £70k`)!",
        ],
        explanation:
          "Operating Profit = `£300k − £180k − £70k = +£50,000`, yet cash inflow is `£0` (all sitting in Trade Receivables) while cash outflows total `£250,000`, leaving **−£250,000 net trading cash flow**. Assuming cash flow also equals `+£50,000` is the classic **Profit = Cash** misconception.",
      },
      {
        id: "accounts-ratios-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "financial-position",
        question:
          "Which balance-sheet transaction alters individual asset and liability lines while leaving **Net Assets (Total Equity)** completely unchanged?",
        options: [
          "Issuing £120,000 of new ordinary shares to an investor for cash",
          "Retaining £120,000 of Profit for the Year inside the business",
          "Taking out a £120,000 five-year bank loan and depositing the cash in the business bank account",
          "Paying £120,000 of cash dividends to shareholders out of retained profit reserves",
        ],
        answerIndex: 2,
        hints: [
          "Test `Net Assets = Total Assets − Total Liabilities` on each option!",
          "Which transaction increases Assets AND Liabilities by the exact same £120,000 so the net difference is £0?",
        ],
        explanation:
          "Taking a £120,000 five-year loan raises **Cash (Assets)** by £120,000 and **Non-Current Liabilities** by £120,000, so `Total Assets − Total Liabilities` (**Net Assets**) changes by `£0`. Issuing shares or retaining profit raises Equity by +£120,000, while paying dividends reduces Equity by −£120,000.",
      },
    ],
  },
  {
    id: "accounts-ratios-m5",
    title: "MCQ Paper 5 — Profitability Margins, Markup & ROCE Analysis",
    questions: [
      {
        id: "accounts-ratios-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "profitability-ratios",
        question:
          "Firm P earns **£120,000 Operating Profit** on **£600,000 Revenue**, while Firm Q earns **£180,000 Operating Profit** on **£3,000,000 Revenue**. Why do analysts calculate **Operating Profit Margin** instead of comparing raw pound profit alone?",
        options: [
          "Raw pound profit excludes Cost of Sales, whereas Operating Profit Margin omits overhead expenses",
          "OPM removes size differences, showing Firm P (20%) converts sales more efficiently than Firm Q (6%)",
          "OPM proves Firm Q is legally insolvent because any margin below 10% forces immediate liquidation",
          "OPM measures how many times a firm's cash and receivables can cover short-term Current Liabilities",
        ],
        answerIndex: 1,
        hints: [
          "Calculate OPM for both firms: `£120k ÷ £600k` vs `£180k ÷ £3,000k`.",
          "Think about why comparing a small firm and a huge firm in raw pounds alone can mislead.",
        ],
        explanation:
          "**Operating Profit Margin** standardises profit per £100 of sales, revealing Firm P retains **20p per £1** versus Firm Q's **6p per £1** despite Firm Q's larger absolute profit. A common trap is assuming a **low OPM (like 6%) implies insolvency** — high-volume chains routinely thrive on slim margins.",
      },
      {
        id: "accounts-ratios-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "profitability-ratios",
        question:
          "For any profitable retailer with positive Cost of Sales and positive Overhead Expenses, which ranking of its three profitability percentages is **always** mathematically true?",
        options: [
          "Gross Profit Margin % > Markup % > Operating Profit Margin %",
          "Operating Profit Margin % > Gross Profit Margin % > Markup %",
          "Markup % > Operating Profit Margin % > Gross Profit Margin %",
          "Markup % > Gross Profit Margin % > Operating Profit Margin %",
        ],
        answerIndex: 3,
        hints: [
          "Compare denominators first: since `Revenue > Cost of Sales`, dividing Gross Profit by Cost of Sales (**Markup**) gives a *larger* percentage than dividing by Revenue (**GPM**).",
          "Next compare numerators: since Overhead Expenses > £0, Operating Profit is smaller than Gross Profit!",
        ],
        explanation:
          "With positive Gross Profit and Expenses, **Markup % > GPM % > OPM %** always holds: Markup divides by the smaller Cost of Sales base, while OPM subtracts overheads from the numerator. Students frequently confuse **GPM > Markup**, which is mathematically impossible for any profitable sale.",
      },
      {
        id: "accounts-ratios-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "roce-performance",
        question:
          "Why is **Return on Capital Employed (ROCE)** regarded as the primary efficiency ratio unifying both statutory financial statements?",
        options: [
          "It pairs Operating Profit from the Income Statement with Capital Employed from the Statement of Financial Position",
          "It divides Revenue from the Income Statement by unsold Inventory from the Statement of Financial Position",
          "It compares Gross Profit with Current Liabilities to test whether weekly supplier bills can be settled",
          "It adds Dividends and Retained Profit together to measure total annual cash inflows for shareholders",
        ],
        answerIndex: 0,
        hints: [
          "Look at the two components in `ROCE = (Operating Profit ÷ Capital Employed) × 100`.",
          "Which statement supplies the numerator, and which statement supplies the denominator?",
        ],
        explanation:
          "**ROCE** connects **Operating Profit** (from the Statement of Comprehensive Income) to **Capital Employed** (from the Statement of Financial Position), showing how efficiently every £1 of long-term funding works. Students often confuse ROCE with **OPM** by placing Revenue in the denominator.",
      },
      {
        id: "accounts-ratios-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "profitability-ratios",
        question:
          "A craft brewery reports **Revenue of £270,000** and **Cost of Sales of £145,000**. What is its **Gross Profit Margin** rounded accurately to **2 decimal places**?",
        options: ["46.29%", "53.70%", "46.30%", "86.21%"],
        answerIndex: 2,
        hints: [
          "First find Gross Profit (`£270,000 − £145,000 = £125,000`), then divide by Revenue (`£270,000`) and multiply by 100.",
          "Check the third decimal digit of `46.2962...%` carefully before rounding to 2 d.p.!",
        ],
        explanation:
          "Gross Profit = `£125,000`. **GPM** = `(£125,000 ÷ £270,000) × 100 = 46.296...%`, which rounds up to **46.30%**. Writing `46.29%` truncates instead of rounding (losing the Edexcel accuracy mark), `53.70%` divides Cost of Sales by Revenue, and `86.21%` calculates Markup.",
      },
      {
        id: "accounts-ratios-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "roce-performance",
        question:
          "Hearth Bakery Ltd earns **Operating Profit of £54,000**. Its Statement of Financial Position lists **Total Equity of £210,000**, **Non-Current Liabilities of £90,000**, and **Current Liabilities of £60,000**. What is its **ROCE**?",
        options: ["15%", "18%", "25.71%", "60%"],
        answerIndex: 1,
        hints: [
          "Calculate Capital Employed = `Total Equity + Non-Current Liabilities` ONLY.",
          "Ignore short-term Current Liabilities (`£60,000`) when computing Capital Employed!",
        ],
        explanation:
          "Capital Employed = `£210,000 + £90,000 = £300,000`. **ROCE** = `(£54,000 ÷ £300,000) × 100 = 18%`. Choosing `15%` falls into the classic trap of including Current Liabilities (`£360,000`), while `25.71%` divides by Total Equity alone.",
      },
      {
        id: "accounts-ratios-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "A cycle-helmet distributor records **Revenue of £410,000** and **Cost of Sales of £240,000**. What is its **Markup** percentage to **2 decimal places**?",
        options: ["70.83%", "41.46%", "58.54%", "170.83%"],
        answerIndex: 0,
        hints: [
          "First find Gross Profit: `£410,000 − £240,000 = £170,000`.",
          "Markup divides Gross Profit (`£170,000`) by **Cost of Sales (`£240,000`)**, NOT Revenue!",
        ],
        explanation:
          "Gross Profit = `£170,000`. **Markup** = `(£170,000 ÷ £240,000) × 100 = 70.83%`. Picking `41.46%` mistakenly computes **Gross Profit Margin** (`£170k ÷ £410k`), while `170.83%` divides total Revenue by Cost of Sales without subtracting Cost of Sales first.",
      },
      {
        id: "accounts-ratios-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "A luxury leather handbag brand switches to a lower-cost synthetic supplier to cut **Cost of Sales** and lift its **Gross Profit Margin**. What is the greatest commercial risk of this strategy?",
        options: [
          "Lower Cost of Sales automatically reduces Operating Profit Margin even when expenses stay fixed",
          "Switching to a cheaper material supplier automatically increases Non-Current Liabilities",
          "Cheaper raw materials automatically lower the brand's Markup percentage when retail prices stay steady",
          "Inferior material quality may trigger product returns and damage luxury brand reputation, reducing repeat sales",
        ],
        answerIndex: 3,
        hints: [
          "Think of Edexcel's AO4 'It depends' trade-off when cutting direct raw-material costs.",
          "What do luxury handbag customers expect in exchange for paying high retail prices?",
        ],
        explanation:
          "Cutting Cost of Sales raises GPM on paper, *provided* product quality holds up — for a luxury brand, cheaper materials risk **customer returns, poor reviews and eroded brand equity**, reducing future sales. Lower Cost of Sales actually *increases* both OPM and Markup if sales hold.",
      },
      {
        id: "accounts-ratios-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "Keystone Optics Ltd reports **Revenue of £520,000**, **Cost of Sales of £234,000**, **Overhead Expenses of £182,000**, **Finance Costs of £16,000**, and **Taxation of £18,000**. What is its **Operating Profit Margin**?",
        options: ["55%", "13.46%", "20%", "35%"],
        answerIndex: 2,
        hints: [
          "Calculate Gross Profit (`£520k − £234k`), then subtract Overhead Expenses (`£182k`) for Operating Profit.",
          "Stop at Operating Profit! Do NOT subtract Finance Costs (`£16k`) or Taxation (`£18k`) before dividing by Revenue.",
        ],
        explanation:
          "Gross Profit = `£286,000`; Operating Profit = `£286,000 − £182,000 = £104,000`. **OPM** = `(£104,000 ÷ £520,000) × 100 = 20%`. Choosing `13.46%` mistakenly subtracts Finance Costs and Tax first (`£70k ÷ £520k`), while `55%` is the Gross Profit Margin.",
      },
      {
        id: "accounts-ratios-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "Over three years, a food manufacturer's **ROCE** rises steadily from **11.2% (2023)** to **13.6% (2024)** to **15.9% (2025)**, while its sector average remains **10.5%** and bank savings rates stay at **4.5%**. Which conclusion is best supported?",
        options: [
          "Capital efficiency has improved consistently, outperforming both industry rivals and the 4.5% risk-free bank hurdle",
          "The manufacturer is guaranteed to maintain an Acid-Test Ratio well above 1.5 : 1 at year-end",
          "Overhead expenses must have grown significantly faster than sales revenue in every single year",
          "Directors should slash selling prices immediately because ROCE sits above bank interest rates",
        ],
        answerIndex: 0,
        hints: [
          "Apply all three ROCE benchmarks: historic trend, same-industry average (`10.5%`), and risk-free bank rate (`4.5%`).",
          "Remember that strong ROCE proves capital profitability, NOT short-term cash liquidity!",
        ],
        explanation:
          "Clearing all three ROCE yardsticks — **upward trend**, beating the **10.5% sector average**, and comfortably clearing the **4.5% bank rate** — confirms strong capital efficiency. A frequent student trap is assuming high **ROCE guarantees strong Acid-Test liquidity**, which requires separate balance-sheet checks.",
      },
      {
        id: "accounts-ratios-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "Which action by an artisan biscuit factory would directly raise **both** its **Gross Profit Margin** and its **Operating Profit Margin** (assuming quality and sales volume hold steady)?",
        options: [
          "Relocating head-office administrative staff to a cheaper out-of-town business park",
          "Cutting butter and flour factory wastage per batch by 12% through stricter production control",
          "Repaying an expensive 10-year commercial bank loan early to lower annual Finance Costs",
          "Halving the annual dividend payout distributed to shareholders from Profit for the Year",
        ],
        answerIndex: 1,
        hints: [
          "To lift **both** GPM and OPM, the saving must reduce **Cost of Sales** (or raise Selling Price).",
          "Head-office rent only affects OPM; loan interest and dividends sit *below* Operating Profit!",
        ],
        explanation:
          "Cutting **direct butter and flour waste** reduces **Cost of Sales**, widening Gross Profit (lifting **GPM**) and flowing directly into higher Operating Profit (lifting **OPM**). Relocating admin offices reduces overhead **Expenses** (lifting OPM only), while loan interest and dividends affect neither ratio.",
      },
      {
        id: "accounts-ratios-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "Fashion retailer **Next Plc** has historically achieved a much higher **ROCE** than store-heavy high-street peers. Which operational discipline directly supports this stronger ROCE?",
        options: [
          "Taking out maximum long-term mortgages to purchase empty retail sites for future decades",
          "Holding five months of slow-moving seasonal clothing stock in every regional branch",
          "Eliminating all online delivery services to concentrate solely on prime high-street rent",
          "Closing underperforming store leases early, scaling asset-light online sales, and avoiding idle capital",
        ],
        answerIndex: 3,
        hints: [
          "Recall the two levers that lift ROCE: boost Operating Profit AND keep Capital Employed lean and productive.",
          "Think about how closing weak stores and growing online sales avoids tying up unproductive capital.",
        ],
        explanation:
          "Exiting weak store leases, expanding **asset-light online directory sales**, and refusing to hoard idle assets keeps **Capital Employed** lean while protecting **Operating Profit**, sustaining superior **ROCE**. Buying vacant sites or overstocking inflates Capital Employed and drags ROCE down.",
      },
      {
        id: "accounts-ratios-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "During 2025, an online trainer retailer expanded **Revenue by 28%**, yet its **Gross Profit Margin fell from 48% to 39%**. Which event best explains both changes occurring together?",
        options: [
          "Head-office marketing salaries doubled while trainer selling prices and wholesale costs stayed fixed",
          "Government corporation tax rose from 19% to 25% of annual company profits",
          "Aggressive promotional discounting lifted unit sales volume while compressing gross profit retained per pair",
          "The retailer negotiated a 15% bulk wholesale discount while keeping retail shoe prices unchanged",
        ],
        answerIndex: 2,
        hints: [
          "Marketing salaries and corporation tax do NOT change Gross Profit Margin at all!",
          "Which option simultaneously drives Revenue *up* (more pairs sold) while pushing GPM *down*?",
        ],
        explanation:
          "Heavy **promotional discounting** stimulates higher order volume (lifting Revenue by 28%) while narrowing the gap between Selling Price and Cost of Sales (pulling **GPM down** from 48% to 39%). Negotiating a bulk supplier discount with fixed retail prices would *raise* GPM instead.",
      },
      {
        id: "accounts-ratios-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "Beacon Medical Ltd reports **Gross Profit of £520,000** and **Overhead Expenses of £322,000**. On its Statement of Financial Position, **Non-Current Assets** are £1,150,000, **Current Assets** are £350,000, and **Current Liabilities** are £300,000. What is its **ROCE**?",
        options: ["13.2%", "16.5%", "43.33%", "17.22%"],
        answerIndex: 1,
        hints: [
          "Find Operating Profit (`£520k − £322k = £198k`).",
          "Find Capital Employed using the asset-side formula: `Total Assets (£1,150k + £350k) − Current Liabilities (£300k)`.",
        ],
        explanation:
          "Operating Profit = `£198,000`. Capital Employed = `£1,500,000 Total Assets − £300,000 Current Liabilities = £1,200,000`. **ROCE** = `(£198,000 ÷ £1,200,000) × 100 = 16.5%`. Selecting `13.2%` divides by Total Assets without subtracting Current Liabilities, while `43.33%` mistakenly uses Gross Profit.",
      },
      {
        id: "accounts-ratios-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "profitability-ratios",
        question:
          "A home-audio retailer sells Bluetooth speakers for **£135 each** after applying a **Markup of 50%** on Cost of Sales. What was the shop's buying **Cost of Sales** per speaker?",
        options: ["£67.50", "£85.00", "£202.50", "£90.00"],
        answerIndex: 3,
        hints: [
          "A 50% **Markup** means `Selling Price = Cost + 0.50 × Cost = 1.50 × Cost`!",
          "Do NOT take 50% of £135 — that would treat a 50% Markup as if it were a 50% Gross Profit Margin.",
        ],
        explanation:
          "Since `1.50 × Cost = £135`, **Cost of Sales** = `£135 ÷ 1.50 = £90.00` (check: GP = `£45`, Markup = `£45 ÷ £90 × 100 = 50%`). Choosing `£67.50` is the classic reverse-markup trap of multiplying £135 by 50% as if 50% were GPM.",
      },
      {
        id: "accounts-ratios-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "A soft-drinks bottler runs a single daytime shift, earning **Operating Profit of £96,000** and a **ROCE of 12%**. Management adds a second evening shift using the **same bottling machinery**, lifting Operating Profit to **£140,000** with no change in Capital Employed. What is its **new ROCE**?",
        options: ["17.5%", "15.0%", "21.0%", "12.0%"],
        answerIndex: 0,
        hints: [
          "First recover the unchanged Capital Employed from the original figures: `£96,000 ÷ 0.12`.",
          "Now divide the new Operating Profit (`£140,000`) by that same Capital Employed and multiply by 100!",
        ],
        explanation:
          "Original Capital Employed = `£96,000 ÷ 0.12 = £800,000`. Sweating existing machinery across a second shift lifts **new ROCE** = `(£140,000 ÷ £800,000) × 100 = 17.5%`. Assuming ROCE stays stuck at `12%` overlooks how rising numerator profit over fixed capital drives efficiency gains.",
      },
      {
        id: "accounts-ratios-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "An appliance shop buys espresso machines for **£200** and sells them for **£320** (achieving a **37.5% Gross Profit Margin**). Its supplier raises the wholesale cost to **£225**. What exact new **Selling Price** maintains the same **37.5% GPM**?",
        options: ["£345.00", "£309.38", "£360.00", "£384.00"],
        answerIndex: 2,
        hints: [
          "If GPM must remain `37.5%`, then Cost of Sales (`£225`) must represent exactly `100% − 37.5% = 62.5%` of the new Selling Price!",
          "Solve `0.625 × Selling Price = £225` — notice simply adding £25 to £320 (`£345`) shrinks GPM below 37.5%!",
        ],
        explanation:
          "Cost of Sales (`£225`) must equal `62.5%` of Selling Price, so **new Selling Price** = `£225 ÷ 0.625 = £360.00` (check: `£135 ÷ £360 × 100 = 37.5%`). Adding only the £25 cost increase (`£345.00`) leaves GPM at just `34.78%`, while `£309.38` mistakenly applies 37.5% as a Markup (`£225 × 1.375`).",
      },
      {
        id: "accounts-ratios-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "Nova Logistics Plc currently earns **Operating Profit of £300,000** on **Capital Employed of £2,000,000** (**ROCE = 15%**). It borrows a **£500,000 10-year loan** for automated sorters expected to add **£45,000** of annual Operating Profit. How will this affect overall **ROCE**?",
        options: [
          "Overall ROCE rises from 15% to 17.25% because annual Operating Profit increases by £45,000",
          "Overall ROCE stays unchanged at 15% because 10-year bank loans are excluded from Capital Employed",
          "Overall ROCE jumps to 24% because the existing 15% ROCE and the project's 9% return add together",
          "Overall ROCE falls from 15% to 13.8% because the project's 9% return sits below the existing 15% ROCE",
        ],
        answerIndex: 3,
        hints: [
          "Add the project's profit to the numerator (`£300k + £45k`) AND add the £500k long-term loan to the denominator (`£2,000k + £500k`)!",
          "Compute `(£345,000 ÷ £2,500,000) × 100`.",
        ],
        explanation:
          "New Operating Profit = `£345,000` and new Capital Employed = `£2,500,000`, giving **new ROCE = 13.8%** — dragged down because the new project earns only `9%` (`£45k ÷ £500k`). Selecting `17.25%` forgets to add the £500k long-term loan into Capital Employed (`£345k ÷ £2,000k`).",
      },
      {
        id: "accounts-ratios-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "In 2024, Cobalt Audio Ltd had **Revenue of £500,000**, **GPM of 50%**, and **OPM of 20%**. In 2025, **Revenue rose to £600,000**, **GPM stayed at 50%**, and **OPM fell to 15%**. By how much did **Overhead Expenses** increase in pounds between 2024 and 2025?",
        options: ["£30,000", "£60,000", "£10,000", "£210,000"],
        answerIndex: 1,
        hints: [
          "Calculate 2024 Overhead Expenses (`30%` of £500k) and 2025 Overhead Expenses (`35%` of £600k) separately!",
          "Subtract 2024 Overhead Expenses from 2025 Overhead Expenses to find the pound increase.",
        ],
        explanation:
          "In 2024, Expenses = `£250k GP − £100k OP = £150,000`. In 2025, Expenses = `£300k GP − £90k OP = £210,000`. Thus Overhead Expenses rose by **£60,000**. Choosing `£30,000` takes only the 5% OPM drop times £600k without accounting for higher sales scale, while `£210,000` is total 2025 overheads.",
      },
      {
        id: "accounts-ratios-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "Two rival hotel groups both record an **Operating Profit Margin of 12%**. **Group X** generates **£2.0m Revenue** using **£1.0m Capital Employed**, whereas **Group Y** generates **£1.5m Revenue** using **£1.5m Capital Employed**. How do their **ROCE** figures compare?",
        options: [
          "Both groups post an identical 12% ROCE because their Operating Profit Margins are equal",
          "Group Y earns 24% ROCE versus Group X's 12% ROCE because Group Y employs £0.5m more capital",
          "Group X earns 24% ROCE versus Group Y's 12% ROCE because Group X generates twice the revenue per £1 of capital",
          "Group X earns 20% ROCE versus Group Y's 10% ROCE by dividing Revenue directly by Capital Employed",
        ],
        answerIndex: 2,
        hints: [
          "Compute Operating Profit for each group first: `12% × £2.0m` for Group X and `12% × £1.5m` for Group Y.",
          "Now divide each Operating Profit by its respective Capital Employed (`£1.0m` vs `£1.5m`).",
        ],
        explanation:
          "Group X earns Operating Profit of `£240k` on `£1.0m` capital (**ROCE = 24%**), whereas Group Y earns `£180k` on `£1.5m` capital (**ROCE = 12%**). A common misconception is assuming **identical OPM guarantees identical ROCE**, ignoring how hard each £1 of capital generates turnover.",
      },
      {
        id: "accounts-ratios-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "Luxury house **LVMH** sustains Gross Profit Margins above 68%, while discount supermarket **Aldi** runs on thin margins and rapid volume. Why would slashing handbag prices by 20% usually **harm** LVMH's profitability far more than Aldi's?",
        options: [
          "Luxury shoppers display price-inelastic demand driven by exclusivity, so a 20% price cut slashes margin per bag while barely lifting volume",
          "Luxury handbags incur Cost of Sales exceeding 100% of Revenue, turning Gross Profit negative after any discount",
          "Discount supermarkets exclude wholesale Cost of Sales from their Statements of Comprehensive Income",
          "Cutting handbag prices automatically converts Equity reserves into short-term Current Liabilities",
        ],
        answerIndex: 0,
        hints: [
          "Apply **Price Elasticity of Demand (PED)** and brand positioning from the study guide!",
          "Do wealthy Louis Vuitton buyers suddenly buy twice as many handbags when a logo bag is discounted — or does discounting weaken brand prestige?",
        ],
        explanation:
          "Because luxury demand is **price inelastic** and relies on exclusivity, a 20% price cut sharply erodes **GPM and total gross profit** without a matching volume surge — and risks damaging brand prestige. By contrast, Aldi's value-seeking grocery shoppers respond elastically to low prices.",
      },
    ],
  },
  {
    id: "accounts-ratios-m6",
    title: "MCQ Paper 6 — Liquidity Stress-Testing, Limitations & 4BS1 Mastery",
    questions: [
      {
        id: "accounts-ratios-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "liquidity-ratios",
        question:
          "According to standard Edexcel 4BS1 benchmarks, what is the typical healthy target range for a general trading firm's **Current Ratio**?",
        options: [
          "Between 0.3 : 1 and 0.6 : 1",
          "Between 4.0 : 1 and 6.0 : 1",
          "Between 0.5 : 1 and 1.0 : 1",
          "Between 1.5 : 1 and 2.0 : 1",
        ],
        answerIndex: 3,
        hints: [
          "Below `1 : 1` signals short-term debt danger, while far above `2.5 : 1` signals idle working capital.",
          "Pick the balanced middle zone where Current Assets comfortably cover Current Liabilities without hoarding cash.",
        ],
        explanation:
          "A textbook **Current Ratio of `1.5 : 1` to `2.0 : 1`** gives a healthy short-term buffer without tying up excess capital. Students often mistake `4.0 : 1 to 6.0 : 1` as ideal, forgetting that excessive liquidity drags down **ROCE**, while `~1 : 1` is the **Acid-Test** benchmark.",
      },
      {
        id: "accounts-ratios-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "liquidity-ratios",
        question:
          "A DIY hardware retailer reports an **Acid-Test Ratio of 0.85 : 1**. What does this figure literally mean?",
        options: [
          "For every £1 of annual sales revenue, the retailer retains 85p of operating profit",
          "For every £1 of Current Liabilities, the retailer holds 85p of cash and trade receivables excluding inventory",
          "For every £1 of Total Current Assets, 85p consists of unsold warehouse hardware inventory",
          "For every £1 of Capital Employed, the retailer generates 85p of gross profit each year",
        ],
        answerIndex: 1,
        hints: [
          "Remember `Acid-Test Ratio = (Current Assets − Inventory) ÷ Current Liabilities`.",
          "Express the numerator (`0.85`) per £1 of the denominator (**Current Liabilities**).",
        ],
        explanation:
          "An **Acid-Test Ratio of `0.85 : 1`** means the firm holds **85p of liquid assets (cash + receivables)** for every **£1 of short-term Current Liabilities**, falling short of full immediate coverage without selling inventory. Confusing it with pence per £1 of **Revenue** mixes up liquidity with profitability margins.",
      },
      {
        id: "accounts-ratios-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "liquidity-ratios",
        question:
          "Which sequence ranks a business's three main **Current Assets** accurately from **most liquid** to **least liquid**?",
        options: [
          "Inventory → Trade Receivables → Cash",
          "Trade Receivables → Inventory → Cash",
          "Cash → Trade Receivables → Inventory",
          "Cash → Inventory → Trade Receivables",
        ],
        answerIndex: 2,
        hints: [
          "Liquidity measures how fast and reliably an asset converts into spendable money at full value.",
          "Cash is already money; which takes longer to turn into cash — an invoice already sent to a buyer, or unsold boxes still on warehouse shelves?",
        ],
        explanation:
          "**Cash** is instantly spendable, **Trade Receivables** are already sold and merely awaiting invoice settlement, and **Inventory** is the **least liquid** because it must still be sold (and often invoiced) before cash arrives — which is why Acid-Test removes Inventory.",
      },
      {
        id: "accounts-ratios-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "liquidity-ratios",
        question:
          "Why is the **historical nature** of published financial accounts a serious limitation for an investor deciding whether to buy shares today?",
        options: [
          "Past annual figures cannot reflect a rival's disruptive product launch or an emerging recession after year-end",
          "Published historical accounts are legally allowed to omit Cost of Sales and Operating Profit",
          "Historical statements always exclude Non-Current Liabilities when reporting Capital Employed",
          "Audited historical accounts intentionally leave out all figures for Cash and Trade Receivables",
        ],
        answerIndex: 0,
        hints: [
          "Think about when an annual report is published relative to when the financial year ended.",
          "Can last December's ratios tell you about a major competitor undercutting prices last week?",
        ],
        explanation:
          "Published accounts are **backward-looking snapshots** of past performance and cannot capture recent external shocks, new competitors or sudden demand drops occurring since year-end. Statutory audited statements certainly *do* include Cost of Sales, Operating Profit, Cash and Non-Current Liabilities.",
      },
      {
        id: "accounts-ratios-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "liquidity-ratios",
        question:
          "A stationery wholesaler holds **Non-Current Assets of £280,000**, **Inventory of £48,000**, **Trade Receivables of £36,000**, **Cash of £16,000**, and **Current Liabilities of £62,500**. What is its **Current Ratio**?",
        options: ["0.83 : 1", "6.08 : 1", "0.63 : 1", "1.6 : 1"],
        answerIndex: 3,
        hints: [
          "Sum ONLY the three **Current Assets** (`£48k + £36k + £16k`) — ignore Non-Current Assets (`£280k`)!",
          "Divide Total Current Assets (`£100,000`) by Current Liabilities (`£62,500`).",
        ],
        explanation:
          "Total Current Assets = `£48k + £36k + £16k = £100,000`. **Current Ratio** = `£100,000 ÷ £62,500 = 1.6 : 1`. Choosing `6.08 : 1` mistakenly adds Non-Current Assets (`£280k`), `0.83 : 1` is the Acid-Test Ratio, and `0.63 : 1` flips the fraction upside down.",
      },
      {
        id: "accounts-ratios-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "An exam table lists a pet-food retailer's short-term assets separately as **Inventory £40,000**, **Trade Receivables £35,000**, and **Cash £25,000**, alongside **Current Liabilities of £80,000**. What is its exact **Acid-Test Ratio**?",
        options: ["0.25 : 1", "1.25 : 1", "0.75 : 1", "0.5 : 1"],
        answerIndex: 2,
        hints: [
          "Be careful not to subtract Inventory twice! When items are listed separately, Liquid Assets = `Trade Receivables + Cash`.",
          "Check: Total Current Assets = `£40k + £35k + £25k = £100k`, so `£100k − £40k = £60k`.",
        ],
        explanation:
          "Liquid Assets = `£35,000 Receivables + £25,000 Cash = £60,000`. **Acid-Test Ratio** = `£60,000 ÷ £80,000 = 0.75 : 1`. Picking `0.25 : 1` commits the famous exam error of subtracting £40k Inventory *twice* (`(£60k − £40k) ÷ £80k`), while `1.25 : 1` is the Current Ratio.",
      },
      {
        id: "accounts-ratios-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "A commercial printer chases overdue invoices and collects **£30,000 cash** from existing **Trade Receivables**. How does this immediately affect its **Current Ratio**, **Acid-Test Ratio**, and **Cash balance**?",
        options: [
          "Both the Current Ratio and Acid-Test Ratio stay unchanged, while actual Cash rises by £30,000 to pay immediate bills",
          "Both the Current Ratio and Acid-Test Ratio rise sharply because Cash increases without lowering other Current Assets",
          "The Acid-Test Ratio increases while the Current Ratio falls by £30,000",
          "Cash rises by £30,000 and Operating Profit rises by £30,000 immediately on the Income Statement",
        ],
        answerIndex: 0,
        hints: [
          "Remember that **Trade Receivables** are ALREADY inside both Current Assets and Liquid Assets (`Receivables + Cash`)!",
          "Does moving £30,000 from Receivables into Cash change the sum `Receivables + Cash` — or does it improve real cash availability?",
        ],
        explanation:
          "Converting £30,000 of **Trade Receivables** into **Cash** leaves both Total Current Assets and Liquid Assets (`Rec + Cash`) mathematically unchanged — so **neither ratio moves** — yet actual **Cash rises by £30,000** to settle urgent wages and payables. Students frequently assume collecting receivables lifts the Acid-Test Ratio.",
      },
      {
        id: "accounts-ratios-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Comparing a **bespoke luxury yacht builder** with a **national supermarket chain**, why does the yacht builder require a substantially higher **Acid-Test Ratio**?",
        options: [
          "Yacht builders never record Trade Payables or overdrafts under Current Liabilities",
          "Custom yachts tie up materials and production stock for months with infrequent payments, creating longer cash-flow gaps",
          "Supermarkets suffer much slower stock turnover than custom boatyards and rely on 90-day customer credit",
          "UK accounting rules legally compel every yacht manufacturer to keep an Acid-Test Ratio above 4.0 : 1",
        ],
        answerIndex: 1,
        hints: [
          "Compare how quickly groceries become checkout cash versus how many months a custom yacht sits in construction.",
          "Think about how easily each firm can cover wages and supplier invoices if one major order is delayed.",
        ],
        explanation:
          "A bespoke yacht builder ties up capital in slow-moving materials and months-long work-in-progress with irregular buyer payments, requiring a strong liquid buffer near or above `1 : 1`. Supermarkets, by contrast, convert stock into daily checkout cash rapidly while taking long supplier credit.",
      },
      {
        id: "accounts-ratios-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Before collapsing in 2018 with **£7 billion of liabilities**, UK construction giant **Carillion Plc** reported accounting profits and distributed shareholder dividends. What key financial lesson does Carillion illustrate?",
        options: [
          "Large Plcs do not need to publish a Statement of Financial Position alongside an Income Statement",
          "Paying generous shareholder dividends proves a company holds abundant liquid cash reserves",
          "Construction companies are exempt from deducting direct Cost of Sales from Revenue",
          "Reported accounting profits can mask severe cash shortages, unpaid receivables and high debt, making liquidity checks essential",
        ],
        answerIndex: 3,
        hints: [
          "Connect the Carillion real-world case to the core principle **Profit ≠ Cash**.",
          "Why did looking only at positive profits on the Income Statement fail to warn investors?",
        ],
        explanation:
          "Carillion's collapse proves **accounting profit and dividend payouts do not guarantee liquidity or solvency**: analysts must always examine cash flow, Trade Receivables, total debt and possible **window dressing** alongside the Statement of Comprehensive Income.",
      },
      {
        id: "accounts-ratios-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "Between 2022 and 2025, cumulative economy-wide **inflation** totals **20%**. Over those same years, a café chain's nominal **Revenue rises by 10%** (from £400,000 to £440,000) while OPM stays at 12%. Why must an analyst interpret this 10% growth cautiously?",
        options: [
          "Because nominal revenue grew slower than 20% inflation, real sales volume and purchasing power actually shrank",
          "Because inflation automatically reclassifies Operating Profit as a Current Liability",
          "Because 20% inflation proves the café chain's Gross Profit Margin jumped by 20 percentage points",
          "Because financial ratios cannot legally be calculated during periods of positive inflation",
        ],
        answerIndex: 0,
        hints: [
          "Compare nominal revenue growth (`+10%`) against general price inflation (`+20%`).",
          "If average prices across the economy jumped 20% while your sales only grew 10%, did you actually grow in *real* terms?",
        ],
        explanation:
          "**Inflation** is a key limitation of historical multi-year comparisons: growing nominal revenue by 10% during 20% inflation means **real sales volume and purchasing power declined**. Accepting raw nominal pound growth at face value without adjusting for inflation misleads decision-makers.",
      },
      {
        id: "accounts-ratios-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "PixelTech Electronics Ltd reports a **Current Ratio of 2.4 : 1** alongside an **Acid-Test Ratio of 0.45 : 1**. What specific operational danger does this wide gap expose?",
        options: [
          "PixelTech holds excessive idle cash in its bank account earning almost zero interest",
          "Unpaid Trade Receivables represent more than 80% of PixelTech's Total Current Assets",
          "Over 80% of Current Assets are locked in tech inventory vulnerable to rapid obsolescence and heavy markdowns",
          "PixelTech's Current Liabilities are more than double the total value of its Current Assets",
        ],
        answerIndex: 2,
        hints: [
          "Remember `Current Ratio − Acid-Test Ratio = Inventory ÷ Current Liabilities` (`2.4 − 0.45 = 1.95` out of `2.4`, over 81%!).",
          "Why is holding 81% of Current Assets as electronics stock uniquely risky?",
        ],
        explanation:
          "The huge `1.95` gap (`1.95 ÷ 2.4 = 81.25%`) proves over **80% of Current Assets sit in electronics inventory**, which risks rapid **technological obsolescence** and steep clearance discounts before bills fall due. Students often misread a `2.4 : 1` Current Ratio as implying **idle cash** without checking the Acid-Test Ratio.",
      },
      {
        id: "accounts-ratios-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "income-statement",
        question:
          "An independent bakery (18 staff) applies for a **£150,000 five-year bank loan**. Why will the bank manager scrutinise **both** its Statement of Comprehensive Income **and** its Statement of Financial Position?",
        options: [
          "The Income Statement lists property collateral, whereas the Balance Sheet computes Gross Profit Margin",
          "The Income Statement tests profit interest cover, while the Balance Sheet shows debt, liquidity and collateral",
          "High-street banks are legally barred from approving any loan unless the Current Ratio exceeds 5.0 : 1",
          "The Balance Sheet publishes qualitative survey scores such as staff morale and customer review ratings",
        ],
        answerIndex: 1,
        hints: [
          "Think about the two questions every lender asks: (1) Can the firm *earn* enough profit to pay interest? (2) What *debts and security* does it already have?",
          "Match each question to the right financial statement!",
        ],
        explanation:
          "A lender checks the **Statement of Comprehensive Income** to confirm **Operating Profit** comfortably covers loan interest, and inspects the **Statement of Financial Position** for existing **liabilities, liquidity ratios and Non-Current Asset collateral**. Neither statement reports qualitative morale scores.",
      },
      {
        id: "accounts-ratios-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "A mature components Ltd posts a **Current Ratio of 6.0 : 1**, an **Acid-Test Ratio of 4.5 : 1**, and a weak **ROCE of 5.5%**. Which board decision best corrects this financial imbalance?",
        options: [
          "Arrange a large short-term bank overdraft solely to inflate Current Liabilities",
          "Purchase £300,000 of extra slow-moving spare parts so the Current Ratio climbs to 8.0 : 1",
          "Stop offering trade credit to business customers so Trade Receivables fall immediately to zero",
          "Deploy surplus idle cash into higher-return productive machinery or repay costly long-term debt to lift ROCE",
        ],
        answerIndex: 3,
        hints: [
          "Notice BOTH liquidity ratios are excessively high (`6.0 : 1` and `4.5 : 1`), signalling huge **idle cash** while **ROCE (`5.5%`)** lags!",
          "How can management put idle working capital to work productively without jeopardising solvency?",
        ],
        explanation:
          "With `4.5 : 1` liquid coverage, surplus **idle cash** is dragging down **ROCE (`5.5%`)**; investing excess cash in efficient machinery (lifting Operating Profit) or repaying costly **Non-Current Liabilities** (trimming Capital Employed) raises ROCE while keeping liquidity comfortable. Hoarding more stock worsens inefficiency.",
      },
      {
        id: "accounts-ratios-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "roce-performance",
        question:
          "When structuring a top-band Edexcel 4BS1 **9- or 12-mark financial evaluation** using the **AJIM** framework, what is the exact role of the **'J'** and **'I'** stages?",
        options: [
          "Jot down textbook asset definitions in full and Ignore same-industry competitor benchmarks",
          "Justify using calculated ratios in context, then weigh 'It depends' limits like PED or window dressing",
          "Jump directly to raw pound Revenue totals without ratios and Insert unrelated business theories",
          "Judge performance solely from one year's Gross Profit and Isolate the firm from its market model",
        ],
        answerIndex: 1,
        hints: [
          "Recall the four letters of **AJIM**: **A**nswer · **J**ustify · **I**t depends · **M**ost important.",
          "Which stage brings AO2/AO3 calculated ratios, and which stage unlocks AO4 counter-evaluation?",
        ],
        explanation:
          "In **AJIM**, **J (Justify)** anchors your argument with calculated ratios applied directly to the named business (AO2/AO3), while **I (It depends)** introduces balanced AO4 evaluation such as **price elasticity, business-model context, window dressing and qualitative factors**. Quoting raw pounds without calculating ratios caps candidates out of top bands.",
      },
      {
        id: "accounts-ratios-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "liquidity-ratios",
        question:
          "On 29 December, a cash-strapped clothing chain delays paying £120,000 of supplier bills until 3 January and runs a 48-hour **at-cost** warehouse clearance sale. Which ratio on its 31 December Statement of Financial Position is **most flattered** by this window dressing?",
        options: [
          "Its Gross Profit Margin, because selling clothing at cost generates huge extra Gross Profit",
          "Its Markup percentage, because clearance discounting doubles the percentage added to cost",
          "Its Acid-Test Ratio, because converting stock into cash just before year-end temporarily inflates liquid assets",
          "Its Non-Current Assets total, because clearance sales increase freehold store valuations",
        ],
        answerIndex: 2,
        hints: [
          "Check what happens when slow-moving **Inventory** is converted into **Cash** right before 31 December!",
          "Does selling stock *at cost* add any Gross Profit — or does it flatter liquid assets relative to short-term liabilities?",
        ],
        explanation:
          "Turning Inventory into Cash at cost raises `Current Assets − Inventory` (**Liquid Assets**) just in time for the 31 December photograph, artificially boosting the **Acid-Test Ratio** — classic **window dressing**. Selling at cost adds £0 Gross Profit, so it *lowers* rather than raises GPM and Markup.",
      },
      {
        id: "accounts-ratios-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "Harbor Tools Ltd has **Current Assets of £200,000** (including **Inventory of £80,000**) and **Current Liabilities of £100,000** (giving Current Ratio `2.0 : 1` and Acid-Test `1.2 : 1`). Today it uses **£40,000 cash** to settle **£40,000 of Trade Payables**. What are its **new Current Ratio** and **new Acid-Test Ratio**?",
        options: [
          "Current Ratio = 2.67 : 1; Acid-Test Ratio = 1.33 : 1",
          "Current Ratio = 2.0 : 1; Acid-Test Ratio = 1.2 : 1",
          "Current Ratio = 1.6 : 1; Acid-Test Ratio = 0.8 : 1",
          "Current Ratio = 2.67 : 1; Acid-Test Ratio = 0.67 : 1",
        ],
        answerIndex: 0,
        hints: [
          "Subtract £40,000 from BOTH Current Assets (`£200k − £40k = £160k`) AND Current Liabilities (`£100k − £40k = £60k`)!",
          "Inventory stays at £80,000, so new Liquid Assets = `£160k − £80k = £80k`. Now divide both by £60,000!",
        ],
        explanation:
          "New Current Assets = `£160,000`, new Liquid Assets = `£80,000`, and new Current Liabilities = `£60,000`, giving **new Current Ratio = `2.67 : 1`** and **new Acid-Test Ratio = `1.33 : 1`**. A classic trap is assuming subtracting an equal £40,000 from numerator and denominator leaves ratios unchanged — when a ratio starts above `1 : 1`, equal reductions actually *increase* it!",
      },
      {
        id: "accounts-ratios-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "Vertex Wholesale Ltd has **Current Liabilities of £180,000** and **Total Current Assets of £315,000**. Its bank loan agreement requires maintaining an **Acid-Test Ratio of at least `1.0 : 1`**. What is the **maximum** value of **Inventory** Vertex can hold within that £315,000 of Current Assets?",
        options: ["£180,000", "£315,000", "£90,000", "£135,000"],
        answerIndex: 3,
        hints: [
          "Set up the inequality: `(£315,000 − Inventory) ÷ £180,000 ≥ 1.0`.",
          "Liquid assets (`Receivables + Cash`) must be at least £180,000 — so how much of the £315,000 is left for Inventory?",
        ],
        explanation:
          "To achieve an Acid-Test Ratio ≥ `1.0 : 1`, Liquid Assets must be at least `1.0 × £180,000 = £180,000`, capping **Inventory** at `£315,000 − £180,000 = £135,000`. Picking `£180,000` confuses the *minimum* Liquid Assets required with the *maximum* Inventory allowed.",
      },
      {
        id: "accounts-ratios-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "roce-performance",
        question:
          "Meridian Cycles Plc reports **Revenue of £1,800,000**, a **Gross Profit Margin of 40%**, and **Overhead Expenses of £468,000**. Its Statement of Financial Position lists **Share Capital £900,000**, **Retained Profit Reserves £300,000**, **Non-Current Liabilities £600,000**, and **Current Liabilities £200,000**. What is its **ROCE**?",
        options: ["14%", "12.6%", "21%", "40%"],
        answerIndex: 0,
        hints: [
          "Step 1 (Income Statement): Gross Profit = `40% × £1,800k = £720k`; subtract Expenses (`£468k`) to get Operating Profit.",
          "Step 2 (Balance Sheet): Capital Employed = `Share Capital (£900k) + Reserves (£300k) + Non-Current Liabilities (£600k)` — exclude Current Liabilities!",
        ],
        explanation:
          "Operating Profit = `£720k − £468k = £252,000`. Capital Employed = `£1,200k Equity + £600k NCL = £1,800,000`. **ROCE** = `(£252,000 ÷ £1,800,000) × 100 = 14%`. Choosing `12.6%` mistakenly includes Current Liabilities (`£2,000k`), `21%` omits Non-Current Liabilities (`£1,200k`), and `40%` uses Gross Profit.",
      },
      {
        id: "accounts-ratios-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "liquidity-ratios",
        question:
          "An investor compares two bespoke kitchen-fitting SMEs (bank rate = 5%): **Firm K** (GPM `44%`, OPM `17%`, ROCE `22%`, Current Ratio `1.9 : 1`, Acid-Test `0.38 : 1`) and **Firm L** (GPM `41%`, OPM `14%`, ROCE `16%`, Current Ratio `1.8 : 1`, Acid-Test `1.15 : 1`). Which evaluation is financially sharpest?",
        options: [
          "Firm K is completely risk-free because its 1.9 : 1 Current Ratio sits inside the ideal textbook range",
          "Firm K earns higher ROCE, yet its 0.38 : 1 Acid-Test signals stock-trapped illiquidity, making Firm L safer",
          "Firm L is failing financially because its 16% ROCE sits six percentage points below Firm K's 22% ROCE",
          "Firm K should convert its 10-year bank loan into a short-term overdraft to boost its Acid-Test Ratio",
        ],
        answerIndex: 1,
        hints: [
          "Compare BOTH profitability (ROCE/OPM) AND short-term survival (Acid-Test in a slow-turnover bespoke kitchen sector!).",
          "Does a `1.9 : 1` Current Ratio hide a cash crisis when Acid-Test plunges to `0.38 : 1`?",
        ],
        explanation:
          "Although **Firm K** delivers superior margins and `22%` ROCE, its **0.38 : 1 Acid-Test Ratio** exposes severe stock-trapped illiquidity in a slow-turnover bespoke sector; **Firm L** combines healthy `1.15 : 1` liquidity with a strong `16%` ROCE (over triple the 5% bank rate). Converting a long-term loan into an overdraft would *worsen* liquidity.",
      },
      {
        id: "accounts-ratios-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "profitability-ratios",
        question:
          "A homeware Plc reports an **Operating Profit Margin of 18%** and **Overhead Expenses equal to 27% of Revenue**. What is its exact **Markup** percentage to **2 decimal places**?",
        options: ["45%", "55%", "81.82%", "32.73%"],
        answerIndex: 2,
        hints: [
          "Assume Revenue = `£100`. Then Operating Profit = `£18` and Overhead Expenses = `£27`, so `Gross Profit = £18 + £27 = £45`!",
          "Find Cost of Sales (`£100 − £45 = £55`), then calculate **Markup** = `(Gross Profit ÷ Cost of Sales) × 100`.",
        ],
        explanation:
          "Per £100 of Revenue, Gross Profit = `£18 + £27 = £45` (`GPM = 45%`), leaving Cost of Sales = `£100 − £45 = £55`. Therefore **Markup** = `(£45 ÷ £55) × 100 = 81.82%`. Stopping at `45%` gives GPM instead of Markup, while `32.73%` divides Operating Profit (`£18`) by Cost of Sales (`£55`).",
      },
    ],
  },
];
