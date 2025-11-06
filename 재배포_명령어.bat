@echo off
chcp 65001 >nul
echo ========================================
echo    빌드 오류 수정 후 재배포
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] 변경사항 추가 중...
git add .
echo ✅ 파일 추가 완료
echo.

echo [2/3] 커밋 생성 중...
git commit -m "Fix: TypeScript 빌드 오류 수정"
echo ✅ 커밋 완료
echo.

echo [3/3] GitHub에 푸시 중...
git push
if errorlevel 1 (
    echo.
    echo ❌ 푸시 실패!
    pause
    exit /b 1
)
echo ✅ GitHub 푸시 완료!
echo.

echo ========================================
echo ✅ 재배포가 시작되었습니다!
echo ========================================
echo.
echo 📝 다음 단계:
echo 1. https://github.com/ddasamo/989/actions 에서 진행 상황 확인
echo 2. 몇 분 후 https://ddasamo.github.io/989/ 접속
echo.
echo ========================================
pause

