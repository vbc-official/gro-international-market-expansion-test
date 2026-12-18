#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="347"
SKILL_SLUG="gro-international-market-expansion-test"
REPO_URL="https://github.com/vbc-official/gro-international-market-expansion-test.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Candidate Target Markets" "2-5 target countries/regions under consideration."
  printf '  - %s: %s\n' "Test Budget & Duration" "Dedicated smoke-test budget (typically $500-$1,500 per market over 14-21 days)."
  printf '  - %s: %s\n' "Operational Readiness" "Local currency support, shipping rates/times, local payment methods (e.g., iDEAL, Klarna, Pix), and VAT/GST rules."
  printf '  - %s: %s\n' "Home-Market Baseline KPIs" "Current domestic CPM, CPC, CTR, and landing page CVR for cross-market benchmarking."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Pre-screened market feasibility scorecard (payments, duties, margin)."
  printf '%s\n' "2. [ ] 14-21 day smoke-test campaign setup and equal-budget matrix."
  printf '%s\n' "3. [ ] Cross-market KPI comparison table (CPM, CPC, CTR, CVR, CAC)."
  printf '%s\n' "4. [ ] Go / No-Go expansion recommendation brief."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
