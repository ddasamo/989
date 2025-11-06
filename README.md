# 🎮 구구단 산성비 게임

초등학교 학생들을 위한 재미있는 곱셈 연습 게임입니다!

## 🌐 온라인 플레이

**👉 [게임 플레이하기](https://ddasamo.github.io/989/)**

> GitHub Pages 배포 후 위 링크에서 플레이할 수 있습니다!

## ✨ 주요 기능

- 🎯 다양한 난이도 (쉬움, 보통, 어려움, 혼합, 타임어택)
- 👨‍🎓 학생 관리 (등록, 로그인, 다중 계정 지원)
- 🎮 산성비 게임 메커니즘
- 📊 학습 데이터 누적 및 통계
- 🏆 점수 시스템 및 콤보 보너스
- 📈 구간별 정답률 분석
- 💾 LocalStorage 기반 데이터 저장

## 🚀 시작하기

### 필수 조건

- Node.js (v16 이상)
- npm 또는 yarn

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 빌드된 앱 미리보기
npm run preview
```

## 🎯 게임 방법

1. **학생 등록**: 이름, 학년, 반, 아바타를 선택하여 등록
2. **난이도 선택**: 자신의 수준에 맞는 난이도 선택
3. **게임 플레이**: 
   - 화면 상단에서 곱셈 문제가 떨어집니다
   - 정답을 입력하여 문제를 제거하세요
   - 바닥에 3개 이상 닿으면 게임 오버!
4. **결과 확인**: 점수, 정답률, 틀린 문제 확인
5. **통계 보기**: 학습 진도 및 구간별 정답률 확인

## 🛠️ 기술 스택

- **Frontend**: React 18 + TypeScript
- **스타일링**: TailwindCSS
- **빌드 도구**: Vite
- **데이터 저장**: LocalStorage

## 📦 프로젝트 구조

```
gugudan-game/
├── src/
│   ├── components/        # React 컴포넌트
│   │   ├── StudentLogin.tsx
│   │   ├── MainMenu.tsx
│   │   ├── DifficultySelect.tsx
│   │   ├── GameScreen.tsx
│   │   ├── GameResult.tsx
│   │   └── Statistics.tsx
│   ├── types/            # TypeScript 타입 정의
│   │   └── index.ts
│   ├── utils/            # 유틸리티 함수
│   │   ├── storage.ts    # LocalStorage 관리
│   │   └── gameLogic.ts  # 게임 로직
│   ├── App.tsx           # 메인 앱 컴포넌트
│   ├── main.tsx          # 진입점
│   └── index.css         # 글로벌 스타일
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎓 학습 데이터

게임은 다음 데이터를 자동으로 수집하고 분석합니다:

- 게임 세션 기록 (점수, 정답/오답 수, 플레이 시간)
- 문제별 상세 기록 (정답 여부, 응답 시간)
- 구간별 통계 (2단~9단 각각의 정답률)
- 학습 진도 및 취약 구간 분석

## 🔮 향후 계획

- [ ] 리더보드 기능
- [ ] 업적 시스템
- [ ] 사운드 이펙트
- [ ] 애니메이션 개선
- [ ] 교사/학부모 대시보드
- [ ] Supabase 연동 (클라우드 저장)
- [ ] PWA 지원

## 📄 라이선스

MIT License

## 👨‍💻 개발자

Product Team

---

**즐거운 학습 되세요!** 🎉

