# Push this project to GitHub (run after installing Git)
# 1. Install Git: https://git-scm.com/download/win
# 2. Right-click this file -> Run with PowerShell (or: powershell -ExecutionPolicy Bypass -File push-to-github.ps1)

$ErrorActionPreference = "Stop"
$repoUrl = "https://github.com/kalathiyahimalay43/ecommerce-website-.git"
$branch = "main"

Set-Location $PSScriptRoot

# Find Git (common install paths)
$git = $null
foreach ($path in @("git", "C:\Program Files\Git\bin\git.exe", "C:\Program Files (x86)\Git\bin\git.exe")) {
    try {
        $p = Get-Command $path -ErrorAction SilentlyContinue
        if ($p) { $git = $path; break }
    } catch {}
}
if (-not $git) {
    Write-Host "Git not found. Install from: https://git-scm.com/download/win" -ForegroundColor Red
    Write-Host "Then restart the terminal and run this script again." -ForegroundColor Yellow
    exit 1
}

if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..." -ForegroundColor Cyan
    & $git init
    & $git branch -M $branch
    & $git remote add origin $repoUrl
}

Write-Host "Adding all files..." -ForegroundColor Cyan
& $git add .
Write-Host "Committing..." -ForegroundColor Cyan
& $git commit -m "Add full source code for Vercel deployment" 2>$null
if ($LASTEXITCODE -ne 0) {
    & $git commit -m "Update project"
}
Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
& $git push -u origin $branch
if ($LASTEXITCODE -eq 0) {
    Write-Host "Done. Vercel will auto-deploy. Check your Vercel dashboard for the link." -ForegroundColor Green
} else {
    Write-Host "Push failed. If the repo already has content, run in terminal:" -ForegroundColor Yellow
    Write-Host "  git pull origin main --rebase"
    Write-Host "  git push -u origin main"
}
