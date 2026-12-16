# Regenerates assets/logo.png with Gemini API when credentials are configured.
# Falls back to the signed-in Antigravity CLI image generator (agy-img) without a key.
param(
  [string]$Out = (Join-Path $PSScriptRoot '..\assets\logo.png'),
  [string]$Aspect = '1:1'
)
$ErrorActionPreference = 'Stop'

$Out = [IO.Path]::GetFullPath($Out)
if (Test-Path $Out) { throw "Refusing to overwrite existing file: $Out. Remove it first." }
New-Item -ItemType Directory -Force (Split-Path $Out -Parent) | Out-Null

$prompt = @'
Square app icon logo for "CrackedGoodTool", a developer tool for AI-powered reverse engineering and open-source rebuilding of browser extensions. Dark midnight navy rounded-square background with a subtle tech grid. Centerpiece: a stylized Chrome-style extension puzzle piece splitting open along a glowing crack, with crisp code brackets { } and a bright four-point AI sparkle emerging from the crack. Neon gradient from electric cyan to violet to warm amber, clean bold vector shapes, soft glow, high contrast, symmetrical composition, modern developer branding. No text, no letters, no words, no numbers, no watermark, no extra logos, centered, flat vector icon style.
'@

$gemini = Get-Command gemini-api -ErrorAction SilentlyContinue
if ($gemini) {
  $who = & $gemini.Source whoami -o json 2>$null | ConvertFrom-Json
  $hasAuth = ($who.credentials.'api-key'.source -ne 'unset') -or ($who.credentials.'access-token'.source -ne 'unset')
  if ($hasAuth) {
    $prev = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    & $gemini.Source image $prompt --aspect-ratio $Aspect --out $Out 2>$null
    $code = $LASTEXITCODE
    $ErrorActionPreference = $prev
    if ($code -eq 0 -and (Test-Path $Out)) { Write-Output $Out; exit 0 }
    Remove-Item -Force -ErrorAction SilentlyContinue $Out
  }
}

$agy = Get-Command agy-img -ErrorAction SilentlyContinue
if (-not $agy) { throw 'No Gemini API credentials configured and agy-img fallback not found.' }
& $agy.Source -Prompt $prompt -Out $Out -Aspect $Aspect
