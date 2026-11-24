[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$venvPython = Join-Path $projectRoot ".venv\Scripts\python.exe"

if (Test-Path -LiteralPath $venvPython) {
    $pythonExe = $venvPython
    $pythonPrefixArgs = @()
} elseif (Get-Command py.exe -ErrorAction SilentlyContinue) {
    $pythonExe = "py.exe"
    $pythonPrefixArgs = $null
    foreach ($candidate in @("-3.11", "-3.12")) {
        & $pythonExe $candidate -c "import sys" > $null 2>&1
        if ($LASTEXITCODE -eq 0) {
            $pythonPrefixArgs = @($candidate)
            break
        }
    }
    if ($null -eq $pythonPrefixArgs) {
        throw "Python 3.11 or 3.12 was not found. Create .venv and install backend/requirements.txt first."
    }
} elseif (Get-Command python.exe -ErrorAction SilentlyContinue) {
    $pythonExe = "python.exe"
    $pythonPrefixArgs = @()
} else {
    throw "Python 3.11 or 3.12 was not found. Create .venv and install backend/requirements.txt first."
}

& $pythonExe @pythonPrefixArgs -c "import sys; raise SystemExit(0 if (3, 11) <= sys.version_info[:2] < (3, 13) else 1)"
if ($LASTEXITCODE -ne 0) {
    throw "DocTrace requires Python 3.11 or 3.12. Create a compatible .venv and install backend/requirements.txt."
}

$backendJob = Start-Job -Name "doctrace-backend" -ArgumentList $projectRoot, $pythonExe, $pythonPrefixArgs -ScriptBlock {
    param($root, $exe, $prefixArgs)
    Set-Location -LiteralPath $root
    $command = ('"{0}" {1} -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 2>&1' -f $exe, ($prefixArgs -join " "))
    & $env:ComSpec /d /c $command
    if ($LASTEXITCODE -ne 0) { throw "Backend exited with code $LASTEXITCODE." }
}

$frontendJob = Start-Job -Name "doctrace-frontend" -ArgumentList $projectRoot -ScriptBlock {
    param($root)
    Set-Location -LiteralPath $root
    & $env:ComSpec /d /c "npm.cmd run dev -- --host 127.0.0.1 2>&1"
    if ($LASTEXITCODE -ne 0) { throw "Frontend exited with code $LASTEXITCODE." }
}

$jobs = @($backendJob, $frontendJob)
Write-Host "DocTrace backend: http://127.0.0.1:8000"
Write-Host "DocTrace frontend: see the Vite URL below"
Write-Host "Press Ctrl+C to stop both servers."

try {
    while (($jobs | Where-Object State -eq "Running").Count -eq $jobs.Count) {
        Wait-Job -Job $jobs -Any -Timeout 1 | Out-Null
        $jobs | Receive-Job -ErrorAction Continue
    }

    $jobs | Receive-Job -ErrorAction Continue
    $failed = $jobs | Where-Object State -eq "Failed"
    if ($failed) {
        throw "A DocTrace development server stopped unexpectedly: $($failed.Name -join ', ')."
    }
} finally {
    $jobs | Where-Object State -eq "Running" | Stop-Job
    $jobs | Receive-Job -ErrorAction SilentlyContinue
    $jobs | Remove-Job -Force
}
