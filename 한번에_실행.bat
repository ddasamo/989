@echo off
chcp 65001 >nul
echo ========================================
echo    구구단 산성비 게임 - Git 커밋
echo ========================================
echo.

cd /d "%~dp0"

echo [1/7] Git 저장소 초기화 중...
git init
if errorlevel 1 (
    echo ❌ Git 초기화 실패!
    pause
    exit /b 1
)
echo ✅ Git 저장소 초기화 완료
echo.

echo [2/7] 파일 추가 중...
git add .
if errorlevel 1 (
    echo ❌ 파일 추가 실패!
    pause
    exit /b 1
)
echo ✅ 파일 추가 완료
echo.

echo [3/7] 커밋 생성 중...
git commit -m "Initial commit: 구구단 산성비 게임"
if errorlevel 1 (
    echo ⚠️ 커밋 실패 (이미 커밋되었을 수 있음)
)
echo ✅ 커밋 완료
echo.

echo [4/7] 리모트 저장소 연결 중...
git remote add origin https://github.com/ddasamo/989.git
if errorlevel 1 (
    echo ⚠️ 리모트 추가 실패 (이미 존재할 수 있음)
    git remote set-url origin https://github.com/ddasamo/989.git
)
echo ✅ 리모트 저장소 연결 완료
echo.

echo [5/7] 메인 브랜치로 변경 중...
git branch -M main
echo ✅ 브랜치 설정 완료
echo.

echo [6/7] GitHub에 푸시 중...
echo ⚠️ GitHub 로그인이 필요할 수 있습니다!
echo.
git push -u origin main
if errorlevel 1 (
    echo.
    echo ❌ 푸시 실패!
    echo.
    echo 가능한 원인:
    echo 1. GitHub 인증 필요
    echo 2. 인터넷 연결 문제
    echo 3. 저장소 권한 없음
    echo.
    echo 수동으로 다음 명령어를 실행하세요:
    echo git push -u origin main
    echo.
    pause
    exit /b 1
)
echo ✅ GitHub 푸시 완료!
echo.

echo [7/7] 완료!
echo.
echo ========================================
echo ✅ GitHub에 성공적으로 업로드되었습니다!
echo ========================================
echo.
echo 📝 다음 단계:
echo 1. https://github.com/ddasamo/989 접속
echo 2. Settings → Pages 클릭
echo 3. Source → "GitHub Actions" 선택
echo.
echo 배포 후 접속 주소:
echo https://ddasamo.github.io/989/
echo.
echo ========================================
pause

