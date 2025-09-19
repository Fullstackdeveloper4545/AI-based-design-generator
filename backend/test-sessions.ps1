# Usage:
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\backend\test-sessions.ps1 -BaseUrl http://localhost:5000 -UserId <USER_ID>

param(
  [string]$BaseUrl = "http://localhost:5000",
  [string]$UserId
)

if (-not $UserId) { Write-Host "-UserId is required" -ForegroundColor Yellow; exit 1 }

Write-Host "Creating session..." -ForegroundColor Cyan
$create = @{ userId = $UserId; data = @{ stage = 'draft'; notes = 'initial' } } | ConvertTo-Json -Depth 6
$created = Invoke-RestMethod -Uri "$BaseUrl/api/sessions" -Method Post -ContentType 'application/json' -Body $create
$id = $created.session._id
Write-Host "Created: $id" -ForegroundColor Green

Write-Host "Fetching session..." -ForegroundColor Cyan
$fetched = Invoke-RestMethod -Uri "$BaseUrl/api/sessions/$id" -Method Get
$fetched | ConvertTo-Json -Depth 6

Write-Host "Updating session..." -ForegroundColor Cyan
$update = @{ data = @{ stage = 'final'; notes = 'ready' } } | ConvertTo-Json -Depth 6
$updated = Invoke-RestMethod -Uri "$BaseUrl/api/sessions/$id" -Method Put -ContentType 'application/json' -Body $update
$updated | ConvertTo-Json -Depth 6

Write-Host "Deleting session..." -ForegroundColor Cyan
$deleted = Invoke-RestMethod -Uri "$BaseUrl/api/sessions/$id" -Method Delete
$deleted | ConvertTo-Json -Depth 6


