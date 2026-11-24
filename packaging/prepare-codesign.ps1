[CmdletBinding()]
param(
    [Parameter()]
    [string] $PixInsightRoot = 'C:\Program Files\PixInsight'
)

$ErrorActionPreference = 'Stop'
$repositoryRoot = Split-Path -Parent $PSScriptRoot
$secureEngine = Join-Path $PixInsightRoot 'include\pjsr\astrometry\ImageSolverEngine.js'
$workflowScript = Join-Path $repositoryRoot 'pixinsight\CCDASTROWorkflowManager.js'

if (-not (Test-Path -LiteralPath $secureEngine -PathType Leaf)) {
    throw "Secure ImageSolver engine not found: $secureEngine. Install a PixInsight build that ships this library before signing."
}
if (-not (Test-Path -LiteralPath $workflowScript -PathType Leaf)) {
    throw "Workflow script not found: $workflowScript"
}
Write-Host "Secure PixInsight library present: $secureEngine"
Write-Host "Use CodeSign from that PixInsight installation to sign: $workflowScript"
Write-Host "Save the signature beside the script as CCDASTROWorkflowManager.xsgn."