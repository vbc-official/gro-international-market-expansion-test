# Low-Cost Paid Smoke Tests for New Geographic Market Expansion (Chạy thử nghiệm quảng cáo chi phí thấp để thăm dò thị trường quốc tế mới)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-international-market-expansion-test` | **License:** MIT

- **EN:** Runs low-cost paid smoke tests in new countries or regions to validate demand, localized CAC, and conversion feasibility before committing heavy localization budgets.
- **VI:** **Chạy thử nghiệm quảng cáo chi phí thấp để thăm dò thị trường quốc tế mới** - Triển khai các chiến dịch thử nghiệm (smoke test) chi phí thấp tại quốc gia mới nhằm kiểm chứng nhu cầu, CAC bản địa hóa và tính khả thi chuyển đổi trước khi đầu tư lớn.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Low-Cost Paid Smoke Tests for New Geographic Market Expansion** (**Chạy thử nghiệm quảng cáo chi phí thấp để thăm dò thị trường quốc tế mới**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Leadership wants to expand into new international markets (e.g., UK, DACH, APAC, LATAM) without guessing which country to prioritize.
- Evaluating whether English-language assets work in a target market or full localization is mandatory.
- Estimating realistic local CPMs, CPCs, and landing page CVR before hiring regional teams.

**Sample Prompts (EN / VI):**
- *"Use `gro-international-market-expansion-test` to execute Low-Cost Paid Smoke Tests for New Geographic Market Expansion for my current project."*
- *"Áp dụng skill `gro-international-market-expansion-test` (Chạy thử nghiệm quảng cáo chi phí thấp để thăm dò thị trường quốc tế mới) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Low-Cost Paid Smoke Tests for New Geographic Market Expansion."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Validate demand and unit economics with a $1,000-$3,000 smoke test before building local infrastructure.
- Account for local shipping, duties, currency, payment methods, and tax compliance in the test.
- Score candidate markets using a weighted Demand x Unit Economics x Operational Feasibility matrix.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Candidate Target Markets** | 2-5 target countries/regions under consideration. |
| **Test Budget & Duration** | Dedicated smoke-test budget (typically $500-$1,500 per market over 14-21 days). |
| **Operational Readiness** | Local currency support, shipping rates/times, local payment methods (e.g., iDEAL, Klarna, Pix), and VAT/GST rules. |
| **Home-Market Baseline KPIs** | Current domestic CPM, CPC, CTR, and landing page CVR for cross-market benchmarking. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Candidate Target Markets": "<2-5 target countries/regions under consideration>",
  "Test Budget & Duration": "<Dedicated smoke-test budget (typically $500-$1,5>",
  "Operational Readiness": "<Local currency support, shipping rates/times, lo>",
  "Home-Market Baseline KPIs": "<Current domestic CPM, CPC, CTR, and landing page>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Pre-Screen Markets for Operational Blockers
  - Check shipping costs, customs duties, regulatory restrictions, and preferred local payment methods per market.
  - Eliminate markets where landed cost + shipping destroys gross margin.

### Step 2: Localize the Minimum Viable Funnel
  - Translate/localize ad copy and hero landing page messaging (native review, never raw unedited machine translation).
  - Display local currency, local social proof if available, and accurate shipping/delivery expectations.

### Step 3: Launch Controlled Paid Smoke Tests
  - Run identical campaign structures (e.g., High-Intent Search + Meta Prospecting) in each candidate market with equal budgets for 14-21 days.
  - Measure CPM, CPC, Outbound CTR, Add-to-Cart/Lead Rate, and Checkout Completion Rate.

### Step 4: Evaluate Demand and Friction Signals
  - Compare CTR and Cost per Qualified Lead/Cart across markets against your home-market baseline.
  - Inspect checkout drop-off to spot missing local payment methods or unexpected duty shocks.

### Step 5: Issue Go / No-Go Market Ranking
  - Rank markets by Projected Local LTV:CAC and operational readiness.
  - Recommend full localization and dedicated budget only for the top 1-2 validated markets.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Smoke Test Budget Floor: Aim for >= 300-500 clicks per market to get directional CTR and engagement data.
- Local Break-Even Check: Account for FX fees, local VAT/sales tax, and higher international shipping/return rates.
- Rule of Thumb: Test 1-2 new markets at a time cleanly rather than spreading $2k across 15 countries.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Running English-only US ads with '$' pricing and 'Free US Shipping' banners in non-English European markets.
- [!] Launching in a country without supporting its dominant local payment method, causing 80% checkout abandonment.
- [!] Using raw machine translation that produces awkward or untrustworthy headlines.

### Verification Checklist
- [ ] Pre-screened market feasibility scorecard (payments, duties, margin).
- [ ] 14-21 day smoke-test campaign setup and equal-budget matrix.
- [ ] Cross-market KPI comparison table (CPM, CPC, CTR, CVR, CAC).
- [ ] Go / No-Go expansion recommendation brief.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-international-market-expansion-test.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-international-market-expansion-test` (Windows) or `~/.gemini/config/plugins/gro-international-market-expansion-test` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-international-market-expansion-test/` into `.agents/skills/gro-international-market-expansion-test` or `.claude/skills/gro-international-market-expansion-test`.

### Repository Layout / Cấu trúc tệp
```text
gro-international-market-expansion-test/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-international-market-expansion-test/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
