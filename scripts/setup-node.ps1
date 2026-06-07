$localDir = Join-Path $PSScriptRoot "..\.local"
$nodeDir = Join-Path $localDir "node"
$zipFile = Join-Path $localDir "node.zip"
$tempDir = Join-Path $localDir "temp_extract"

if (-not (Test-Path $localDir)) {
    New-Item -ItemType Directory -Force -Path $localDir | Out-Null
}

# 1. Download Node.js if not already present
if (-not (Test-Path (Join-Path $nodeDir "node.exe"))) {
    Write-Host "Downloading portable Node.js v22.13.1..."
    $url = "https://nodejs.org/dist/v22.13.1/node-v22.13.1-win-x64.zip"
    
    # Use WebClient or Invoke-WebRequest
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    Invoke-WebRequest -Uri $url -OutFile $zipFile -UseBasicParsing
    
    Write-Host "Extracting Node.js..."
    if (Test-Path $tempDir) { Remove-Item -Recurse -Force $tempDir }
    New-Item -ItemType Directory -Force -Path $tempDir | Out-Null
    
    Expand-Archive -Path $zipFile -DestinationPath $tempDir -Force
    
    # Locate the extracted folder
    $extractedFolder = Get-ChildItem -Path $tempDir -Directory | Select-Object -First 1
    if ($extractedFolder) {
        if (Test-Path $nodeDir) { Remove-Item -Recurse -Force $nodeDir }
        Move-Item -Path $extractedFolder.FullName -Destination $nodeDir -Force
    }
    
    # Clean up
    Remove-Item -Force $zipFile -ErrorAction SilentlyContinue
    Remove-Item -Recurse -Force $tempDir -ErrorAction SilentlyContinue
    Write-Host "Node.js successfully installed at: $nodeDir"
} else {
    Write-Host "Node.js is already installed at: $nodeDir"
}

# 2. Add Node.js directory to process PATH so subsequent steps work
$env:PATH = "$nodeDir;" + $env:PATH

# 3. Install pnpm locally using npm
$pnpmCmd = Join-Path $nodeDir "pnpm.cmd"
if (-not (Test-Path $pnpmCmd)) {
    Write-Host "Installing pnpm locally..."
    # Install pnpm directly into the node directory bin folder
    & "$nodeDir\npm.cmd" install -g pnpm --prefix $nodeDir --loglevel error
    
    if (-not (Test-Path $pnpmCmd)) {
        # Check if it was placed in node/bin
        $pnpmCmdBin = Join-Path $nodeDir "bin\pnpm.cmd"
        if (Test-Path $pnpmCmdBin) {
            Copy-Item -Path $pnpmCmdBin -Destination $nodeDir -Force
        }
    }
}

# 4. Verify installation
$nodeVersion = & "$nodeDir\node.exe" -v
$pnpmVersion = & "$nodeDir\node.exe" "$nodeDir\node_modules\pnpm\bin\pnpm.cjs" --version

Write-Host "Verification:"
Write-Host "  Node.js: $nodeVersion"
Write-Host "  pnpm:    $pnpmVersion"

# Write a environment runner script for easy local runs
$runnerScript = @"
`@echo off
set "PATH=%~dp0.local\node;%PATH%"
echo Environment loaded with local Node.js and pnpm.
cmd /k
"@

$runnerScript | Out-File -FilePath (Join-Path $PSScriptRoot "..\run-env.bat") -Encoding ascii
Write-Host "Created run-env.bat at the root."
