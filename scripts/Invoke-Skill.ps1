<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-international-market-expansion-test.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-international-market-expansion-test'
)

$ErrorActionPreference = 'Stop'
$SkillId = '347'
$SkillSlug = 'gro-international-market-expansion-test'
$RepoUrl = 'https://github.com/vbc-official/gro-international-market-expansion-test.git'

$RequiredInputs = @(
    @{ Field = 'Candidate Target Markets'; Detail = '2-5 target countries/regions under consideration.' },
    @{ Field = 'Test Budget & Duration'; Detail = 'Dedicated smoke-test budget (typically $500-$1,500 per market over 14-21 days).' },
    @{ Field = 'Operational Readiness'; Detail = 'Local currency support, shipping rates/times, local payment methods (e.g., iDEAL, Klarna, Pix), and VAT/GST rules.' },
    @{ Field = 'Home-Market Baseline KPIs'; Detail = 'Current domestic CPM, CPC, CTR, and landing page CVR for cross-market benchmarking.' }
)
$Checklist = @(
    'Pre-screened market feasibility scorecard (payments, duties, margin).',
    '14-21 day smoke-test campaign setup and equal-budget matrix.',
    'Cross-market KPI comparison table (CPM, CPC, CTR, CVR, CAC).',
    'Go / No-Go expansion recommendation brief.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Low-Cost Paid Smoke Tests for New Geographic Market Expansion'
            Category = 'Growth, Paid Ads & CRO'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
