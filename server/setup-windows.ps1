# Checklist office server: one-shot setup for a Windows laptop/PC.
# Run it yourself: double-click SETUP.bat (or: powershell -ExecutionPolicy Bypass -File setup-windows.ps1).
# What it does, step by step (safe to run again, it skips what is already done):
#   1. installs Node.js, SumatraPDF and Tailscale with winget if they are missing (Windows will ask to allow each);
#   2. puts the server in C:\checklist-server (or uses the folder this script is in) and downloads the tablet apps;
#   3. creates config.json with a password (asks you) and whether to print automatically;
#   4. turns on autostart (no admin rights needed) and starts the server;
#   5. signs in to Tailscale (browser opens, you sign in) and opens the server to the internet with Funnel;
#   6. prints the addresses to open on the iPad.
param([string]$Branch = "send-to-office", [string]$Target = "C:\checklist-server")
$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8; $OutputEncoding = [Text.Encoding]::UTF8 } catch { }
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
function Step($t) { Write-Host ""; Write-Host "==> $t" -ForegroundColor Cyan }
function Refresh-Path { $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User") }
function Find-Tailscale {
  $c = Get-Command tailscale -ErrorAction SilentlyContinue; if ($c) { return $c.Source }
  foreach ($p in @("$env:ProgramFiles\Tailscale\tailscale.exe", "${env:ProgramFiles(x86)}\Tailscale\tailscale.exe")) { if (Test-Path $p) { return $p } }
  return $null
}
function Find-Sumatra {
  foreach ($p in @("$env:LOCALAPPDATA\SumatraPDF\SumatraPDF.exe", "$env:ProgramFiles\SumatraPDF\SumatraPDF.exe", "${env:ProgramFiles(x86)}\SumatraPDF\SumatraPDF.exe")) { if (Test-Path $p) { return $p } }
  return $null
}
function Winget-Install($id, $name) {
  if (-not (Get-Command winget -ErrorAction SilentlyContinue)) { throw "Нет winget. Установите $name вручную и запустите скрипт ещё раз." }
  Write-Host "   ставлю $name ..."
  winget install --id $id -e --accept-source-agreements --accept-package-agreements --silent
  Refresh-Path
}

# ---------- 1. programs ----------
Step "1/6 Программы"
Refresh-Path
if (Get-Command node -ErrorAction SilentlyContinue) { Write-Host "   Node.js: есть ($(node -v))" } else { Winget-Install "OpenJS.NodeJS.LTS" "Node.js" }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw "Node.js не нашёлся после установки. Закройте окно и запустите SETUP.bat ещё раз." }
if (Find-Sumatra) { Write-Host "   SumatraPDF: есть" } else { Winget-Install "SumatraPDF.SumatraPDF" "SumatraPDF" }
if (Find-Tailscale) { Write-Host "   Tailscale: есть" } else { Winget-Install "Tailscale.Tailscale" "Tailscale" }

# ---------- 2. server files ----------
Step "2/6 Файлы сервера"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (Test-Path (Join-Path $here "office-server.js")) { $dir = $here }
else {
  $dir = $Target
  $zip = Join-Path $env:TEMP "checklist-electric-$Branch.zip"; $ext = "$zip-x"
  Invoke-WebRequest "https://github.com/Kamri3i5/checklist-electric/archive/refs/heads/$Branch.zip" -OutFile $zip -UseBasicParsing
  Expand-Archive $zip $ext -Force
  $src = Join-Path (Get-ChildItem $ext | Select-Object -First 1).FullName "server"
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  Copy-Item "$src\*" $dir -Recurse -Force
  Remove-Item $zip, $ext -Recurse -Force
}
Write-Host "   папка: $dir"
Set-Location $dir
if (-not (Test-Path (Join-Path $dir "apps\electric\index.html")) -or -not (Test-Path (Join-Path $dir "apps\hydraulic\index.html"))) {
  & (Join-Path $dir "update-apps.ps1") -Branch $Branch
} else { Write-Host "   приложения для планшета уже есть (обновить: update-apps.ps1)" }

# ---------- 3. config ----------
Step "3/6 Настройки"
$cfgPath = Join-Path $dir "config.json"
if (Test-Path $cfgPath) { Write-Host "   config.json уже есть, не трогаю" }
else {
  do { $key = Read-Host "   Придумайте пароль для планшетов (не короче 8 символов)" } while ($key.Length -lt 8)
  $pr = Read-Host "   К этому компьютеру подключён принтер, печатать сразу? (y/n)"
  do { $adm = Read-Host "   Пароль администратора для правки и удаления во «Входящих» (8+ символов, другой)" } while ($adm.Length -lt 8 -or $adm -eq $key)
  $cfg = [ordered]@{ port = 8787; key = $key; adminKey = $adm; inboxDir = "inbox"; autoPrint = ($pr -match '^(y|д|да|yes)'); printer = ""; sumatraPath = ""; allowedOrigins = @("https://kamri3i5.github.io") }
  $json = $cfg | ConvertTo-Json
  [IO.File]::WriteAllText($cfgPath, $json, (New-Object Text.UTF8Encoding $false))
  Write-Host "   записал config.json (пароль запомните, его вводят на iPad)"
}

# ---------- 4. autostart + start ----------
Step "4/6 Автозапуск и запуск сервера"
Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -like "*office-server.js*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
# Autostart without admin rights: the per-user "Run" key starts the server at every sign-in to Windows.
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run" -Name "ChecklistOfficeServer" -Value "wscript.exe `"$dir\start-hidden.vbs`""
Write-Host "   автозапуск включён (при входе в Windows)"
Start-Process wscript.exe -ArgumentList "`"$dir\start-hidden.vbs`""
Start-Sleep -Seconds 3
try { $r = Invoke-WebRequest "http://localhost:8787/electric/" -UseBasicParsing -TimeoutSec 5; Write-Host "   сервер работает: http://localhost:8787" -ForegroundColor Green }
catch { Write-Host "   сервер не ответил. Посмотрите $dir\server.log" -ForegroundColor Red; Get-Content (Join-Path $dir "server.log") -Tail 15 -ErrorAction SilentlyContinue; exit 1 }

# ---------- 5. Tailscale + Funnel ----------
Step "5/6 Tailscale (доступ с объекта)"
$ts = Find-Tailscale
if (-not $ts) { throw "Tailscale не найден. Установите его с https://tailscale.com/download и запустите SETUP.bat ещё раз." }
& $ts status *> $null
if ($LASTEXITCODE -ne 0) {
  Write-Host "   Сейчас откроется браузер: войдите в Tailscale (Google / Microsoft / GitHub)."
  & $ts up
}
Write-Host "   включаю Funnel на порт 8787 ..."
& $ts funnel --bg 8787
if ($LASTEXITCODE -ne 0) {
  Write-Host "   Funnel не включился. Если выше есть ссылка — откройте её, нажмите Enable. Если написано «access denied» — запустите SETUP.bat правой кнопкой «От имени администратора». Потом запустите SETUP.bat ещё раз." -ForegroundColor Yellow
  exit 1
}
$dns = ((& $ts status --json | Out-String | ConvertFrom-Json).Self.DNSName).TrimEnd('.')

# ---------- 6. done ----------
Step "6/6 Готово"
Write-Host ""
Write-Host "   На iPad откройте в Safari:" -ForegroundColor Green
Write-Host "     https://$dns/electric/     (электр)"
Write-Host "     https://$dns/hydraulic/    (гидравлик)"
Write-Host "   В Safari: Поделиться -> На экран «Домой», чтобы было как приложение."
Write-Host "   Первый «Сохранить» попросит пароль: «⚙ Офисный сервер» -> пароль из шага 3 -> «Сохранить и проверить»."
Write-Host ""
Write-Host "   Входящие на этом компьютере: http://localhost:8787  (логин любой, пароль тот же)"
Start-Process "http://localhost:8787"
