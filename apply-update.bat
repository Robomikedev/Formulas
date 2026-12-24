@echo off
cd /d "%~dp0"
if not exist "index.html" (
  echo Put this file in the Formulas app folder first.
  pause
  exit /b 1
)
echo Updating the Formulas app...
tar -xf "formulas-update.zip"
if errorlevel 1 (
  echo The update did not finish. Extract formulas-update.zip into this folder and replace the files.
) else (
  echo Done. Start the app and reload the page.
)
pause
