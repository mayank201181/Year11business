import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "sources-cashflow-breakeven-p3",
    title: "Written Paper 3 — Investigating Small Business Finance (<50 Employees)",
    questions: [
      {
        id: "sources-cashflow-breakeven-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "internal-external-finance",
        question:
          "**Case Study — Willow & Wren Floristry (4 employees, sole trader):** Operating from a high-street shop in Exeter, Willow & Wren Floristry needs **£2,400** for just **3 weeks** to purchase bulk red roses ahead of Valentine's Day before customer till sales arrive.\n\n**Outline** one reason why an agreed **bank overdraft** is more suitable than a **5-year bank loan** for Willow & Wren Floristry. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "An overdraft charges flexible interest strictly on the exact days the shop's current account stays negative, matching a brief 3-week Valentine's rose-stock spike in Exeter instead of locking the florist into five years of needless loan repayments long after the flowers are sold.",
        markScheme: [
          {
            point: "Identifies a valid suitability advantage of a bank overdraft over a 5-year loan (short-term flexibility, interest charged only on days overdrawn, avoids multi-year debt commitment).",
            keywords: ["flexible", "negative", "days", "short-term", "needless"],
          },
          {
            point: "Applies explicitly to Willow & Wren Floristry's context (Exeter shop, Valentine's rose stock, 3-week seasonal spike or flowers sold).",
            keywords: ["exeter", "valentine", "roses", "flowers", "florist"],
          },
        ],
        commonError:
          "Stating generically that 'overdrafts are short-term and loans are long-term' without linking to Exeter's 3-week Valentine's rose stock (capped at 1/2!).",
        hints: [
          "Recall Edexcel's 2-mark *Outline* rule: 1 clear financial point + 1 explicit link to Willow & Wren Floristry!",
          "Match the 3-week rose purchase against paying 5 years of fixed loan interest after Valentine's Day passes.",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "costs-revenue-profit",
        question:
          "**Case Study — Bramble Cider Press (7 employees):** Bramble Cider Press in Somerset pays **£1,400 per month** in barn rent and insurance (Fixed Costs) and **£1.10 per bottle** for pressed apples, glass bottles and labels (Variable Cost). In October it makes and sells **2,000 bottles** at **£3.90 each**.\n\n**Calculate** Bramble Cider Press's **Total Costs** and **monthly profit** for October, showing your working. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Total Variable Costs = {{2000 * 1.10 = 2200}} (£2,200), so October Total Costs = {{1400 + 2200 = 3600}} (**£3,600**). Total Revenue = {{2000 * 3.90 = 7800}} (£7,800), giving October monthly profit = {{7800 - 3600 = 4200}} (**£4,200**).",
        markScheme: [
          {
            point: "Correctly calculates October Total Costs as £3,600 (`£1,400 + 2,000 × £1.10`).",
            keywords: ["3,600", "3600", "2,200", "2200"],
          },
          {
            point: "Correctly calculates October monthly profit as £4,200 (`£7,800 − £3,600`).",
            keywords: ["4,200", "4200", "7,800", "7800"],
          },
        ],
        commonError:
          "Stopping at Total Revenue (£7,800) or Total Contribution (£5,600) and forgetting to deduct £1,400 monthly barn Fixed Costs.",
        hints: [
          "Step 1: `Total Costs = Fixed Costs (£1,400) + (2,000 × £1.10)`.",
          "Step 2: `Total Revenue = 2,000 × £3.90`, then compute `Profit = TR − TC`.",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "**Explain** one disadvantage to a small business of relying solely on a **6-month cash-flow forecast** when planning its finances. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "A cash-flow forecast relies entirely on forward predictions rather than guaranteed bank figures. Unexpected external shocks — such as raw-material inflation, late-paying debtors or a sudden equipment breakdown — can quickly cause actual outflows to exceed predicted inflows. Consequently, managers who treat the forecast as certain may fail to arrange contingency overdraft cover and run into sudden insolvency.",
        markScheme: [
          {
            point: "AO1 Knowledge: Identifies that cash-flow forecast figures are estimates / predictions / assumptions rather than certainties.",
            keywords: ["predictions", "estimates", "assumptions", "guaranteed"],
          },
          {
            point: "AO3 Link 1: Explains how external shocks (supplier inflation, late-paying debtors, rival price cuts or breakdowns) distort actual cash inflows/outflows.",
            keywords: ["shocks", "inflation", "debtors", "breakdown", "late-paying"],
          },
          {
            point: "AO3 Link 2: Develops business consequence — unexpected cash deficit, missed bills, unarranged overdraft breach or insolvency.",
            keywords: ["contingency", "overdraft", "insolvency", "deficit", "certain"],
          },
        ],
        commonError:
          "Claiming cash-flow forecasts are useless because they ignore profit — instead build a 3-step logical chain showing how *estimation error* from external shocks triggers unplanned cash deficits!",
        hints: [
          "Edexcel 3-mark *Explain* = 1 point + 2 linked cause-and-effect steps (no case study needed).",
          "Chain: Built on estimates → External shock (e.g. late debtors or rising supplier bills) shifts real cash flows → Unplanned cash crunch / insolvency.",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "**Explain** why **contribution per unit** is used instead of **selling price** in the denominator of the **break-even output** formula. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Contribution per unit subtracts variable cost per unit from selling price (`SP − VC`), isolating the surplus generated by each extra item sold. Every unit must first cover its own direct materials and packaging outlays before anything remains to pay off fixed overheads like rent. Therefore, dividing fixed costs by full selling price would dangerously understate true break-even volume and mislead managers into trading at a hidden loss.",
        markScheme: [
          {
            point: "AO1 Knowledge: Defines contribution per unit as Selling Price minus Variable Cost per unit (`SP − VC`).",
            keywords: ["subtracts", "sp - vc", "surplus", "isolating"],
          },
          {
            point: "AO3 Link 1: Explains each unit sold must first pay for its own direct variable costs (materials/packaging) before paying Fixed Costs.",
            keywords: ["materials", "packaging", "overheads", "outlays"],
          },
          {
            point: "AO3 Link 2: Develops consequence — dividing Fixed Costs by Selling Price understates break-even output, risking unexpected losses.",
            keywords: ["understate", "mislead", "hidden loss", "dangerously"],
          },
        ],
        commonError:
          "Merely stating the formula `FC ÷ (SP − VC)` without explaining *why* variable cost must be deducted first or how using selling price underestimates break-even output.",
        hints: [
          "Start by defining `Contribution = SP − VC`.",
          "Explain what happens to the variable-cost slice of every sale before any money can pay fixed rent, then state the risk of dividing by Selling Price!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "**Case Study — Harbourside Bike Rental (6 employees, Brighton):** Study the 2-month cash-flow forecast extract:\n\n| (£) | April | May |\n|---|---|---|\n| Opening Balance | **(800)** | **X** |\n| Total Cash Inflows | 5,600 | 7,400 |\n| Total Cash Outflows | 5,100 | 6,200 |\n| Net Cash Flow | 500 | **Y** |\n| Closing Balance | **X** | **Z** |\n\n**Calculate** the missing figures **X**, **Y** and **Z**, and **outline** why Harbourside Bike Rental still ends April overdrawn despite achieving a positive Net Cash Flow. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "April Closing Balance (**X**) = {{-800 + 500 = -300}} (**`(£300)`**), which carries into May's Opening Balance. May Net Cash Flow (**Y**) = {{7400 - 6200 = 1200}} (**£1,200**). May Closing Balance (**Z**) = {{-300 + 1200 = 900}} (**£900**). Although the Brighton cycle shop takes in £500 more cash than it spends during April, that surplus is too small to wipe out its carried-forward −£800 deficit, leaving the bank account £300 overdrawn at month-end.",
        markScheme: [
          {
            point: "Correctly calculates X (April Closing / May Opening) = −£300 or `(£300)`.",
            keywords: ["-300", "(300)", "(£300)", "-£300"],
          },
          {
            point: "Correctly calculates Y (May Net Cash Flow) = £1,200 (`7,400 − 6,200`).",
            keywords: ["1,200", "1200"],
          },
          {
            point: "Correctly calculates Z (May Closing Balance) = £900 (`−300 + 1,200`).",
            keywords: ["900"],
          },
          {
            point: "Outlines why April stays negative — the +£500 net surplus is smaller than the −£800 carried-forward deficit at the Brighton cycle shop.",
            keywords: ["surplus", "wipe out", "carried-forward", "cycle", "deficit"],
          },
        ],
        commonError:
          "Treating `(800)` as positive `+£800`, giving `X = £1,300` and `Z = £2,500` — brackets ALWAYS signify a negative bank balance!",
        hints: [
          "Treat `(800)` as **−£800**: compute `X = −800 + 500` first.",
          "Compute `Y = 7,400 − 6,200`, then `Z = X + Y` (keep X's minus sign!).",
          "For mark 4, compare April's `−£800` starting deficit against April's `+£500` net surplus in Brighton bike-rental context.",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "**Case Study — TimberCraft Skateboards Ltd (12 employees, Bristol):** TimberCraft builds maple skateboard decks with monthly **Fixed Costs of £5,400**, **Variable Cost of £18 per deck**, and **Selling Price of £48 per deck**. Forecast monthly sales are **240 decks**.\n\n**Calculate** TimberCraft's monthly **break-even output**, **Margin of Safety**, and **forecast monthly profit**, and **state** the exact monthly financial outcome if a new Bristol rival cuts sales to **165 decks**. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Contribution per deck = {{48 - 18 = 30}} (£30), so monthly break-even output = {{5400 / 30 = 180}} (**180 decks**). Margin of Safety = {{240 - 180 = 60}} (**60 decks**). Forecast monthly profit = {{60 * 30 = 1800}} (**£1,800**). If competition pushes volume down to 165 decks, TimberCraft trades 15 decks below break-even (`165 − 180 = −15`), incurring a **monthly loss of £450** ({{-15 * 30 = -450}}).",
        markScheme: [
          {
            point: "Correctly calculates break-even output as 180 decks (`£5,400 ÷ £30` contribution).",
            keywords: ["180", "30"],
          },
          {
            point: "Correctly calculates Margin of Safety as 60 decks (`240 − 180`).",
            keywords: ["60"],
          },
          {
            point: "Correctly calculates forecast monthly profit as £1,800 (`60 × £30` or `£11,520 − £9,720`).",
            keywords: ["1,800", "1800"],
          },
          {
            point: "Identifies exact outcome at 165 decks: 15 decks short of break-even, making a £450 monthly loss.",
            keywords: ["450", "loss", "15", "below"],
          },
        ],
        commonError:
          "Dividing £5,400 Fixed Costs by the £48 Selling Price (`112.5` decks) instead of the £30 Contribution, which corrupts Margin of Safety and profit too!",
        hints: [
          "Find Contribution per deck (`£48 − £18 = £30`) FIRST before computing break-even (`£5,400 ÷ £30`).",
          "Margin of Safety = `240 − BEP`; multiply MoS by £30 for Profit.",
          "At 165 decks, calculate `(165 − 180) × £30` to quantify the exact loss!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "**Case Study — Cotswold Stoneware Studio (11 employees):** Cotswold Stoneware Studio hand-throws ceramic dinner sets. Recent hikes in council business rates and kiln-building insurance have lifted monthly **Fixed Costs by £1,200**, while clay and glaze costs per set remain unchanged. The pottery currently runs at only **40% of kiln capacity**.\n\n**Analyse** how raising ceramic dinner-set output from **40% to 80% of kiln capacity** affects Cotswold Stoneware Studio's **average unit cost** and **profitability**. *(6 marks — AO2 + AO3)*",
        marks: 6,
        modelAnswer:
          "Doubling ceramic production from 40% to 80% of kiln capacity spreads the studio's elevated monthly business rates and building insurance across twice as many stoneware dinner sets. Because fixed overheads per set fall by half while clay and glaze outlays per set stay steady, Cotswold Stoneware's average unit cost drops sharply through capacity utilisation economies, widening the profit margin earned on every full-price set sold.\n\nHowever, total variable outlays for clay, glaze and packaging still rise proportionally with every extra dinner set fired, meaning total costs climb even as unit cost falls. Higher kiln utilisation only translates into stronger studio profitability if Cotswold Stoneware actually secures enough retail or hospitality buyers for the extra sets without slashing selling prices or suffering cracked wastage in overcrowded firings.",
        markScheme: [
          {
            point: "AO2 Context (Strand 1): Applies to stoneware dinner sets, kiln capacity doubling (40% → 80%), business rates, building insurance and clay/glaze.",
            keywords: ["stoneware", "kiln", "rates", "glaze", "insurance"],
          },
          {
            point: "AO3 Mechanism (Strand 1): Explains Fixed Cost per dinner set halves when overheads are spread over double the output while VC per set stays constant.",
            keywords: ["spreads", "half", "steady", "overheads"],
          },
          {
            point: "AO3 Impact (Strand 1): Links lower Average Unit Cost directly to wider unit profit margins at constant retail price.",
            keywords: ["drops", "economies", "widening", "margin"],
          },
          {
            point: "AO2 Context (Strand 2): Contextualises clay/packaging variable rises and finding retail/hospitality buyers (or kiln firing wastage).",
            keywords: ["packaging", "hospitality", "buyers", "firings", "cracked"],
          },
          {
            point: "AO3 Mechanism (Strand 2): Distinguishes falling average unit cost from rising Total Variable Costs and Total Costs.",
            keywords: ["proportionally", "climb", "total variable", "outlays"],
          },
          {
            point: "AO3 Qualification (Strand 2): Explains profit only rises if extra dinner sets actually sell without heavy price markdowns or wastage.",
            keywords: ["translates", "slashing", "wastage", "secures"],
          },
        ],
        commonError:
          "Claiming that doubling kiln output cuts *Total* Costs or halves *Average* Unit Cost completely — remember only Fixed Cost per set halves while clay/glaze Variable Cost per set stays constant!",
        hints: [
          "Build TWO contextualised chains: Strand 1 = How spreading £1,200 higher rates/insurance across double the kiln output lowers Average Unit Cost and lifts unit profit margins.",
          "Strand 2 = Remember Total Variable Costs (clay/glaze) still rise with output, AND higher production only boosts profit if the extra dinner sets actually sell without discounting!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "breakeven-charts-mos",
        question:
          "**Case Study — Seabreeze Paddle Club (8 employees, Cornwall):** Seabreeze hires out coastal paddleboards at **£25 per session** (Variable Cost = **£5/session**; Fixed Costs = **£4,000/month**; Break-Even = **200 sessions**; summer bookings = **310 sessions**). Ahead of a quieter autumn, the owner considers raising the price to **£30 per session**.\n\n**Analyse** one benefit and one drawback to Seabreeze Paddle Club of raising its session price from £25 to £30, referring to its **break-even chart** and **Margin of Safety**. *(6 marks — AO2 + AO3)*",
        marks: 6,
        modelAnswer:
          "A major benefit of raising coastal paddleboard fees from £25 to £30 is lifting unit contribution from £20 to £25 (`£30 − £5`). On Seabreeze's break-even chart, the Total Revenue line pivots steeper upwards from `(0, 0)`, cutting monthly break-even output from 200 down to **160 sessions** (`£4,000 ÷ £25`). If Cornish bookings hold steady near 310 sessions, Margin of Safety widens from 110 to 150 sessions, protecting profitability against wet autumn weekends.\n\nConversely, a serious drawback is that coastal leisure hire in Cornwall faces price-elastic demand from budget-conscious holidaymakers who can switch to rival beaches or cheaper surf hire. Should the 20% fee hike deter visitors and cut monthly bookings sharply — say down to 180 sessions — Seabreeze's actual Margin of Safety would collapse from 110 down to just 20 sessions, slashing monthly profit from £2,200 to £500 despite the lower break-even threshold.",
        markScheme: [
          {
            point: "Benefit mechanism: Contribution rises from £20 to £25, pivoting Total Revenue steeper upwards from `(0, 0)` on the break-even chart.",
            keywords: ["pivots", "steeper", "contribution", "(0, 0)"],
          },
          {
            point: "Benefit quantification: Calculates new Break-Even Output falling from 200 to 160 sessions (`£4,000 ÷ £25`).",
            keywords: ["160", "20", "25"],
          },
          {
            point: "Benefit impact in context: Widens Margin of Safety (110 → 150 sessions if demand holds), shielding Cornwall club during wet autumn trading.",
            keywords: ["150", "cornish", "wet", "shielding", "widens"],
          },
          {
            point: "Drawback mechanism: Price-elastic coastal leisure demand causes holidaymakers to switch to rival beaches/hire shops.",
            keywords: ["price-elastic", "holidaymakers", "rival", "beaches", "switch"],
          },
          {
            point: "Drawback impact on Margin of Safety: Falling actual bookings shrink Margin of Safety sharply despite lower 160-session break-even.",
            keywords: ["collapse", "deter", "bookings", "shrink", "20%"],
          },
          {
            point: "Developed financial effect: Demonstrates monthly profit falls (e.g. from £2,200 down to £500 at 180 sessions) when volume drop outweighs higher unit contribution.",
            keywords: ["2,200", "500", "threshold", "slashing", "outweighs"],
          },
        ],
        commonError:
          "Assuming a lower break-even point (160 sessions) automatically guarantees higher profit — always evaluate **price elasticity of demand** causing actual bookings to drop!",
        hints: [
          "Paragraph 1 (Benefit): Calculate new Contribution (`£30 − £5 = £25`) and new BEP (`£4,000 ÷ £25 = 160 sessions`), describe TR pivoting steeper from `(0, 0)`, and explain wider Margin of Safety.",
          "Paragraph 2 (Drawback): Analyse Cornish holidaymakers switching to nearby rival beaches (**price-elastic demand**), showing how falling actual sessions can shrink Margin of Safety and total profit!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "internal-external-finance",
        question:
          "**Case Study — SparkLine EV Chargers Ltd (19 employees, Leeds):** SparkLine installs home EV charging points and needs **£32,000** for two diagnostic service vans (expected lifespan: **4 years**; heavy daily Yorkshire mileage causes rapid tyre and brake wear). Cash reserves are tight after rapid expansion, and interest rates sit at 6.5%. Directors are choosing between:\n- **Option 1 — Hire Purchase**: **15% deposit (£4,800)** upfront + **48 monthly payments of £690** (vans owned at Year 4; repairs paid by SparkLine)\n- **Option 2 — Leasing**: **£0 deposit** + **48 monthly rentals of £730**, including all servicing, tyres and breakdown cover (vans returned at Year 4)\n\n**Justify** which option *SparkLine EV Chargers Ltd* should choose. *(6 marks — shortened practice; in the 4BS1 exam a Justify question carries 9 marks)*",
        marks: 6,
        modelAnswer:
          "SparkLine EV Chargers Ltd should choose **Option 2 (Leasing)**. Over 48 months, leasing requires £0 upfront deposit and totals **£35,040** (`48 × £730`), saving **£4,800 in immediate cash** today and **£2,880 in total 4-year cash outflows** compared with Hire Purchase's **£37,920** (`£4,800 + 48 × £690`). Because SparkLine's cash reserves are already stretched after rapid Leeds expansion, avoiding the £4,800 deposit prevents an acute working-capital squeeze, while bundled servicing and tyre cover removes unpredictable maintenance bills from heavy Yorkshire installation mileage.\n\nConversely, Option 1 (Hire Purchase) grants permanent legal ownership of both vans after Year 4, giving SparkLine a resale asset that could offset its £2,880 extra cash outflow and avoid entering a fresh lease cycle. However, heavily worn high-mileage vans suffer steep depreciation and costly out-of-warranty brake and tyre repairs that fall solely on SparkLine under HP.\n\nOverall, leasing is decisively safer for a fast-growing 19-staff installer with tight liquidity (**AJIM**), protecting cash flow while fixing monthly vehicle overheads predictably. **It depends on** whether Year 4 resale value of heavily driven vans exceeds £2,880 plus four years of uninsured tyre and repair costs — if SparkLine drives extreme annual mileage, leasing's maintenance shield wins comfortably.",
        markScheme: [
          {
            point: "AJIM Answer & arithmetic comparison: Recommends Option 2 (Leasing) with accurate 4-year cash totals (£35,040 lease vs £37,920 HP; £2,880 cash saving).",
            keywords: ["35,040", "37,920", "2,880", "option 2"],
          },
          {
            point: "AO2 Context: Grounds liquidity and wear analysis in Leeds EV charger installs, tight reserves, £4,800 deposit and heavy Yorkshire mileage.",
            keywords: ["leeds", "yorkshire", "stretched", "squeeze", "4,800"],
          },
          {
            point: "AO3 Leasing advantage: Bundled servicing/tyre/breakdown cover eliminates surprise repair outflows and keeps monthly vehicle budgets predictable.",
            keywords: ["bundled", "unpredictable", "maintenance", "predictably", "shield"],
          },
          {
            point: "AO3 Counter-argument (Option 1 HP): Acknowledges legal ownership and Year 4 resale value under HP, weighed against heavy depreciation and repair risk.",
            keywords: ["ownership", "resale", "depreciation", "out-of-warranty"],
          },
          {
            point: "AO4 Decisive AJIM judgement: Clearly weighs short-term liquidity preservation against uncertain Year 4 asset equity.",
            keywords: ["overall", "decisively", "liquidity", "equity"],
          },
          {
            point: "AO4 'It depends on' condition: Ties final verdict to Year 4 resale proceeds relative to £2,880 extra outlay plus four years of actual repair costs.",
            keywords: ["it depends on", "exceeds", "uninsured", "extreme"],
          },
        ],
        commonError:
          "Ignoring the numerical comparison (`£35,040` vs `£37,920`) or claiming Hire Purchase is automatically cheaper simply because SparkLine owns the vans at Year 4 without factoring in tight cash reserves and high-mileage repairs!",
        hints: [
          "Calculate BOTH 4-year cash totals FIRST: HP = `£4,800 + (48 × £690) = £37,920` vs Lease = `48 × £730 = £35,040`!",
          "Link £0 deposit + bundled tyre/brake servicing directly to SparkLine's tight liquidity and heavy Yorkshire EV-install mileage.",
          "Close with **AJIM**: weigh Year 4 HP resale value against depreciation/repairs and state what the best choice **depends on**!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "breakeven-charts-mos",
        question:
          "**Case Study — Artisan Dough Co (15 employees, Manchester):** Artisan Dough Co bakes **14 different varieties** of fresh sourdough loaves, croissants and seasonal cakes sold to independent cafés and walk-in customers. Its founder wants to rely solely on a **single break-even chart** to decide whether to lease a second Manchester bakery kitchen.\n\n**Evaluate** the usefulness of **break-even analysis** to *Artisan Dough Co* when making this expansion decision. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "Break-even analysis offers valuable initial clarity for Artisan Dough Co by quantifying the minimum monthly sales volume needed to cover the second Manchester kitchen's fixed rent and oven lease. Running quick 'what-if' stress tests — such as modelling a 20% jump in butter or flour prices pivoting Total Cost steeper — helps the founder spot thin Margins of Safety early and present credible viability evidence to a commercial lender.\n\nHowever, relying solely on one break-even chart is severely flawed for a multi-product bakery. First, break-even is a single-product model that struggles across 14 pastries, sourdough loaves and cakes carrying wildly different prices and unit contributions. Second, the chart unrealistically assumes 100% of baked output sells at full price (`Output = Sales`), ignoring daily stale bakery wastage and late-afternoon discount markdowns that curve Total Revenue downwards. Third, straight Total Cost lines overlook bulk flour discounts at larger Manchester kitchen volumes.\n\nOverall, break-even analysis is a helpful **starting screening tool** rather than a standalone decision-maker (**AJIM**), because multi-product complexity and perishable wastage can turn a paper profit into real losses. **It depends on** pairing break-even estimates with accurate Manchester footfall market research and a 6-month cash-flow forecast to confirm liquid cash covers upfront kitchen setup outflows.",
        markScheme: [
          {
            point: "Case FOR usefulness: Quantifies minimum volume to cover new Manchester rent/oven lease, enables 'what-if' flour/butter cost stress tests and supports bank loan applications.",
            keywords: ["clarity", "stress tests", "butter", "oven", "lender", "viability"],
          },
          {
            point: "Limitation 1 (Multi-product): Identifies single-product constraint across 14 bakery lines with varying prices and contributions.",
            keywords: ["multi-product", "single-product", "varying", "contributions", "14"],
          },
          {
            point: "Limitation 2 (Output = Sales & perishables): Explains stale unsold bakery wastage and late-day markdowns violate the 100% full-price sales assumption.",
            keywords: ["stale", "wastage", "markdowns", "perishable", "output = sales"],
          },
          {
            point: "Limitation 3 (Linearity): Notes bulk flour discounts flatten real Total Cost lines rather than staying strictly linear.",
            keywords: ["bulk", "flour", "straight", "curve"],
          },
          {
            point: "Decisive AJIM verdict: Judges break-even useful as a preliminary screening guide but unsafe as the sole decision tool.",
            keywords: ["overall", "screening", "standalone", "paper profit"],
          },
          {
            point: "AO4 'It depends on' condition: Recommends combining break-even with a 6-month cash-flow forecast and reliable Manchester demand research.",
            keywords: ["it depends on", "cash-flow forecast", "footfall", "research"],
          },
        ],
        commonError:
          "Listing generic textbook flaws of break-even without linking directly to Artisan Dough Co's *14 varieties*, *perishable stale pastries*, and *second Manchester kitchen*!",
        hints: [
          "Paragraph 1: Explain why break-even helps (covering extra Manchester rent/oven lease, 'what-if' ingredient stress tests, convincing banks).",
          "Paragraph 2: Apply 3 sharp limitations in context — 14 product lines (single-product flaw), stale unsold pastries (`Output = Sales` flaw), and bulk flour discounts / late-day markdowns (linearity flaw).",
          "Paragraph 3: Deliver a crisp **AJIM** judgement + *'It depends on...'* pairing with a cash-flow forecast and footfall research!",
        ],
      },
    ],
  },
  {
    id: "sources-cashflow-breakeven-p4",
    title: "Written Paper 4 — Investigating Large Business Finance (>250 Employees)",
    questions: [
      {
        id: "sources-cashflow-breakeven-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "internal-external-finance",
        question:
          "**Case Study — BritRail Freight PLC (1,850 employees):** BritRail Freight PLC plans to spend **£42 million** upgrading diesel locomotives to electric rail traction expected to operate for **20 years**, while paying **£1.4 million monthly** in train-driver wages and track electricity.\n\n**Outline** the difference between **capital expenditure** and **revenue expenditure** for BritRail Freight PLC. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Capital expenditure is spending on long-term non-current assets lasting over one year, such as BritRail Freight's £42 million 20-year electric locomotives. In contrast, revenue expenditure covers day-to-day running expenses consumed within 12 months, such as the £1.4 million monthly bill for train-driver wages and track power.",
        markScheme: [
          {
            point: "Defines capital expenditure (non-current assets lasting > 1 year) applied to the £42 million 20-year electric locomotives.",
            keywords: ["non-current", "locomotives", "42 million", "20-year"],
          },
          {
            point: "Defines revenue expenditure (day-to-day running costs consumed within 12 months) applied to £1.4 million monthly driver wages / track electricity.",
            keywords: ["day-to-day", "12 months", "wages", "track", "1.4 million"],
          },
        ],
        commonError:
          "Assuming 'revenue expenditure' means sales revenue earned by BritRail Freight PLC — revenue expenditure is a *cost* (short-term running expenses), NOT sales income!",
        hints: [
          "Contrast assets lasting **> 1 year** (capital) against running expenses consumed **within 12 months** (revenue).",
          "Attach one exact example from BritRail Freight PLC to each definition for full 2/2 marks!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "breakeven-charts-mos",
        question:
          "**Case Study — Apex Appliance Group PLC (920 employees):** Apex manufactures cordless vacuum cleaners at its Midlands factory. Quarterly **break-even output is 12,500 vacuums**, and actual Q3 sales reach **17,000 vacuums**.\n\n**Calculate** Apex Appliance Group PLC's Q3 **Margin of Safety** (in vacuums) and **outline** what this figure tells its factory directors. *(2 marks)*",
        marks: 2,
        modelAnswer:
          "Q3 Margin of Safety = {{17000 - 12500 = 4500}} (**4,500 vacuums**). This buffer shows Midlands directors that quarterly cordless-vacuum demand could drop by up to 4,500 units before the plant stops making profit and enters a loss.",
        markScheme: [
          {
            point: "Correctly calculates Q3 Margin of Safety as 4,500 vacuums (`17,000 − 12,500`).",
            keywords: ["4,500", "4500"],
          },
          {
            point: "Outlines meaning in context — quarterly cordless-vacuum sales can fall by up to 4,500 units before the Midlands plant incurs a loss.",
            keywords: ["buffer", "drop", "loss", "midlands", "plant"],
          },
        ],
        commonError:
          "Adding 17,000 and 12,500 (`29,500`) or calling 4,500 vacuums '£4,500 profit' — Margin of Safety is measured in *units* (vacuums), not pounds!",
        hints: [
          "Apply `Margin of Safety = Actual Output − Break-Even Output`.",
          "Explain clearly what a 4,500-vacuum cushion means for Apex's Midlands factory before losses begin.",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "**Explain** why a large manufacturer's **average unit cost** falls as factory output increases towards full capacity (assuming Fixed Costs and Variable Cost per unit stay unchanged). *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Fixed overheads such as factory rent, insurance and management salaries stay constant in total regardless of production volume. As output climbs towards full capacity, that unchanging fixed bill is divided across far more units, causing fixed cost per item to drop continuously while variable cost per unit remains flat. Consequently, total cost divided by output (`Average Unit Cost`) decreases, improving price competitiveness and profit margins.",
        markScheme: [
          {
            point: "AO1 Knowledge: States Fixed Costs (e.g. rent/salaries/insurance) remain constant in total while output rises.",
            keywords: ["overheads", "rent", "salaries", "unchanging", "constant"],
          },
          {
            point: "AO3 Link 1: Explains spreading Fixed Costs over larger output lowers Fixed Cost per unit while Variable Cost per unit stays flat.",
            keywords: ["divided", "drop", "flat", "spreading", "per item"],
          },
          {
            point: "AO3 Link 2: Connects lower `TC ÷ Output` (Average Unit Cost) to stronger competitiveness or wider profit margins.",
            keywords: ["competitiveness", "margins", "decreases", "divided by output"],
          },
        ],
        commonError:
          "Claiming that *Fixed Costs themselves* decrease or that *Variable Cost per unit* drops to zero — Fixed Costs stay unchanged in total; it is Fixed Cost **per unit** that falls!",
        hints: [
          "Recall `Average Unit Cost = (Fixed Costs ÷ Output) + Variable Cost per unit`.",
          "3-step chain: Total FC stays constant → Divided across more units so FC per unit falls → Average Unit Cost drops, boosting margins/competitiveness!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "**Explain** how offering **early-settlement cash discounts** to business customers can improve a large manufacturer's **cash flow** while reducing its **profitability**. *(3 marks)*",
        marks: 3,
        modelAnswer:
          "Offering a small settlement discount (such as 3% off for paying within 10 days rather than 60) incentivises trade debtors to transfer cash weeks earlier. Faster receivable inflows lift monthly closing bank balances and cut reliance on costly bank overdrafts. However, accepting 3% less money per invoice trims total sales revenue while production costs remain unchanged, squeezing overall net profit margins.",
        markScheme: [
          {
            point: "AO1 Knowledge: Explains early-settlement discount encourages credit customers/debtors to pay invoices much sooner.",
            keywords: ["debtors", "incentivises", "earlier", "sooner", "10 days"],
          },
          {
            point: "AO3 Cash-flow benefit: Faster inflows boost closing bank balances and reduce overdraft charges/insolvency risk.",
            keywords: ["receivable", "closing", "overdrafts", "inflows"],
          },
          {
            point: "AO3 Profitability trade-off: Lower cash collected per invoice cuts sales revenue against unchanged costs, compressing profit margins.",
            keywords: ["trims", "squeezing", "margins", "unchanged", "3%"],
          },
        ],
        commonError:
          "Explaining only the cash-flow benefit and forgetting to explain *why* profitability falls (revenue falls while costs stay identical).",
        hints: [
          "Cover the cash-flow side first: why do credit debtors pay invoices weeks earlier, and what does that do to closing bank balances?",
          "Then cover the profitability trade-off: collecting e.g. 3% less per invoice lowers sales revenue while production costs stay unchanged!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "costs-revenue-profit",
        question:
          "**Case Study — VeloTech Cycles PLC (480 employees):** VeloTech operates a Coventry electric-bike plant with **quarterly** (3-month) Fixed Costs of **£900,000**, **Variable Cost of £420 per e-bike**, and **Selling Price of £720 per e-bike**. Over the **full 12-month year**, it manufactures and sells **16,000 e-bikes**.\n\n**Calculate** VeloTech Cycles PLC's **annual Total Costs**, **Average Unit Cost**, and **annual profit**, showing full working. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Annual Fixed Costs (4 quarters) = {{900000 * 4 = 3600000}} (**£3,600,000**). Annual Total Variable Costs = {{16000 * 420 = 6720000}} (£6,720,000), so **annual Total Costs** = {{3600000 + 6720000 = 10320000}} (**£10,320,000**). **Average Unit Cost** = {{10320000 / 16000 = 645}} (**£645** per e-bike). Annual Total Revenue = {{16000 * 720 = 11520000}} (£11,520,000), giving **annual profit** = {{11520000 - 10320000 = 1200000}} (**£1,200,000**).",
        markScheme: [
          {
            point: "Converts quarterly Fixed Costs to annual Fixed Costs: `£900,000 × 4 = £3,600,000`.",
            keywords: ["3,600,000", "3600000", "4 quarters"],
          },
          {
            point: "Correctly calculates annual Total Costs = £10,320,000 (`£3,600,000 + £6,720,000`).",
            keywords: ["10,320,000", "10320000", "6,720,000", "6720000"],
          },
          {
            point: "Correctly calculates Average Unit Cost = £645 per e-bike (`£10,320,000 ÷ 16,000`).",
            keywords: ["645"],
          },
          {
            point: "Correctly calculates annual profit = £1,200,000 (`£11,520,000 − £10,320,000`).",
            keywords: ["1,200,000", "1200000", "11,520,000", "11520000"],
          },
        ],
        commonError:
          "Forgetting to multiply **quarterly** Fixed Costs (£900,000) by **4** (or multiplying by 12 instead of 4!), which ruins Total Costs, Average Cost and annual profit.",
        hints: [
          "TIME-PERIOD CHECK: 1 year = **4 quarters** → Annual FC = `£900,000 × 4 = £3,600,000`!",
          "Add Annual TVC (`16,000 × £420 = £6,720,000`) to get Annual TC, then divide by 16,000 for Average Unit Cost.",
          "Compute Annual Revenue (`16,000 × £720`) minus Annual TC for Annual Profit.",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "**Case Study — SunPeak Panels PLC (640 employees):** SunPeak builds commercial solar panels at its Newcastle plant with monthly **Fixed Costs of £480,000**, **Variable Cost of £65 per panel**, and **Selling Price of £145 per panel**. Directors set a monthly **target profit of £200,000**.\n\n**Calculate** SunPeak Panels PLC's monthly **break-even output** and the **monthly output needed to hit its £200,000 target profit**, showing full working. *(4 marks)*",
        marks: 4,
        modelAnswer:
          "Contribution per panel = {{145 - 65 = 80}} (**£80**). Monthly **break-even output** = {{480000 / 80 = 6000}} (**6,000 panels**). To achieve the £200,000 goal, required total contribution = {{480000 + 200000 = 680000}} (**£680,000**), so **target-profit output** = {{680000 / 80 = 8500}} (**8,500 panels**).",
        markScheme: [
          {
            point: "Correctly calculates Contribution per panel = £80 (`£145 − £65`).",
            keywords: ["80"],
          },
          {
            point: "Correctly calculates monthly break-even output = 6,000 panels (`£480,000 ÷ £80`).",
            keywords: ["6,000", "6000"],
          },
          {
            point: "Adds Fixed Costs + Target Profit = £680,000 (`£480,000 + £200,000`) in the target-output numerator.",
            keywords: ["680,000", "680000"],
          },
          {
            point: "Correctly calculates target-profit output = 8,500 panels (`£680,000 ÷ £80`).",
            keywords: ["8,500", "8500"],
          },
        ],
        commonError:
          "Dividing £200,000 target profit alone by £80 (`2,500` panels) and forgetting to add the 6,000 break-even panels needed to cover Fixed Costs first!",
        hints: [
          "Step 1: Find Contribution per panel (`£145 − £65 = £80`) and divide £480,000 by £80.",
          "Step 2: Apply `(Fixed Costs + Target Profit) ÷ Contribution` = `(£480,000 + £200,000) ÷ £80`!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "cash-flow-forecasting",
        question:
          "**Case Study — NordicTimber Packaging PLC (780 employees):** NordicTimber supplies corrugated shipping boxes to European supermarkets on **90-day trade credit**. Booming e-commerce deliveries lifted half-year net profit by **28%**, yet its bank balance dropped from £2.1m down to **(£1.4m)** because paper-pulp mills insist on payment within **14 days**.\n\n**Analyse** why *NordicTimber Packaging PLC* faces a **cash-flow crisis despite 28% profit growth**, and **analyse** one practical remedy that preserves its European supermarket contracts. *(6 marks — AO2 + AO3)*",
        marks: 6,
        modelAnswer:
          "NordicTimber is suffering from **overtrading** driven by a 76-day working-capital mismatch. Delivering surging e-commerce box orders immediately books sales revenue and +28% accounting profit on the income statement, yet liquid cash from European supermarket chains does not arrive for three full months. Meanwhile, NordicTimber must pay paper-pulp mills within 14 days alongside payroll for 780 staff, causing immediate cash outflows to swamp inflows and swinging the bank balance by £3.5m into a `(£1.4m)` deficit.\n\nTo restore liquidity without alienating key supermarket buyers by slashing their 90-day credit, NordicTimber could negotiate extended **45–60 day supplier trade credit** with its paper-pulp mills (leveraging its higher bulk-order volumes) or use **selective debt factoring** on a portion of supermarket invoices. Delaying pulp outflows or advancing 85–90% immediate cash bridges the working-capital gap, clearing the `(£1.4m)` overdraft while retaining vital long-term grocery contracts.",
        markScheme: [
          {
            point: "Cause identified (AO1/AO3): Identifies overtrading and timing mismatch — profit is booked on invoicing while cash arrives 90 days later.",
            keywords: ["overtrading", "mismatch", "income statement", "three full months", "76-day"],
          },
          {
            point: "Cause context (AO2): Applies directly to corrugated boxes, paper-pulp mills (14 days), 780 staff payroll and £3.5m swing into `(£1.4m)`.",
            keywords: ["pulp", "780", "payroll", "3.5m", "swamp"],
          },
          {
            point: "Cause impact (AO3): Explains why surging sales drain liquid bank reserves into overdraft/insolvency risk despite +28% profit.",
            keywords: ["deficit", "outflows", "inflows", "liquid"],
          },
          {
            point: "Remedy identified: Proposes extending supplier trade credit with pulp mills (45–60 days) OR debt factoring / agreed overdraft facility.",
            keywords: ["45", "60 day", "factoring", "overdraft", "extended"],
          },
          {
            point: "Remedy mechanics: Explains how delaying pulp payments or advancing 85–90% invoice cash narrows the working-capital gap.",
            keywords: ["delaying", "advancing", "85", "bridges", "working-capital"],
          },
          {
            point: "Remedy strategic protection (AO2): Explicitly protects European supermarket relationships by keeping their 90-day terms intact.",
            keywords: ["alienating", "grocery", "retaining", "intact"],
          },
        ],
        commonError:
          "Recommending slashing supermarket credit from 90 days to 7 days — powerful European supermarket chains would simply switch to rival box makers, breaking the prompt's explicit constraint!",
        hints: [
          "Paragraph 1 (Cause): Contrast **90-day supermarket inflows** against **14-day paper-pulp outflows** + 780 staff wages (**overtrading**; £3.5m cash swing despite +28% profit!).",
          "Paragraph 2 (Remedy): Keep supermarkets' 90-day terms intact — instead negotiate longer **supplier trade credit** with pulp mills OR use **debt factoring / agreed overdraft** to bridge the gap!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "breakeven-calculation",
        question:
          "**Case Study — AeroSeat Systems PLC (1,150 employees, Derby):** AeroSeat builds aircraft cabin seats with monthly **Fixed Costs of £1,800,000**, **Variable Cost of £450 per seat**, and **Selling Price of £950 per seat**, currently producing and selling **7,000 seats per month**. Installing robotic welding arms would raise monthly Fixed Costs by **£600,000** while cutting Variable Cost to **£350 per seat** (Selling Price stays £950).\n\n**Analyse** the financial impact of installing robotic welding arms on AeroSeat Systems PLC's **break-even output**, **Margin of Safety**, and **monthly profit** at 7,000 seats. *(6 marks — AO2 + AO3)*",
        marks: 6,
        modelAnswer:
          "Before automation, AeroSeat's contribution is **£500 per seat** (`£950 − £450`), giving a monthly break-even output of **3,600 seats** (`£1,800,000 ÷ £500`), a Margin of Safety of **3,400 seats** (`7,000 − 3,600`), and monthly profit of **£1,700,000** (`3,400 × £500`). Installing robotic welding arms lifts unit contribution by £100 to **£600 per seat** (`£950 − £350`), pushing monthly profit at 7,000 Derby seats up by **£100,000** to **£1,800,000** (`£700,000` variable-cost savings minus `£600,000` extra fixed cost).\n\nHowever, because monthly Fixed Costs climb to **£2,400,000**, AeroSeat's break-even output rises by **400 seats** to **4,000 seats** (`£2,400,000 ÷ £600`), narrowing its Margin of Safety from **3,400 down to 3,000 seats**. Consequently, while automation boosts profits when aircraft demand exceeds 6,000 seats, the higher fixed overhead exposes Derby operations to steeper losses if an aviation downturn slashes airline seat orders.",
        markScheme: [
          {
            point: "Baseline calculations: Old contribution = £500/seat, Old BEP = 3,600 seats, Old Profit = £1,700,000.",
            keywords: ["3,600", "3600", "1,700,000", "1700000"],
          },
          {
            point: "Post-automation contribution & profit: New contribution = £600/seat; New Profit rises by £100,000 to £1,800,000 at 7,000 seats.",
            keywords: ["600", "1,800,000", "1800000", "100,000"],
          },
          {
            point: "Post-automation break-even: New FC = £2,400,000 → New BEP rises by 400 seats to 4,000 seats (`£2,400,000 ÷ £600`).",
            keywords: ["2,400,000", "4,000", "4000", "400"],
          },
          {
            point: "Margin of Safety impact: Margin of Safety narrows from 3,400 seats down to 3,000 seats.",
            keywords: ["3,400", "3,000", "narrowing", "narrows"],
          },
          {
            point: "AO2 Context: Applies the trade-off directly to Derby cabin-seat production and cyclical aviation/airline orders.",
            keywords: ["derby", "aviation", "airline", "downturn"],
          },
          {
            point: "AO3 Trade-off analysis: Contrasts higher upside profit above 6,000 seats against heightened fixed-cost downside risk in a slump.",
            keywords: ["6,000", "steeper", "exposes", "overhead"],
          },
        ],
        commonError:
          "Seeing profit rise by £100,000 and assuming Break-Even Output must have *fallen* — here BEP actually *rises* (+400 seats) because the £600,000 Fixed Cost jump outweighs the £100 contribution boost at low volumes!",
        hints: [
          "Calculate Baseline first: Contribution = £500, BEP = `1,800,000 ÷ 500 = 3,600`, MoS = `3,400`, Profit = `£1,700,000`.",
          "Calculate Robotic plan: New FC = `£2,400,000`, New Contribution = `£600` → New BEP = `4,000` (+400!), New MoS = `3,000`, New Profit = `£1,800,000` (+£100k!).",
          "Explain BOTH sides of the trade-off: higher profit at 7,000 seats vs higher break-even risk during an aviation slump!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "internal-external-finance",
        question:
          "**Case Study — Meridian Logistics PLC (2,400 employees):** Meridian operates 14 UK distribution hubs and needs **£40 million** to build a chilled-food depot in Birmingham. It holds **£46 million in retained-profit cash reserves**, though institutional PLC shareholders recently protested two years of thin dividends. Directors are choosing between:\n- **Option 1 — Sale-and-leaseback**: Sell its freehold Manchester hub for **£40 million** and lease it back for **20 years at £3.2 million/year rent**\n- **Option 2 — Retained profit**: Spend **£40 million** of its cash reserves, cutting shareholder dividends for two further years\n\n**Justify** which option *Meridian Logistics PLC* should choose. *(6 marks — shortened practice; in the 4BS1 exam a Justify question carries 9 marks)*",
        marks: 6,
        modelAnswer:
          "The board should select **sale-and-leaseback** rather than exhausting nearly all of Meridian's cash reserves. Unlocking £40 million from the Manchester freehold preserves the PLC's £46 million liquidity cushion for unexpected fuel or wage shocks across its 14 UK hubs, while allowing directors to keep paying steady annual dividends that prevent angry institutional shareholders from dumping shares and depressing the share price.\n\nConversely, retained profit avoids bank interest and preserves freehold ownership of the Manchester hub, saving Meridian from committing to **£64 million** in cumulative rent outflows (`20 × £3.2m`) that permanently raise fixed costs and break-even output. Yet draining cash reserves from £46 million down to just **£6 million** leaves a 2,400-employee PLC dangerously exposed to a short-term working-capital crunch alongside a third consecutive year of shareholder dividend backlash.\n\nOverall, sale-and-leaseback protects Meridian's balance-sheet liquidity and investor confidence during Birmingham's expansion (**AJIM**), provided chilled-food contracts generate annual returns comfortably above the £3.2m leaseback rent. **It depends on** whether directors can negotiate a **hybrid** split — e.g. £20m retained profit plus a modest commercial mortgage — preserving both Manchester's freehold and adequate PLC cash reserves.",
        markScheme: [
          {
            point: "AJIM Answer: Makes a decisive recommendation (Option 1 Sale-and-leaseback OR well-argued Option 2 Retained profit) in the opening sentence.",
            keywords: ["select", "recommend", "rather than", "should choose"],
          },
          {
            point: "AO2 Context: Applies directly to Birmingham chilled depot, Manchester freehold, £46m → £6m cash buffer, 2,400 staff and institutional PLC dividends.",
            keywords: ["birmingham", "manchester", "6 million", "institutional", "cushion"],
          },
          {
            point: "Analysis of Sale-and-leaseback: Preserves £46m liquidity and steady PLC dividends, weighed against losing freehold ownership and £64m (`20 × £3.2m`) permanent fixed rent raising break-even.",
            keywords: ["64 million", "permanent", "permanently", "freehold", "share price"],
          },
          {
            point: "Analysis of Retained profit: Zero interest/rent and retains Manchester hub, weighed against draining liquidity to £6m and triggering institutional shareholder backlash.",
            keywords: ["exhausting", "draining", "backlash", "working-capital"],
          },
          {
            point: "Decisive AJIM weighing: Explicitly weighs immediate liquidity/investor risk against long-run £3.2m/year fixed rent burden.",
            keywords: ["overall", "confidence", "comfortably", "returns"],
          },
          {
            point: "AO4 'It depends on' contingency: Evaluates chilled-depot return exceeding £3.2m rent OR proposing a hybrid mix (retained profit + commercial mortgage).",
            keywords: ["it depends on", "hybrid", "mortgage", "adequate"],
          },
        ],
        commonError:
          "Describing retained profit as 'completely free with no drawbacks' — here spending £40m of £46m reserves leaves just £6m cash for a 2,400-staff PLC AND cuts dividends for angry institutional shareholders!",
        hints: [
          "Pick ONE option in sentence 1 (**A**nswer), then quantify BOTH sides: `20 × £3.2m = £64m` cumulative leaseback rent vs draining £46m reserves down to just `£6m`!",
          "Remember PLC stakeholders: cutting dividends again risks institutional investors selling shares and crashing the share price.",
          "Close with **AJIM** + an *'It depends on...'* factor (e.g. chilled-depot profitability vs £3.2m rent, or a hybrid partial retained profit + mortgage)!",
        ],
      },
      {
        id: "sources-cashflow-breakeven-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "breakeven-charts-mos",
        question:
          "**Case Study — ClearTone Audio PLC (860 employees):** ClearTone sells noise-cancelling headphones (**Fixed Costs = £1,500,000/month**; **Variable Cost = £45/unit**; **Selling Price = £120/unit**; current sales = **28,000 units/month**; Break-Even = **20,000 units**; Profit = **£600,000/month**). A rival launches a cheaper headset, prompting two proposals:\n- **Proposal A**: Cut Selling Price to **£105/unit** (marketing forecasts monthly volume jumps to **36,000 units**)\n- **Proposal B**: Keep Selling Price at **£120/unit** and spend an extra **£300,000/month** on brand advertising (Fixed Cost), keeping monthly sales steady at **28,000 units**\n\n**Evaluate** which proposal *ClearTone Audio PLC* should choose using **break-even, Margin of Safety and profit** calculations. *(6 marks — shortened practice; in the 4BS1 exam an Evaluate question carries 12 marks)*",
        marks: 6,
        modelAnswer:
          "ClearTone Audio PLC should choose **Proposal B (brand advertising at £120)** for safer medium-term brand defence, despite Proposal A's higher forecast profit on paper. Under **Proposal A**, cutting price to £105 trims unit contribution from £75 to **£60**, pivoting Total Revenue flatter and pushing break-even up to **25,000 units** (`£1,500,000 ÷ £60`). If volume truly jumps to 36,000 headphones, Margin of Safety widens to **11,000 units** and profit climbs to **£660,000** (`11,000 × £60`). However, if rivals match the £15 discount and volume stalls at 28,000 units, Margin of Safety plunges to 3,000 units and profit collapses to **£180,000** (`3,000 × £60`), permanently damaging ClearTone's premium audio image.\n\nUnder **Proposal B**, raising Fixed Costs to **£1,800,000** shifts Total Cost parallel upwards, lifting break-even to **24,000 units** (`£1,800,000 ÷ £75`), halving Margin of Safety to **4,000 units** and cutting immediate profit to **£300,000** (`4,000 × £75`). Crucially, keeping the £75 contribution intact avoids a destructive headphone price war and protects long-run pricing power once the temporary advertising burst tapers off.\n\nOverall, Proposal B sacrifices short-run profit (£300,000 vs £660,000) to avoid catastrophic downside risk (£180,000) and brand erosion (**AJIM**). **It depends on** **price elasticity of demand** and rival retaliation: only if market research proves ClearTone's headphones are highly price elastic and rivals cannot match £105 would Proposal A outperform.",
        markScheme: [
          {
            point: "Proposal A arithmetic: Contribution = £60, New BEP = 25,000 units, Forecast MoS = 11,000 units, Forecast Profit = £660,000.",
            keywords: ["60", "25,000", "11,000", "660,000"],
          },
          {
            point: "Proposal B arithmetic: New FC = £1,800,000, Contribution = £75, New BEP = 24,000 units, MoS = 4,000 units, Profit = £300,000.",
            keywords: ["24,000", "4,000", "300,000", "1,800,000"],
          },
          {
            point: "Break-even chart shifts applied: Proposal A pivots TR flatter; Proposal B shifts FC/TC parallel upwards.",
            keywords: ["flatter", "parallel", "upwards", "pivoting"],
          },
          {
            point: "Risk & brand evaluation in context: Highlights price-war retaliation risk (profit collapsing to £180,000 at 28,000 units) and premium headphone brand erosion vs temporary advertising.",
            keywords: ["180,000", "price war", "premium", "erosion", "stalls"],
          },
          {
            point: "Decisive AJIM verdict: Takes a clear stance weighing paper upside (£660k) against downside risk and long-run £75 contribution protection.",
            keywords: ["overall", "should choose", "downside", "sacrifices"],
          },
          {
            point: "AO4 'It depends on' condition: Links final decision explicitly to price elasticity of demand and whether the budget rival retaliates.",
            keywords: ["it depends on", "elasticity", "retaliation", "outperform"],
          },
        ],
        commonError:
          "Blindly picking Proposal A just because £660,000 > £300,000 without calculating what happens if the rival matches the £105 price cut (`£180,000` profit!) or linking chart shifts (flatter TR vs upward TC)!",
        hints: [
          "Compute BOTH proposals fully: Proposal A (`BEP = 25,000`, `MoS = 11,000`, `Profit = £660,000` — OR only `£180,000` if volume stays 28,000!) vs Proposal B (`BEP = 24,000`, `MoS = 4,000`, `Profit = £300,000`).",
          "Connect both to break-even chart geometry: Proposal A pivots TR flatter, whereas Proposal B shifts FC & TC parallel upwards.",
          "Finish with **AJIM**: evaluate **price elasticity of demand**, rival price-war retaliation, and premium headphone brand image!",
        ],
      },
    ],
  },
];
