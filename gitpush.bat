@echo off
set GIT="C:\Program Files\Git\cmd\git.exe"
%GIT% add vercel.json artifacts/resume/vite.config.ts
%GIT% commit -m "Add Vercel config and fix vite build for deployment"
%GIT% push
echo === Git push done ===
