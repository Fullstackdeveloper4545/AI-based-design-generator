# Usage examples:
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\backend\test-components.ps1
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\backend\test-components.ps1 -BaseUrl http://localhost:5000 -OwnerId 000000000000000000000000

param(
  [string]$BaseUrl = "http://localhost:5000",
  [string]$OwnerId = ""
)

Write-Host "Upserting test component..." -ForegroundColor Cyan
$upsert = @{
  name        = 'Primary Button'
  type        = 'button'
  description = 'Rounded blue CTA button'
  imageUrl    = 'https://example.com/button.png'
  metadata    = @{ color = '#384696'; radius = 8; size = 'md' }
} 
if ($OwnerId -ne '') { $upsert.ownerId = $OwnerId }
$upsertJson = $upsert | ConvertTo-Json -Depth 6

try {
  $res1 = Invoke-RestMethod -Uri "$BaseUrl/api/components/upsert" -Method Post -ContentType 'application/json' -Body $upsertJson
  Write-Host "Upsert OK" -ForegroundColor Green
  $res1 | ConvertTo-Json -Depth 6
} catch {
  Write-Host "Upsert failed:" -ForegroundColor Red
  if ($_.Exception.Response) { (New-Object IO.StreamReader $_.Exception.Response.GetResponseStream()).ReadToEnd() } else { $_.Exception.Message }
  exit 1
}

Write-Host "Vector searching for: 'rounded blue call to action button'..." -ForegroundColor Cyan
$search = @{ query = 'rounded blue call to action button' ; limit = 5 } | ConvertTo-Json
try {
  $res2 = Invoke-RestMethod -Uri "$BaseUrl/api/components/search" -Method Post -ContentType 'application/json' -Body $search
  Write-Host "Search OK" -ForegroundColor Green
  $res2 | ConvertTo-Json -Depth 6
} catch {
  Write-Host "Search failed:" -ForegroundColor Red
  if ($_.Exception.Response) { (New-Object IO.StreamReader $_.Exception.Response.GetResponseStream()).ReadToEnd() } else { $_.Exception.Message }
  exit 1
}
