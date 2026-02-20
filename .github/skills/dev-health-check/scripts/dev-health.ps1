param(
  [int]$Port = 8080
)

$ErrorActionPreference = 'Stop'

Write-Host "[dev-health] npm install" -ForegroundColor Cyan
npm install | Out-Host

Write-Host "[dev-health] npm run lint" -ForegroundColor Cyan
npm run lint | Out-Host

Write-Host "[dev-health] npm run build" -ForegroundColor Cyan
npm run build | Out-Host

$uri = "http://localhost:$Port/"
Write-Host "[dev-health] Checking $uri" -ForegroundColor Cyan
try {
  $resp = Invoke-WebRequest -UseBasicParsing $uri -TimeoutSec 5
  Write-Host "[dev-health] Server responded: $($resp.StatusCode)" -ForegroundColor Green
} catch {
  Write-Host "[dev-health] Server check skipped/failed (is dev server running?): $($_.Exception.Message)" -ForegroundColor Yellow
}
