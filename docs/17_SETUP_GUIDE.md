# 17 — Setup Guide

## Prerequisites
- Node.js `20+` (verified on `v24.18.0`).
- npm (on Windows PowerShell, use `npm.cmd` and `npx.cmd` if `.ps1` execution policy blocks scripts).

## One-Command Install & Run
```powershell
cd "C:\Users\M_uttaM_S\Desktop\app design\website for seed store\bajrang-seeds-web"
npm.cmd install
npm.cmd run dev
```

## Production Build & Preview
```powershell
npx.cmd tsc --noEmit
npm.cmd run build
npm.cmd run preview -- --port 4173
```

## Environment Variables
None required. All data, assets, and tools run 100% locally in the browser.
