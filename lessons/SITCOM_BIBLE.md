# Margin Callers — Year 11 IGCSE Business Sitcom Bible

## Show Premise
**Margin Callers** is a mockumentary comedy set in **Room B4** (Enterprise & Case-Study Studio (Edexcel 4BS1), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 11 IGCSE Business** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `kai` | KAI LIM, 15 | `am_puck` | Year 11 aspiring founder · Confuses cash flow with profit daily. |
| `ms_ng` | MS NG | `bf_emma` | Head of IGCSE Business · Demands case-study context on every point. |
| `margin` | MARGIN | `bm_george` | Glowing balance sheet · Guards GPM, NPM and cash-flow forecasts. |
| `stake` | STAKEHOLDER | `af_bella` | Multi-interest orb · Switches from customer to shareholder mid-sentence. |
| `chart` | BREAK-EVEN | `af_sky` | Cost-and-revenue shield · Spots the margin of safety instantly. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "bus"]`.

## Visual Kit (`lessons/engine/bus.js`)
- `busDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `busTitle(parent, epLine)` — Cold-open / title card for **MARGIN CALLERS**.
- `busRoom(parent)` & `busStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `busCast(parent, kind, o)` — Animated cast puppets (`kai, ms_ng, margin, stake, chart`).
- `busCard`, `busSteps`, `busCompare`, `busStamp`, `busQuizScene(S, o)`.
