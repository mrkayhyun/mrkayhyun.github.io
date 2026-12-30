import type { ImageMetadata } from 'astro';
import lumenShot from '../assets/shots/lumen.png';
import stratumShot from '../assets/shots/stratum.png';
import gyeolShot from '../assets/shots/gyeol.png';

type Text = { ko: string; en: string };
type List = { ko: string[]; en: string[] };

export interface Project {
  slug: 'gito' | 'lumen' | 'stratum' | 'gyeol';
  name: Text;
  public: boolean;
  status: Text;
  tagline: Text;
  summary: Text;
  features: List;
  tech: string[];
  accent: string;
  /** Raster screenshot processed by astro:assets. */
  shot?: ImageMetadata;
  /** Animated image served as-is from /public (Gito demo GIF). */
  gif?: { src: string; width: number; height: number };
  shotAlt: Text;
  shotCaption: Text;
  install?: { label: Text; code: string }[];
  links?: { label: Text; href: string }[];
}

export const projects: Project[] = [
  {
    slug: 'gito',
    name: { ko: 'Gito', en: 'Gito' },
    public: true,
    status: { ko: '공개 · MIT · v1.5.0', en: 'Public · MIT · v1.5.0' },
    tagline: {
      ko: '터미널에서 필요한 Git 작업만 골라 실행하는 키보드 중심 Git TUI',
      en: 'A keyboard-driven Git interface for the terminal',
    },
    summary: {
      ko: '같은 파일에서 필요한 부분만 커밋하고, 변경 이력을 검색하고, 충돌을 한 구간씩 해결할 수 있습니다. Go와 Bubble Tea로 만들었고 Homebrew로 설치할 수 있습니다.',
      en: 'Stage part of a file, find the commit that changed it, or resolve a conflict one hunk at a time. Written in Go with Bubble Tea and installable with Homebrew.',
    },
    features: {
      ko: [
        '파일의 일부 변경 구간(hunk)만 골라 스테이징하거나 해제',
        '커밋 제목·작성자·해시·변경 내용·날짜로 이력 검색',
        '병합·리베이스·체리픽 충돌을 구간별로 골라 해결하고 작업 이어가기',
        'status, commit, log, branch, stash, rebase, worktree 등 명령 19개',
        '한국어·영어·일본어·중국어 UI, SSH에서도 동작, 터미널 배경에 맞춘 라이트·다크 색상',
        '직접 등록한 훅 실행(실행 전 명령 확인, 저장소 훅은 신뢰 설정 필요)',
        '선택 사항: 설정한 모델로 커밋 메시지 제안',
      ],
      en: [
        'Stage or unstage a single hunk of a file',
        'Search history by commit subject, author, hash, changed text or date',
        'Resolve merge, rebase and cherry-pick conflicts hunk by hunk, then continue',
        '19 commands, including status, commit, log, branch, stash, rebase and worktree',
        'English, Korean, Japanese and Chinese UI; works over SSH; colors adapt to light and dark terminals',
        'Run your own hooks after a confirmation screen; repository hooks need explicit trust',
        'Optional commit message suggestions from a model you configure',
      ],
    },
    tech: ['Go', 'Bubble Tea', 'Lip Gloss', 'GoReleaser'],
    accent: '#e8590c',
    gif: { src: '/gito-demo.gif', width: 1440, height: 754 },
    shotAlt: {
      ko: 'gito에서 server.toml의 두 번째 변경 구간만 스테이징한 뒤 timeout을 검색해 커밋을 여는 모습',
      en: 'Selecting the second hunk in server.toml in gito, then searching the log for timeout and opening the matching commit',
    },
    shotCaption: {
      ko: 'gito 저장소의 데모: 변경 구간 하나만 스테이징하고 커밋을 검색합니다.',
      en: 'Demo from the gito repository: staging one hunk and searching the log.',
    },
    install: [
      { label: { ko: 'macOS · Linux (Homebrew)', en: 'macOS or Linux (Homebrew)' }, code: 'brew install mrkayhyun/tap/gito' },
      { label: { ko: 'Go 1.24.7 이상', en: 'Go 1.24.7 or newer' }, code: 'go install github.com/mrkayhyun/gito@latest' },
      { label: { ko: '설치 확인', en: 'Check the install' }, code: 'gito version' },
    ],
    links: [
      { label: { ko: 'GitHub 저장소', en: 'GitHub repository' }, href: 'https://github.com/mrkayhyun/gito' },
      { label: { ko: '최신 릴리스 (macOS·Linux·Windows 바이너리)', en: 'Latest release (macOS, Linux and Windows binaries)' }, href: 'https://github.com/mrkayhyun/gito/releases/latest' },
      { label: { ko: 'v1.5.0 릴리스 노트', en: 'v1.5.0 release notes' }, href: 'https://github.com/mrkayhyun/gito/releases/tag/v1.5.0' },
      { label: { ko: '명령어와 단축키 문서', en: 'Commands and key bindings' }, href: 'https://github.com/mrkayhyun/gito/blob/main/docs/commands.md' },
    ],
  },
  {
    slug: 'lumen',
    name: { ko: 'Lumen', en: 'Lumen' },
    public: false,
    status: { ko: '개발 중 · 베타 준비', en: 'In development · beta prep' },
    tagline: {
      ko: 'PostgreSQL·MySQL/MariaDB·SQLite를 다루는 데스크톱 DB 클라이언트',
      en: 'A desktop database client for PostgreSQL, MySQL/MariaDB and SQLite',
    },
    summary: {
      ko: 'SQL 편집과 실행, 스키마 탐색, 결과 편집, 트랜잭션을 한 창에서 다룹니다. Rust 코어와 Tauri로 만들어 큰 결과도 가볍게 스크롤하는 것을 목표로 합니다.',
      en: 'Write and run SQL, browse schemas, edit results and manage transactions in one window. A Rust core on Tauri aims to keep large result sets light to scroll.',
    },
    features: {
      ko: [
        'SQL 편집기: 테이블·별칭 컬럼·CTE 자동완성, SQL 파서 기반 포매터',
        '큰 결과는 나눠 받아 화면에 보이는 행만 그리고, 메모리 한도를 넘으면 디스크로 내림',
        '실행 중인 쿼리 취소, 실행 계획(EXPLAIN) 트리, 쿼리 기록',
        '스키마 탐색기와 ⌘K 테이블·컬럼 검색',
        '기본 키가 확인된 테이블에서만 결과 그리드 편집, 수동 커밋·롤백 트랜잭션',
        'TLS(5단계 SSL 모드), SSH 터널, 비밀번호는 OS 키체인에 저장',
        '테마 9종(라이트·다크·고대비 포함)',
      ],
      en: [
        'SQL editor with completion for tables, aliased columns and CTEs, plus a parser-based formatter',
        'Large results arrive in batches; only visible rows are drawn, and results spill to disk past a memory budget',
        'Cancel running queries, view EXPLAIN plans as a tree, browse query history',
        'Schema explorer and ⌘K search across tables and columns',
        'Grid editing only for tables whose primary key is confirmed; manual commit and rollback',
        'TLS with five SSL modes, SSH tunnels, passwords stored in the OS keychain',
        'Nine themes, including light, dark and high contrast',
      ],
    },
    tech: ['Rust', 'Tauri 2', 'React', 'TypeScript', 'CodeMirror 6'],
    accent: '#c2410c',
    shot: lumenShot,
    shotAlt: {
      ko: 'Lumen 화면: 왼쪽 스키마 탐색기, 가운데 SQL 편집기와 100만 행 결과 그리드, 오른쪽 쿼리 통계',
      en: 'Lumen: schema explorer on the left, SQL editor and a one-million-row result grid in the middle, query statistics on the right',
    },
    shotCaption: {
      ko: '브라우저 데모 백엔드의 합성 데이터로 찍은 개발 중 화면입니다. 실제 DB 연결이 아닙니다.',
      en: 'In-development build running on the browser demo backend with synthetic data, not a real database.',
    },
  },
  {
    slug: 'stratum',
    name: { ko: 'Stratum', en: 'Stratum' },
    public: false,
    status: { ko: '개발 중', en: 'In development' },
    tagline: {
      ko: '데이터 표준 사전을 기준으로 설계하는 로컬 우선 웹 ERD 모델러',
      en: 'A local-first web ERD modeler built around a data standards dictionary',
    },
    summary: {
      ko: '논리명을 입력하면 표준 사전에 따라 물리명이 붙고, 관계를 그으면 FK가 전파됩니다. 작업은 브라우저에 자동 저장되며 서버 없이도 동작합니다.',
      en: 'Type a logical name and the standards dictionary fills in the physical name; draw a relationship and the foreign key propagates. Work is saved in the browser automatically and needs no server.',
    },
    features: {
      ko: [
        '표준 사전 기반 자동 명명(논리명 → 물리명), 표준 준수 검사와 준수율',
        '식별·비식별 관계와 FK 전파, 논리·물리·통합 보기, 주제영역',
        'MySQL·MariaDB·PostgreSQL·Oracle·SQL Server·SQLite DDL 생성과 역공학',
        '두 모델을 비교해 DBMS별 ALTER 스크립트 생성, 스냅샷 저장·복원',
        'erwin XML·drawDB·ChartDB·DBML·Mermaid·Prisma·정의서 CSV 가져오기',
        'DBML·Mermaid·SVG·PNG·정의서 CSV 내보내기, 자동 배치',
        '선택 사항: 사용자가 넣은 API 키나 로컬 모델로 자연어 → ERD, 모델 리뷰, 자연어 → SQL. 키가 없으면 AI 요청을 보내지 않습니다.',
      ],
      en: [
        'Automatic naming from a standards dictionary (logical → physical), with compliance checks and a compliance rate',
        'Identifying and non-identifying relationships with FK propagation; logical, physical and combined views; subject areas',
        'DDL generation and reverse engineering for MySQL, MariaDB, PostgreSQL, Oracle, SQL Server and SQLite',
        'Compare two models to generate ALTER scripts per DBMS; save and restore snapshots',
        'Import from erwin XML, drawDB, ChartDB, DBML, Mermaid, Prisma and spec-sheet CSV',
        'Export to DBML, Mermaid, SVG, PNG and spec-sheet CSV; automatic layout',
        'Optional AI with your own API key or a local model: natural language → ERD, model review, natural language → SQL. Without a key, no AI request is sent.',
      ],
    },
    tech: ['TypeScript', 'React 18', 'Vite', 'Zustand', 'elkjs'],
    accent: '#5b4ee6',
    shot: stratumShot,
    shotAlt: {
      ko: 'Stratum 화면: 쇼핑몰 샘플 모델의 엔터티 8개와 관계선, 왼쪽 엔터티 목록과 오른쪽 모델 요약',
      en: 'Stratum: the shopping-mall sample with eight entities and their relationships, an entity list on the left and a model summary on the right',
    },
    shotCaption: {
      ko: '기본 제공 쇼핑몰 샘플을 연 개발 중 화면입니다.',
      en: 'In-development build showing the bundled shopping-mall sample.',
    },
  },
  {
    slug: 'gyeol',
    name: { ko: '결 (Gyeol)', en: 'Gyeol' },
    public: false,
    status: { ko: '개발 중', en: 'In development' },
    tagline: {
      ko: '웹과 데스크톱에서 같은 코드로 동작하는 가벼운 BPMN 2.0 모델러',
      en: 'A lightweight BPMN 2.0 modeler that runs on the web and the desktop from one codebase',
    },
    summary: {
      ko: '“프로세스의 결을 그리는” 모델러입니다. 표준 .bpmn 파일로 저장해 다른 BPMN 도구와 주고받을 수 있고, 다이어그램에서 바로 프로세스 정의서(엑셀)를 만듭니다.',
      en: 'Gyeol (결, “grain”) is for drawing the grain of a process. It saves standard .bpmn files that other BPMN tools can open, and turns a diagram into a process spec spreadsheet.',
    },
    features: {
      ko: [
        'BPMN 2.0 요소 전체(이벤트·태스크·게이트웨이·하위 프로세스·풀/레인 등)와 속성 패널',
        '표준 BPMN 2.0 XML 저장으로 Camunda Modeler 등 다른 도구와 파일 호환',
        'bpmnlint 권장 규칙 26개로 검증, 오류·경고 배지',
        '토큰 시뮬레이션으로 흐름을 단계별 재생',
        'PDF·SVG·고해상도 PNG 내보내기, 담당(레인)별 시트가 있는 프로세스 정의서(.xlsx)',
        '유통·금융·의료·공공 등 산업별 예제 10종',
        '여러 탭, 미니맵, 세션 자동 복구, 한국어 UI. 데스크톱 앱은 macOS·Windows·Linux용으로 빌드할 수 있습니다',
      ],
      en: [
        'All BPMN 2.0 elements (events, tasks, gateways, subprocesses, pools and lanes, and more) with a properties panel',
        'Saves standard BPMN 2.0 XML, so files work with Camunda Modeler and other tools',
        'Validation with 26 recommended bpmnlint rules and error and warning badges',
        'Token simulation that replays the flow step by step',
        'Export to PDF, SVG and high-resolution PNG, plus a process spec (.xlsx) with one sheet per lane',
        'Ten industry examples, including retail, finance, healthcare and public services',
        'Tabs, minimap, session recovery and a Korean UI; desktop builds for macOS, Windows and Linux',
      ],
    },
    tech: ['Tauri 2', 'React', 'bpmn-js', 'bpmnlint'],
    accent: '#0f766e',
    shot: gyeolShot,
    shotAlt: {
      ko: '결 화면: 기안자·결재권자·구매팀 레인으로 나눈 구매 요청 결재 예제 다이어그램',
      en: 'Gyeol: the purchase-approval example diagram, split into requester, approver and purchasing lanes',
    },
    shotCaption: {
      ko: '기본 제공 “구매 요청 결재” 예제를 연 개발 중 화면입니다.',
      en: 'In-development build showing the bundled purchase-approval example (Korean UI).',
    },
  },
];

export function getProject(slug: string) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`unknown project ${slug}`);
  return p;
}
