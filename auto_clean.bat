@echo off
title MERN Cloud - Auto-Clean ^& Maintenance Tool
color 0B
echo ============================================================
echo      SECURE CLOUD FILE SHARING - AUTO-CLEAN TOOL
echo ============================================================
echo.

:: 1. Force Stop any running instances
echo [1/4] Stopping all Node.js and Tunnel processes...
taskkill /F /IM node.exe /T >nul 2>&1
taskkill /F /IM lt.exe /T >nul 2>&1
timeout /t 2 >nul

:: 2. Clean Temporary Files
echo [2/4] Cleaning temporary files and IP caches...
if exist "ip.tmp" del "ip.tmp"
if exist "FULL_DOCS.html" del "FULL_DOCS.html"
if exist "copy_img.js" del "copy_img.js"
if exist "exclude.txt" del "exclude.txt"

:: 3. Maintenance - Remove empty uploads or temp folders if they exist
echo [3/4] Running system maintenance...
if exist "temp_cloud_build_zip" rmdir /s /q "temp_cloud_build_zip"

:: 4. Final Cleanup of IDE/Spelling warnings
echo [4/4] Verifying documentation integrity...
if exist "generate_doc.js" node generate_doc.js >nul 2>&1

echo.
echo ============================================================
echo   CLEANUP COMPLETE! 
echo   Your workspace is now optimized and ready for a fresh run.
echo ============================================================
echo.
pause
