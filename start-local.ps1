$ErrorActionPreference = "Stop"

Write-Host "Starting KidHardik Activity Suite locally..." -ForegroundColor Cyan

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $root "backend"
$frontendDir = Join-Path $root "frontend"

# Start Python uv FastAPI backend on port 5007
$backendProc = Start-Process -FilePath "uv" `
  -ArgumentList "run", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "5007" `
  -WorkingDirectory $backendDir -PassThru

# Start Python uv TV Showcase & Parent Hub on port 5008
$showcaseProc = Start-Process -FilePath "uv" `
  -ArgumentList "run", "uvicorn", "app.showcase:app", "--host", "0.0.0.0", "--port", "5008" `
  -WorkingDirectory $backendDir -PassThru

Write-Host "Backend API running on http://localhost:5007 (PID $($backendProc.Id))" -ForegroundColor Green
Write-Host "TV Showcase running on http://localhost:5008 (PID $($showcaseProc.Id))" -ForegroundColor Green
Write-Host "Starting Angular frontend on http://localhost:5006 ..." -ForegroundColor Yellow

try {
  Push-Location $frontendDir
  npx ng serve --host 0.0.0.0 --port 5006 --proxy-config proxy.conf.json
} finally {
  Pop-Location
  if ($backendProc -and !$backendProc.HasExited) { Stop-Process -Id $backendProc.Id -Force }
  if ($showcaseProc -and !$showcaseProc.HasExited) { Stop-Process -Id $showcaseProc.Id -Force }
}
