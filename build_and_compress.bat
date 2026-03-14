@echo off
title Cloud Project - Build ^& Compress Tool
echo ==============================================
echo    Building and Compressing Project
echo ==============================================
echo.

:: 1. Force Clean (Optional: ensures no old builds clutter the zip)
echo [0/2] Pre-cleaning...
rmdir /s /q frontend\dist 2>nul
rmdir /s /q backend\uploads 2>nul
mkdir backend\uploads 2>nul

:: 2. Build Frontend
echo [1/2] Building Frontend (Minifying Code)...
cd frontend
call npm run build
cd ..

:: 2.5 Generate Full Documentation
echo [2/2] Generating Latest Source Documentation...
npm run generate-docs

:: 3. Compress Project (Aggressive Exclusion)
echo [3/3] Creating Project ZIP Archive (Keeping size under 25MB)...

:: Create an exclude file for xcopy
echo node_modules> exclude.txt
echo .git>> exclude.txt
echo dist>> exclude.txt
echo uploads>> exclude.txt
echo .zip>> exclude.txt
echo .pdf>> exclude.txt
echo .html>> exclude.txt
echo .tmp>> exclude.txt
echo out.txt>> exclude.txt
echo out2.txt>> exclude.txt
echo out3.txt>> exclude.txt
echo temp_cloud_build_zip>> exclude.txt

:: Copy to a temp folder
mkdir temp_cloud_build_zip 2>nul
xcopy . temp_cloud_build_zip /E /I /H /Y /EXCLUDE:exclude.txt >nul

:: Compress the temp folder
powershell -Command "Compress-Archive -Path temp_cloud_build_zip\* -DestinationPath 'Cloud_Project.zip' -Force"

:: Cleanup
rmdir /s /q temp_cloud_build_zip
del exclude.txt
echo.
echo ==============================================
echo   DONE! 
echo   - Minified code created in: frontend/dist
echo   - Full source code compressed to: Cloud_Project.zip
echo ==============================================
echo.
pause
