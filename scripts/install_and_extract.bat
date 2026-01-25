@echo off
echo ========================================
echo Publication 4012 PDF Extraction Helper
echo ========================================
echo.

echo Step 1: Installing pdf-parse...
call npm install pdf-parse
if errorlevel 1 (
    echo.
    echo ERROR: Failed to install pdf-parse
    echo Please check your internet connection and try again.
    pause
    exit /b 1
)

echo.
echo Step 2: Extracting PDF content...
call npm run extract-pdf:4012
if errorlevel 1 (
    echo.
    echo ERROR: Failed to extract PDF
    pause
    exit /b 1
)

echo.
echo ========================================
echo Extraction complete!
echo ========================================
echo.
echo The extracted text is saved to: src\data\p4012_extracted.txt
echo.
echo Next: Review the extracted content and add it to src\data\pub4012.ts
echo.
pause
