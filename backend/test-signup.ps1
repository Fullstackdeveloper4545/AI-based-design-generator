# Usage examples:
#   pwsh ./test-signup.ps1 -BaseUrl http://localhost:5000 -Name "Alice Doe" -Email alice@example.com -Password Password123
#   powershell -File .\test-signup.ps1 -BaseUrl http://localhost:5000 -Name "Alice Doe" -Email alice@example.com -Password Password123

param(
  [string]$BaseUrl = "http://localhost:5000",
  [string]$Name = "Alice Doe",
  [string]$Email = "alice@example.com",
  [string]$Password = "Password123",
  [string]$Category = "client",
  [string]$ClientRole = "owner",
  [string]$CompanySize = "50 - 250",
  [string]$Budget = "$25000 to $50000"
)

Write-Host "Signing up user at $BaseUrl/api/auth/signup ..." -ForegroundColor Cyan

$body = @{
  name        = $Name
  email       = $Email
  password    = $Password
  category    = $Category
  clientRole  = $ClientRole
  companySize = $CompanySize
  budget      = $Budget
} | ConvertTo-Json

try {
  $resp = Invoke-RestMethod -Uri "$BaseUrl/api/auth/signup" -Method Post -ContentType 'application/json' -Body $body
  Write-Host "Success:" -ForegroundColor Green
  $resp | ConvertTo-Json -Depth 6
} catch {
  Write-Host "Request failed:" -ForegroundColor Red
  if ($_.Exception.Response -and $_.Exception.Response.ContentLength -gt 0) {
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $reader.BaseStream.Position = 0
    $reader.DiscardBufferedData()
    $errBody = $reader.ReadToEnd()
    Write-Output $errBody
  } else {
    Write-Output $_.Exception.Message
  }
  exit 1
}


