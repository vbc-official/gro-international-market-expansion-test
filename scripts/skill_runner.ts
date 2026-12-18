import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "347",
  "slug": "gro-international-market-expansion-test",
  "title": "Low-Cost Paid Smoke Tests for New Geographic Market Expansion",
  "description": "Runs low-cost paid smoke tests in new countries or regions to validate demand, localized CAC, and conversion feasibility before committing heavy localization budgets.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Candidate Target Markets",
      "detail": "2-5 target countries/regions under consideration."
    },
    {
      "field": "Test Budget & Duration",
      "detail": "Dedicated smoke-test budget (typically $500-$1,500 per market over 14-21 days)."
    },
    {
      "field": "Operational Readiness",
      "detail": "Local currency support, shipping rates/times, local payment methods (e.g., iDEAL, Klarna, Pix), and VAT/GST rules."
    },
    {
      "field": "Home-Market Baseline KPIs",
      "detail": "Current domestic CPM, CPC, CTR, and landing page CVR for cross-market benchmarking."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Pre-Screen Markets for Operational Blockers",
      "actions": [
        "Check shipping costs, customs duties, regulatory restrictions, and preferred local payment methods per market.",
        "Eliminate markets where landed cost + shipping destroys gross margin."
      ]
    },
    {
      "stepTitle": "Localize the Minimum Viable Funnel",
      "actions": [
        "Translate/localize ad copy and hero landing page messaging (native review, never raw unedited machine translation).",
        "Display local currency, local social proof if available, and accurate shipping/delivery expectations."
      ]
    },
    {
      "stepTitle": "Launch Controlled Paid Smoke Tests",
      "actions": [
        "Run identical campaign structures (e.g., High-Intent Search + Meta Prospecting) in each candidate market with equal budgets for 14-21 days.",
        "Measure CPM, CPC, Outbound CTR, Add-to-Cart/Lead Rate, and Checkout Completion Rate."
      ]
    },
    {
      "stepTitle": "Evaluate Demand and Friction Signals",
      "actions": [
        "Compare CTR and Cost per Qualified Lead/Cart across markets against your home-market baseline.",
        "Inspect checkout drop-off to spot missing local payment methods or unexpected duty shocks."
      ]
    },
    {
      "stepTitle": "Issue Go / No-Go Market Ranking",
      "actions": [
        "Rank markets by Projected Local LTV:CAC and operational readiness.",
        "Recommend full localization and dedicated budget only for the top 1-2 validated markets."
      ]
    }
  ],
  "rules": [
    "Smoke Test Budget Floor: Aim for >= 300-500 clicks per market to get directional CTR and engagement data.",
    "Local Break-Even Check: Account for FX fees, local VAT/sales tax, and higher international shipping/return rates.",
    "Rule of Thumb: Test 1-2 new markets at a time cleanly rather than spreading $2k across 15 countries."
  ],
  "pitfalls": [
    "Running English-only US ads with '$' pricing and 'Free US Shipping' banners in non-English European markets.",
    "Launching in a country without supporting its dominant local payment method, causing 80% checkout abandonment.",
    "Using raw machine translation that produces awkward or untrustworthy headlines."
  ],
  "checklist": [
    "Pre-screened market feasibility scorecard (payments, duties, margin).",
    "14-21 day smoke-test campaign setup and equal-budget matrix.",
    "Cross-market KPI comparison table (CPM, CPC, CTR, CVR, CAC).",
    "Go / No-Go expansion recommendation brief."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
