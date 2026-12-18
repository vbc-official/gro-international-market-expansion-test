#!/usr/bin/env python3
"""Python runner and input validator for gro-international-market-expansion-test."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
