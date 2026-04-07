@echo off
REM Sign Language Translator React - Asset Copy Script (Windows)
REM Run this script to copy media files from original project

echo Copying ISL Gifs...
xcopy ..\STL_FYP\static\ISL_Gifs public\ISL_Gifs\ /E /I /Y >nul 2>&1
if %errorlevel% neq 0 echo ISL_Gifs copy done or source not found

echo Copying Letter Gifs...
xcopy ..\STL_FYP\static\letters public\letters\ /E /I /Y >nul 2>&1
if %errorlevel% neq 0 echo Letters copy done or source not found

echo Copying Images...
xcopy ..\STL_FYP\static\images public\images\ /E /I /Y >nul 2>&1
if %errorlevel% neq 0 echo Images copy done or source not found

echo.
echo Done! Media files copied successfully.
echo.
echo To start the development server, run: npm run dev
pause
