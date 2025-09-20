# 체류외국인 국적별 현황 조회 서비스

한국의 체류외국인 현황을 국적(지역)별로 조회할 수 있는 웹 서비스입니다.

## 🚀 주요 기능

- **실시간 데이터 조회**: 공공데이터포털 API를 통한 최신 체류외국인 현황 데이터 조회
- **연도/월별 필터링**: 원하는 기간의 데이터를 선택적으로 조회
- **시각화**: 도넛 차트를 통한 국적별 분포 시각화
- **상세 테이블**: 순위, 국적, 인원수, 비율을 포함한 상세 현황 테이블
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화된 사용자 경험
- **모던 UI**: Tailwind CSS와 shadcn 스타일을 적용한 깔끔하고 직관적인 인터페이스

## 🛠 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui 스타일
- **Charts**: Chart.js + react-chartjs-2
- **Icons**: Lucide React
- **Build Tool**: Next.js (Webpack)
- **Deployment**: Vercel

## 📊 데이터 소스

- **API**: 공공데이터포털 - 체류외국인 국적(지역)별 체류외국인 현황
- **URL**: https://apis.data.go.kr/1270000/person_countryApi/getpersoncountry

## 🚀 시작하기

### 로컬 개발 환경 설정

1. **저장소 클론**
   ```bash
   git clone <repository-url>
   cd foreign-residents-status
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   ```

4. **브라우저에서 확인**
   - http://localhost:3000 에서 애플리케이션을 확인할 수 있습니다.

### 프로덕션 빌드

```bash
npm run build
npm start
```

빌드된 파일은 `.next/` 폴더에 생성됩니다.

## 🌐 배포

### Vercel 배포

1. **GitHub 저장소 연결**
   - Vercel 대시보드에서 GitHub 저장소를 연결합니다.

2. **자동 배포**
   - `main` 브랜치에 푸시하면 자동으로 배포됩니다.

3. **환경 변수 설정** (필요시)
   - Vercel 대시보드에서 환경 변수를 설정할 수 있습니다.

## 📱 사용법

1. **기간 선택**: 연도와 월을 선택합니다.
2. **조회 실행**: "조회" 버튼을 클릭하여 데이터를 불러옵니다.
3. **결과 확인**: 
   - 요약 정보에서 총 체류외국인 수와 조회 기간을 확인합니다.
   - 도넛 차트에서 국적별 분포를 시각적으로 확인합니다.
   - 상세 테이블에서 순위별 상세 정보를 확인합니다.

## 🎨 UI/UX 특징

- **다크/라이트 모드 지원**: 시스템 설정에 따른 자동 테마 전환
- **접근성**: 키보드 네비게이션 및 스크린 리더 지원
- **로딩 상태**: 데이터 로딩 중 스피너 및 상태 메시지 표시
- **오류 처리**: 사용자 친화적인 오류 메시지 및 재시도 기능
- **반응형 레이아웃**: 모든 화면 크기에서 최적화된 레이아웃

## 🔧 커스터마이징

### API 키 변경
`script.js` 파일에서 `API_KEY` 상수를 수정합니다:

```javascript
const API_KEY = 'your-api-key-here';
```

### 스타일 수정
`tailwind.config.js` 파일에서 테마 색상 및 설정을 수정할 수 있습니다.

### 차트 설정 변경
`script.js`의 `renderChart` 함수에서 차트 옵션을 수정할 수 있습니다.

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해 주세요.

---

**데이터 출처**: [공공데이터포털](https://apis.data.go.kr)
