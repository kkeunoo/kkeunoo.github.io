# Portfolio | 정근욱

**배움을 구현으로, 구현을 개선으로 이어가는 신입 백엔드 개발자입니다.**

개발 역량과 프로젝트 경험, 개인 기여, 핵심 구현과 검증 결과를 정리하기 위해 제작한 개인 개발자 포트폴리오입니다.

- [Portfolio Website](https://kkeunoo.github.io/)
- [GitHub Profile](https://github.com/kkeunoo)
- [전체 포트폴리오 PDF (20p)](./assets/documents/portfolio_all.pdf)

## 프로젝트 개요

| 항목 | 내용 |
| --- | --- |
| 프로젝트명 | 정근욱 개발자 포트폴리오 |
| 개발 형태 | 개인 프로젝트 |
| 제작 목적 | 개발 역량 및 프로젝트 경험 정리 |
| 서비스 형태 | 정적 웹사이트 |
| 개발 기술 | HTML5, CSS3, JavaScript |
| 배포 플랫폼 | GitHub Pages |
| 버전 관리 | Git, GitHub |

교육 과정에서 수행한 팀 프로젝트와 기존 직무 경험, 학습 과정 및 개발 역량을 하나의 웹사이트에서 확인할 수 있도록 구성했습니다.

프로젝트별 상세 페이지에서는 개인 기여, 설계 산출물, 구현 화면, 검증 결과와 개발 회고를 확인할 수 있습니다.

## 기술 스택

| Category | Technologies |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 |
| Script | Vanilla JavaScript |
| Web API | IntersectionObserver, MatchMedia |
| Deployment | GitHub Pages |
| Version Control | Git, GitHub |
| Development Tools | VS Code, SourceTree |

별도의 프론트엔드 프레임워크나 빌드 도구 없이 HTML, CSS, JavaScript를 기반으로 구현했습니다.

## 주요 기능

### 메인 페이지

- 개발자 소개 및 핵심 역량
- 기술 스택 분류
- 대표 프로젝트 소개 및 전체 포트폴리오 PDF 열람
- 기존 직무 경력 및 교육 이력
- GitHub 및 학습 기록 연결
- 연락처 안내

### 프로젝트 상세 페이지

- 프로젝트 개요 및 주요 기능
- 기술 스택
- ERD·UML·스토리보드·WBS 등 설계 산출물
- 개인 기여 및 담당 업무
- 실제 구현 화면과 핵심 기능 검증 결과
- 프로젝트 회고
- 개별 프로젝트 PDF 및 원본 이미지 열람
- 프로젝트 간 이동 및 메인 페이지 복귀

### 공통 사용자 인터페이스

- PC, 태블릿, 모바일 반응형 레이아웃
- 모바일 내비게이션
- 상단 이동 버튼
- 프로젝트 카드 등장 애니메이션
- 키보드 접근 및 애니메이션 감소 설정 대응

## 페이지 구성

| Page | Description |
| --- | --- |
| [Main](./index.html) | 개발자 소개 및 전체 포트폴리오 |
| [FLOWER](./projects/flower.html) | AI 기반 종합 여행 플랫폼 |
| [AI 건강관리 웹서비스](./projects/java.html) | 팀명 JAVA · RAG 기반 건강 분석·기록 관리 |
| [CHIMPILER](./projects/chimpiler.html) | 헬스케어 커머스 웹서비스 |

메인 페이지에서는 개발자의 전체 경험을 요약하고, 프로젝트 상세 페이지에서는 프로젝트별 기술 경험과 개인 담당 업무를 구체적으로 설명합니다.

## 대표 프로젝트

| Project | Description | Role | Repository |
| --- | --- | --- | --- |
| FLOWER | AI 기반 종합 여행 플랫폼 | 팀장 · 백엔드 개발 | [GitHub](https://github.com/kkeunoo/flower-travel) |
| AI 기반 건강관리 웹서비스 (팀명 JAVA) | RAG 건강 분석·활동 계획 및 기록 관리 | 팀원 · 백엔드 개발 | [GitHub](https://github.com/kkeunoo/java-healthcare) |
| CHIMPILER | 헬스케어 커머스 웹서비스 | 팀원 · 웹서비스 개발 | [GitHub](https://github.com/kkeunoo/chimpiler-healthcare) |

각 프로젝트의 GitHub 저장소에는 소스코드와 함께 프로젝트 소개, 개인 기여, 기술 구현 문서, 데이터베이스 및 설계 산출물을 정리했습니다.

### 개발 환경 검증 규모 (2026.12.21)

| 프로젝트 | 데이터 | DB 테이블 | API 엔드포인트 |
| --- | --- | ---: | ---: |
| FLOWER | 여행지 48,728건 | 18 | 184 |
| AI 건강관리 웹서비스 (JAVA) | 검색 문서 350건 | 32 | 107 |
| CHIMPILER | 활성 상품 60개 | 25 | 78 |

팀 프로젝트 전체 규모이며 API 엔드포인트는 서버 요청 경로와 HTTP 요청 방식 조합 기준입니다. 운영 트래픽이나 판매 실적을 의미하지 않습니다.

## 디렉터리 구조

```text
kkeunoo.github.io/
├── index.html
├── README.md
├── projects/
│   ├── flower.html
│   ├── java.html
│   └── chimpiler.html
└── assets/
    ├── css/
    │   ├── common.css
    │   ├── main.css
    │   └── project.css
    ├── js/
    │   ├── common.js
    │   └── main.js
    ├── images/
    │   ├── common/
    │   ├── profile/
    │   └── projects/
    │       ├── flower/
    │       ├── java/
    │       └── chimpiler/
    └── documents/
        ├── portfolio_all.pdf
        ├── chimpiler.pdf
        ├── java.pdf
        └── flower.pdf
```

프로젝트 이미지와 PDF에는 공개용으로 선별한 자료만 포함했습니다.

## UI 및 UX 구현

### 공통 스타일 분리

페이지별 역할에 따라 CSS 파일을 분리하여 관리합니다.

| File | Description |
| --- | --- |
| common.css | 공통 레이아웃, 내비게이션, 기본 스타일 |
| main.css | 메인 페이지 및 프로젝트 카드 스타일 |
| project.css | 프로젝트 상세 페이지 스타일 |

공통 스타일과 페이지별 스타일을 구분하여 디자인의 일관성을 유지하고 수정 범위를 줄일 수 있도록 구성했습니다.

### 반응형 레이아웃

CSS Media Query를 활용하여 화면 크기에 따라 레이아웃, 여백, 글자 크기 및 내비게이션 구성을 조정합니다.

1024px, 768px, 480px을 주요 분기점으로 사용하며, 메인 페이지의 일부 요소에는 360px 이하 화면을 위한 추가 스타일을 적용했습니다.

### 모바일 내비게이션

JavaScript를 활용하여 모바일 메뉴의 상태를 관리합니다.

- 햄버거 버튼을 통한 메뉴 열기 및 닫기
- 메뉴 링크 선택 시 자동 닫기
- 메뉴 외부 클릭 시 닫기
- ESC 키를 통한 메뉴 닫기 및 포커스 복귀
- PC와 모바일 화면 전환 시 메뉴 상태 초기화
- 메뉴 상태에 따른 ARIA 속성 변경

### 프로젝트 카드 애니메이션

IntersectionObserver를 활용하여 프로젝트 카드가 화면에 진입할 때 등장 애니메이션을 적용합니다.

이미 화면에 표시된 카드는 애니메이션 대상에서 제외하며, 애니메이션 실행 이후 관찰을 종료하여 반복 실행을 방지합니다.

키보드 접근 시 카드가 즉시 표시되도록 처리하고, 사용자의 애니메이션 감소 설정도 고려했습니다.

## 로컬 실행 안내

별도의 백엔드 서버, 데이터베이스 또는 API Key 설정 없이 정적 웹서버를 통해 실행할 수 있습니다.

### 1. 저장소 복제

```bash
git clone https://github.com/kkeunoo/kkeunoo.github.io.git
cd kkeunoo.github.io
```

### 2. Live Server 실행

1. VS Code에서 프로젝트 폴더 열기
2. Live Server 확장 프로그램 설치
3. index.html 파일 열기
4. Open with Live Server 실행

### Python 정적 서버를 이용한 실행

Python이 설치되어 있다면 다음 명령어로도 실행할 수 있습니다.

```bash
python -m http.server 8000
```

브라우저에서 `http://localhost:8000`에 접속합니다.

외부 CDN에서 제공하는 웹폰트를 사용하므로 인터넷 연결 상태에 따라 글꼴 표시가 달라질 수 있습니다.

## 배포 환경

GitHub Pages를 배포 플랫폼으로 사용합니다.

- 별도의 애플리케이션 서버 없이 정적 파일 제공
- GitHub 저장소를 통한 소스코드 및 변경 이력 관리
- 상대경로 기반 페이지 및 리소스 연결

전체 20페이지 통합 PDF와 개별 상세 PDF(FLOWER 12p, JAVA 10p, CHIMPILER 10p)를 정적 리소스로 제공합니다. 통합 PDF는 채용용 요약본이며 개별 상세 PDF에는 설계 산출물·구현 코드·개발 환경 검증 결과를 추가했습니다.

## 포트폴리오 PDF

- [전체 포트폴리오 (20p)](./assets/documents/portfolio_all.pdf)
- [FLOWER (12p)](./assets/documents/flower.pdf)
- [AI 건강관리 웹서비스 · JAVA (10p)](./assets/documents/java.pdf)
- [CHIMPILER (10p)](./assets/documents/chimpiler.pdf)

## 이미지 출처

FLOWER 대표 화면의 설악산 배경: [kallerna / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Seoraksan_National_Park_panorama_7.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). 화면 구성에 맞게 크롭했습니다.

## Portfolio & Archive

- [Portfolio Website](https://kkeunoo.github.io/)
- [GitHub Profile](https://github.com/kkeunoo)
- [Learning Repository](https://github.com/kkeunoo/humanclass)
