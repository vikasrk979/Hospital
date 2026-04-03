$backendPath = Join-Path $PSScriptRoot "..\\backend"
$frontendPath = Join-Path $PSScriptRoot ".."
$reactScripts = Join-Path $frontendPath "node_modules\\.bin\\react-scripts.cmd"

$backendProcess = Start-Process -FilePath "npm.cmd" -ArgumentList "start" -WorkingDirectory $backendPath -PassThru

try {
  Start-Sleep -Seconds 2
  & $reactScripts start
} finally {
  if ($backendProcess -and !$backendProcess.HasExited) {
    Stop-Process -Id $backendProcess.Id
  }
}
