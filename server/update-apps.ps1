# Downloads the tablet apps (checklist-electric, checklist-hydraulic) from GitHub into apps\ next to this script.
# Run: right click -> "Run with PowerShell", or:  powershell -ExecutionPolicy Bypass -File update-apps.ps1 [-Branch main]
param([string]$Branch = "send-to-office")
$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8; $OutputEncoding = [Text.Encoding]::UTF8 } catch { }
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$apps = @{ "electric" = "checklist-electric"; "hydraulic" = "checklist-hydraulic" }
$keep = @("index.html", "app.js", "data.js", "style.css", "sw.js", "manifest.json", "icon-192.png", "icon-512.png", "vendor")
foreach ($name in $apps.Keys) {
  $repo = $apps[$name]
  $url = "https://github.com/Kamri3i5/$repo/archive/refs/heads/$Branch.zip"
  $tmp = Join-Path $env:TEMP ("$repo-" + [guid]::NewGuid().ToString() + ".zip")
  $ext = $tmp + "-x"
  Write-Host "Скачиваю $repo ($Branch)..."
  Invoke-WebRequest -Uri $url -OutFile $tmp -UseBasicParsing
  Expand-Archive -Path $tmp -DestinationPath $ext -Force
  $src = Get-ChildItem $ext | Select-Object -First 1
  $dst = Join-Path $here "apps\$name"
  if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
  New-Item -ItemType Directory -Path $dst | Out-Null
  foreach ($f in $keep) { $p = Join-Path $src.FullName $f; if (Test-Path $p) { Copy-Item $p $dst -Recurse } }
  Remove-Item $tmp, $ext -Recurse -Force
  Write-Host "  готово: apps\$name"
}
Write-Host "Перезапустите сервер (или перезагрузите компьютер), чтобы он подхватил приложения."
