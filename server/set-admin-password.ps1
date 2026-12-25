# Sets the administrator password (adminKey) in config.json. Only with it can cards be edited or deleted in the inbox.
$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch { }
$cfgPath = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) "config.json"
if (-not (Test-Path $cfgPath)) { Write-Host "Нет config.json. Сначала запустите SETUP.bat."; exit 1 }
$cfg = Get-Content $cfgPath -Raw -Encoding UTF8 | ConvertFrom-Json
do { $p = Read-Host "Пароль администратора (не короче 8 символов, НЕ тот, что на планшетах)" } while ($p.Length -lt 8 -or $p -eq $cfg.key)
if ($cfg.PSObject.Properties.Name -contains "adminKey") { $cfg.adminKey = $p } else { $cfg | Add-Member -NotePropertyName adminKey -NotePropertyValue $p }
[IO.File]::WriteAllText($cfgPath, ($cfg | ConvertTo-Json -Depth 5), (New-Object Text.UTF8Encoding $false))
Write-Host "Готово. Теперь запустите restart.bat. Во «Входящих» кнопка «Администратор» попросит этот пароль."
