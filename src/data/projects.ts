import type { ImageMetadata } from 'astro';

import gitoLauncher from '../assets/shots/gito/launcher.webp';
import gitoHunk from '../assets/shots/gito/hunk.webp';
import gitoStaged from '../assets/shots/gito/staged.webp';
import gitoLog from '../assets/shots/gito/log.webp';
import gitoCommitDetail from '../assets/shots/gito/commit-detail.webp';
import gitoCommitWizard from '../assets/shots/gito/commit-wizard.webp';
import gitoConflict from '../assets/shots/gito/conflict.webp';
import gitoBlame from '../assets/shots/gito/blame.webp';
import gitoBranch from '../assets/shots/gito/branch.webp';

import lumenRun from '../assets/shots/lumen/run.webp';
import lumenSearch from '../assets/shots/lumen/search.webp';
import lumenHistory from '../assets/shots/lumen/history.webp';
import lumenConnect from '../assets/shots/lumen/connect.webp';
import lumenSettings from '../assets/shots/lumen/settings.webp';
import lumenDark from '../assets/shots/lumen/dark-inspector.webp';
import lumenCompletion from '../assets/shots/lumen/completion.webp';
import lumenTable from '../assets/shots/lumen/table.webp';
import lumenPreflight from '../assets/shots/lumen/preflight.webp';
import lumenProdTx from '../assets/shots/lumen/prod-tx.webp';

import stratumCanvas from '../assets/shots/stratum/canvas.webp';
import stratumDdl from '../assets/shots/stratum/ddl.webp';
import stratumDict from '../assets/shots/stratum/dictionary.webp';
import stratumCompliance from '../assets/shots/stratum/compliance.webp';
import stratumImport from '../assets/shots/stratum/import.webp';
import stratumPhysical from '../assets/shots/stratum/physical.webp';
import stratumDark from '../assets/shots/stratum/dark.webp';

import gyeolHome from '../assets/shots/gyeol/home.webp';
import gyeolExamples from '../assets/shots/gyeol/examples.webp';
import gyeolEditor from '../assets/shots/gyeol/editor.webp';
import gyeolProps from '../assets/shots/gyeol/properties.webp';
import gyeolLint from '../assets/shots/gyeol/lint.webp';
import gyeolSim from '../assets/shots/gyeol/simulation.webp';
import gyeolExport from '../assets/shots/gyeol/export.webp';

export type Text = { ko: string; en: string };
const L = (ko: string, en: string): Text => ({ ko, en });

export interface Shot {
  img: ImageMetadata;
  alt: Text;
  caption: Text;
}
export interface Block {
  title: Text;
  body: Text;
}
export interface Feature extends Block {
  shot?: Shot;
  points?: { ko: string[]; en: string[] };
}
export interface BenchTable {
  title: Text;
  /** Column headers after the row-label column (tool names). */
  head: string[];
  rows: { label: Text; values: Text[] }[];
  note?: Text;
}
/** Measurements shown on a product page. Numbers only, with how they were taken. */
export interface Benchmark {
  lead: Text;
  method: { ko: string[]; en: string[] };
  tables: BenchTable[];
  footnote?: Text;
}
export interface Project {
  slug: 'gito' | 'lumen' | 'stratum' | 'gyeol';
  name: Text;
  public: boolean;
  status: Text;
  /** One-line value proposition used in the hero and on cards. */
  tagline: Text;
  summary: Text;
  tech: string[];
  accent: string;
  /** Card thumbnail and hero image when there is no GIF. */
  cover: Shot;
  /** Animated hero for Gito, served from /public. */
  gif?: { src: string; width: number; height: number; alt: Text; caption: Text };
  /** Note shown under the hero about how screens were made. */
  shotNote: Text;
  problems: Block[];
  features: Feature[];
  flow: Block[];
  platforms: { label: Text; value: Text }[];
  differences: Block[];
  faq: { q: Text; a: Text }[];
  gallery: Shot[];
  benchmark?: Benchmark;
  install?: { label: Text; code: string }[];
  links?: { label: Text; href: string }[];
  cta: { title: Text; body: Text };
}

const demoNote = L(
  '모든 화면은 공개용으로 만든 합성 예시 데이터로 찍었습니다. 실제 고객·회사 데이터나 접속 정보는 들어 있지 않습니다.',
  'Every screen was captured with synthetic sample data made for this page. No real customer or company data or connection details appear.',
);

export const projects: Project[] = [
  // ------------------------------------------------------------------ Gito
  {
    slug: 'gito',
    name: L('Gito', 'Gito'),
    public: true,
    status: L('공개 · MIT · v1.5.0', 'Public · MIT · v1.5.0'),
    tagline: L('터미널에서 필요한 Git 작업만 골라 실행하세요', 'Run just the Git task you need, right in the terminal'),
    summary: L(
      '같은 파일에서 필요한 부분만 커밋하고, 변경 이력을 검색하고, 충돌을 한 구간씩 해결하는 키보드 중심 Git TUI입니다. 명령마다 화면 하나가 열리고, 작업을 마치면 바로 셸로 돌아옵니다.',
      'A keyboard-driven Git TUI for staging part of a file, finding the commit that changed something, and resolving conflicts one hunk at a time. Each command opens one screen and drops you back at the shell when you are done.',
    ),
    tech: ['Go', 'Bubble Tea', 'Lip Gloss', 'GoReleaser'],
    accent: '#e8590c',
    cover: {
      img: gitoHunk,
      alt: L('gito status의 diff 화면에서 server.toml의 두 번째 변경 구간을 선택한 모습', 'gito status diff view with the second hunk of server.toml selected'),
      caption: L('변경 구간(hunk) 단위 스테이징', 'Hunk-level staging'),
    },
    gif: {
      src: '/gito-demo.gif',
      width: 1440,
      height: 754,
      alt: L(
        'gito에서 server.toml의 두 번째 변경 구간만 스테이징한 뒤 timeout을 검색해 커밋을 여는 데모',
        'Demo: staging the second hunk of server.toml in gito, then searching the log for timeout and opening the matching commit',
      ),
      caption: L('gito 저장소에 있는 데모 영상입니다.', 'The demo recording from the gito repository.'),
    },
    shotNote: L(
      '아래 화면은 예시용 저장소(가상의 작성자, example.com 메일)에서 gito v1.5.0을 실행해 찍었습니다.',
      'The screens below come from gito v1.5.0 running in a sample repository with made-up authors and example.com addresses.',
    ),
    problems: [
      {
        title: L('파일 일부만 커밋하기 번거롭다', 'Committing part of a file is fiddly'),
        body: L(
          '한 파일에 성격이 다른 수정이 섞이면 git add -p로 구간을 하나씩 넘겨야 합니다. gito는 diff를 보면서 원하는 구간만 골라 스테이징합니다.',
          'When one file holds unrelated edits, git add -p walks you through every hunk. gito shows the diff and lets you pick the hunk you want.',
        ),
      },
      {
        title: L('그 변경이 언제 들어왔는지 찾기 어렵다', 'Finding when a change landed takes digging'),
        body: L(
          'log, grep, show를 오가는 대신 커밋 제목·작성자·해시·변경 내용·날짜로 바로 걸러 보고, Enter로 패치까지 확인합니다.',
          'Instead of switching between log, grep and show, filter by subject, author, hash, changed text or date and press Enter to read the patch.',
        ),
      },
      {
        title: L('충돌 해결은 늘 긴장된다', 'Conflicts are stressful'),
        body: L(
          '충돌 표시를 손으로 지우는 대신, 양쪽 이름을 확인하고 구간마다 우리 쪽·상대 쪽·둘 다를 고른 뒤 저장과 스테이징을 한 번에 합니다.',
          'Rather than editing conflict markers by hand, read both side labels, choose ours, theirs or both for each hunk, then write and stage the file in one step.',
        ),
      },
    ],
    features: [
      {
        title: L('구간 단위 스테이징', 'Stage a single hunk'),
        body: L(
          'gito status에서 파일을 고르고 d로 diff를 엽니다. n/p로 구간을 옮기고 Space로 스테이징하면, 남은 수정은 Unstaged에 그대로 남습니다. 작업 파일은 건드리지 않습니다.',
          'In gito status, pick a file and press d to open its diff. Move between hunks with n and p, press Space to stage one, and the remaining edits stay unstaged. Your working file is not touched.',
        ),
        points: {
          ko: ['▶ 표시로 선택한 구간 확인', 'Staged 쪽에서 같은 방법으로 구간 해제', '미리보기 뒤 파일이 바뀌면 r로 새로고침'],
          en: ['A ▶ marker shows the selected hunk', 'Unstage a hunk the same way from the staged diff', 'Press r to refresh if the file changed after the preview'],
        },
        shot: {
          img: gitoHunk,
          alt: L('server.toml diff에서 두 번째 구간(로그 수준 변경)을 선택한 화면', 'server.toml diff with the second hunk, the log level change, selected'),
          caption: L('두 구간 중 로그 수준 변경만 골랐습니다.', 'Only the log-level hunk of two is selected.'),
        },
      },
      {
        title: L('같은 파일이 Staged와 Unstaged에 함께', 'One file, partly staged'),
        body: L(
          '구간 하나를 스테이징하면 server.toml이 Staged와 Unstaged 양쪽에 보입니다. 다음 커밋에 들어갈 내용과 남겨 둘 내용을 한눈에 구분할 수 있습니다.',
          'After staging one hunk, server.toml shows up under both Staged and Unstaged, so you can see what goes into the next commit and what stays behind.',
        ),
        shot: {
          img: gitoStaged,
          alt: L('gito status 목록에 server.toml이 Staged와 Unstaged에 모두 표시된 화면', 'gito status listing server.toml under both Staged and Unstaged'),
          caption: L('staged:1 unstaged:2, 같은 파일이 두 곳에 있습니다.', 'staged:1 unstaged:2, with the same file in both lists.'),
        },
      },
      {
        title: L('커밋 이력 검색', 'Search the history'),
        body: L(
          'gito log에서 /를 누르고 입력하면 바로 걸러집니다. Enter를 누르면 아직 불러오지 않은 이력까지 찾고, 한 번 더 누르면 그 커밋의 변경 내용이 열립니다. 경로를 주면(gito log src/) 그 경로의 이력만 봅니다.',
          'In gito log, press / and type to filter as you go. Enter searches beyond the loaded history, and Enter again opens the commit’s patch. Pass a path (gito log src/) to limit the history.',
        ),
        shot: {
          img: gitoLog,
          alt: L('gito log 화면: 해시, 날짜, 제목, 작성자가 있는 커밋 목록', 'gito log: a list of commits with hash, date, subject and author'),
          caption: L('커밋 목록에서 바로 검색과 상세 보기로 이어집니다.', 'Search and open details straight from the commit list.'),
        },
      },
      {
        title: L('커밋 상세와 패치', 'Commit details and patch'),
        body: L(
          '커밋을 열면 작성자, 날짜, 메시지, 변경 파일 통계와 전체 diff를 스크롤해서 볼 수 있습니다. q로 목록에 돌아옵니다.',
          'Opening a commit shows the author, date, message, file stats and the full diff in a scrollable view. Press q to go back to the list.',
        ),
        shot: {
          img: gitoCommitDetail,
          alt: L('read_timeout을 5s에서 10s로 바꾼 커밋의 상세 diff 화면', 'Commit detail showing read_timeout changed from 5s to 10s'),
          caption: L('“timeout”으로 찾은 커밋의 패치', 'The patch of the commit found with “timeout”'),
        },
      },
      {
        title: L('구간별 충돌 해결', 'Resolve conflicts hunk by hunk'),
        body: L(
          '병합·리베이스·체리픽이 충돌로 멈추면 충돌 화면이 열립니다. 구간마다 o(우리 쪽)·t(상대 쪽)·b(둘 다)를 고르고 w로 저장과 스테이징을 합니다. 모두 해결되면 c로 작업을 이어가고, A로 중단할 수 있습니다.',
          'When a merge, rebase or cherry-pick stops on a conflict, the conflict screen opens. Choose o (ours), t (theirs) or b (both) for each hunk, then press w to write and stage. Press c to continue once everything is resolved, or A to abort.',
        ),
        points: {
          ko: ['현재 브랜치와 들어오는 브랜치 이름 표시', 'u로 선택 되돌리기, O/T로 파일 전체 선택', 'q로 닫으면 진행 상태 유지'],
          en: ['Shows the current and incoming branch names', 'u undoes a choice; O and T take a whole file', 'Quitting with q leaves the operation in progress'],
        },
        shot: {
          img: gitoConflict,
          alt: L('gito conflict 화면: payment.go의 Timeout 값이 현재 브랜치는 2초, 들어오는 브랜치는 5초로 충돌', 'gito conflict screen: payment.go Timeout is 2s on the current branch and 5s on the incoming branch'),
          caption: L('양쪽 내용을 나란히 보고 고릅니다.', 'Compare both sides and choose.'),
        },
      },
      {
        title: L('5단계 커밋 마법사', 'Five-step commit wizard'),
        body: L(
          '유형 → 범위 → 제목 → 본문 → 확인 순서로 커밋 메시지를 만듭니다. 기본값은 Conventional Commits(feat/fix/docs 등)이고, 팀 규칙에 맞게 유형을 바꿀 수 있습니다. 원하면 설정한 모델에 staged diff를 보내 메시지를 제안받을 수 있습니다.',
          'Build a commit message in five steps: type, scope, subject, body, confirm. Defaults follow Conventional Commits (feat, fix, docs and so on), and you can define your team’s own types. Optionally, send the staged diff to a model you configure for a suggestion.',
        ),
        shot: {
          img: gitoCommitWizard,
          alt: L('gito commit의 커밋 유형 선택 화면', 'gito commit, choosing the commit type'),
          caption: L('커밋 유형부터 차례로 고릅니다.', 'Start by choosing the commit type.'),
        },
      },
      {
        title: L('런처 하나로 시작', 'One launcher for everything'),
        body: L(
          'gito만 실행하면 기본 명령 목록이 뜨고, 1–9·0으로 앞의 열 개를 바로 엽니다. 직접 등록한 훅은 그 아래에 붙습니다. branch, stash, tag, remote, reflog, blame, rebase, cherry-pick, undo, worktree, config도 같은 방식으로 다룹니다.',
          'Run gito with no arguments for the launcher and open the first ten commands with 1–9 or 0. Your own hooks are listed below them. Branch, stash, tag, remote, reflog, blame, rebase, cherry-pick, undo, worktree and config all work the same way.',
        ),
        shot: {
          img: gitoLauncher,
          alt: L('gito 런처: status부터 config까지 번호가 붙은 명령 목록', 'gito launcher: a numbered list of commands from status to config'),
          caption: L('번호나 방향키로 명령을 고릅니다.', 'Pick a command by number or with the arrow keys.'),
        },
      },
    ],
    flow: [
      { title: L('설치', 'Install'), body: L('Homebrew, go install, 또는 릴리스 파일로 설치하고 gito version으로 확인합니다.', 'Install with Homebrew, go install or a release archive, then run gito version.') },
      { title: L('저장소에서 실행', 'Run it in a repository'), body: L('gito로 메뉴를 열거나 gito status, gito log src/처럼 바로 원하는 작업으로 들어갑니다.', 'Open the launcher with gito, or go straight to a task with gito status or gito log src/.') },
      { title: L('키보드로 작업', 'Work from the keyboard'), body: L('화면 위쪽에 그 화면에서 쓸 수 있는 키가 늘 표시됩니다.', 'The keys that work on each screen are always listed at the top.') },
      { title: L('셸로 복귀', 'Back to the shell'), body: L('q를 누르면 셸로 돌아옵니다. 다음 명령은 평소처럼 이어서 입력하면 됩니다.', 'Press q to return to the shell and carry on as usual.') },
    ],
    platforms: [
      { label: L('운영체제', 'Operating systems'), value: L('macOS, Linux, Windows (릴리스 바이너리)', 'macOS, Linux and Windows (release binaries)') },
      { label: L('설치', 'Install'), value: L('Homebrew(macOS·Linux), go install(Go 1.24.7 이상), 릴리스 압축 파일', 'Homebrew (macOS, Linux), go install (Go 1.24.7+), release archives') },
      { label: L('필요한 것', 'Requires'), value: L('PATH에 있는 Git', 'Git on your PATH') },
      { label: L('언어', 'UI languages'), value: L('한국어, 영어, 일본어, 중국어 (SSH 접속에서도 동작)', 'English, Korean, Japanese and Chinese (works over SSH)') },
      { label: L('색상', 'Colors'), value: L('터미널 배경에 맞춰 라이트·다크 자동, NO_COLOR 지원', 'Adapts to light and dark terminals; honors NO_COLOR') },
      { label: L('셸 자동완성', 'Shell completion'), value: L('bash, zsh, fish', 'bash, zsh and fish') },
    ],
    differences: [
      {
        title: L('명령 하나 = 화면 하나', 'One command, one screen'),
        body: L('상주하는 대시보드가 아니라 필요한 작업 화면만 열고 끝나면 셸로 돌아옵니다. 셸 습관을 바꾸지 않아도 됩니다.', 'It does not take over the terminal. Each command opens the screen for that task and returns to the shell, so your shell habits stay the same.'),
      },
      {
        title: L('되돌리기 어려운 작업은 한 번 더 확인', 'Extra care for risky operations'),
        body: L('undo는 브랜치 전환 직후에는 리셋하지 않고, hard reset 전에는 확인을 받습니다. 보호 브랜치 패턴을 지정하면 삭제를 막습니다.', 'undo refuses to reset right after a branch switch and asks before a hard reset. Protected branch patterns block deletion.'),
      },
      {
        title: L('직접 고르는 훅', 'Hooks that run only when you choose'),
        body: L('등록한 명령은 메뉴에서 고를 때만 실행되고, 실행 전 정확한 명령줄을 보여 줍니다. 저장소에 든 훅은 직접 신뢰 설정을 해야 켜집니다.', 'Registered commands run only when you pick them, after showing the exact command line. Hooks shipped in a repository stay off until you trust that repository.'),
      },
    ],
    faq: [
      { q: L('Git을 대신하나요?', 'Does it replace Git?'), a: L('아니요. PATH에 있는 Git을 그대로 쓰고, 그 위에서 자주 하는 작업을 화면으로 다룹니다. 저장소 형식이나 설정은 바뀌지 않습니다.', 'No. It uses the Git on your PATH and gives frequent tasks a screen. Your repository and Git settings stay as they are.') },
      { q: L('Windows에서도 되나요?', 'Does it work on Windows?'), a: L('네. 릴리스 페이지에서 Windows용 압축 파일을 받아 실행 파일을 PATH에 넣으면 됩니다.', 'Yes. Download the Windows archive from the releases page and put the binary on your PATH.') },
      { q: L('모든 파일에서 구간 스테이징이 되나요?', 'Can I stage hunks in any file?'), a: L('수정된 텍스트 파일에서 됩니다. 새 파일·삭제·이름 변경·바이너리·모드 변경·심볼릭 링크·서브모듈·충돌 파일은 파일 단위 작업이나 Git을 쓰세요.', 'It works on modified text files. For new, deleted or renamed files, binaries, mode changes, symlinks, submodules and conflicts, use file-level actions or Git.') },
      { q: L('커밋 메시지 제안을 쓰면 코드가 외부로 나가나요?', 'Does the commit suggestion send my code anywhere?'), a: L('공급자를 직접 설정하고 커밋 유형 화면에서 a를 눌렀을 때만 staged diff를 그 모델로 보냅니다. 설정하지 않으면 아무것도 보내지 않습니다. 보내기 전에 git diff --cached로 민감한 내용이 없는지 확인하세요.', 'Only if you configure a provider and press a on the type screen; then the staged diff goes to that model. Without a provider nothing is sent. Check git diff --cached for sensitive content first.') },
      { q: L('언어와 테마는 어떻게 바꾸나요?', 'How do I change the language or theme?'), a: L('gito config에서 바꾸거나 설정 파일의 lang(en/ko/ja/zh)과 theme(auto/light/dark)을 고칩니다. GITO_LANG, GITO_THEME 환경 변수도 됩니다.', 'Use gito config, or set lang (en/ko/ja/zh) and theme (auto/light/dark) in the config file. The GITO_LANG and GITO_THEME environment variables work too.') },
      { q: L('라이선스는요?', 'What is the license?'), a: L('MIT입니다. 이슈와 풀 리퀘스트를 환영합니다.', 'MIT. Issues and pull requests are welcome.') },
    ],
    gallery: [
      {
        img: gitoBlame,
        alt: L('gito blame server.toml: 줄마다 커밋, 작성자, 날짜 표시', 'gito blame server.toml: commit, author and date for each line'),
        caption: L('blame: 줄마다 마지막으로 바꾼 커밋', 'blame: the last commit to touch each line'),
      },
      {
        img: gitoBranch,
        alt: L('gito branch: 브랜치 목록과 필터 입력창', 'gito branch: branch list with a filter box'),
        caption: L('branch: 걸러 보고 전환·생성·이름 변경·삭제', 'branch: filter, switch, create, rename or delete'),
      },
    ],
    install: [
      { label: L('macOS · Linux (Homebrew)', 'macOS or Linux (Homebrew)'), code: 'brew install mrkayhyun/tap/gito' },
      { label: L('Go 1.24.7 이상', 'Go 1.24.7 or newer'), code: 'go install github.com/mrkayhyun/gito@latest' },
      { label: L('설치 확인', 'Check the install'), code: 'gito version' },
    ],
    links: [
      { label: L('GitHub 저장소', 'GitHub repository'), href: 'https://github.com/mrkayhyun/gito' },
      { label: L('최신 릴리스 (macOS·Linux·Windows 바이너리)', 'Latest release (macOS, Linux and Windows binaries)'), href: 'https://github.com/mrkayhyun/gito/releases/latest' },
      { label: L('v1.5.0 릴리스 노트', 'v1.5.0 release notes'), href: 'https://github.com/mrkayhyun/gito/releases/tag/v1.5.0' },
      { label: L('명령어와 단축키 문서', 'Commands and key bindings'), href: 'https://github.com/mrkayhyun/gito/blob/main/docs/commands.md' },
    ],
    cta: {
      title: L('지금 바로 설치해 보세요', 'Try it now'),
      body: L('한 줄이면 설치됩니다. 써 보고 불편한 점은 GitHub 이슈로 알려 주세요.', 'It installs with one command. Tell me what gets in your way through GitHub issues.'),
    },
  },

  // ------------------------------------------------------------------ Lumen
  {
    slug: 'lumen',
    name: L('Lumen', 'Lumen'),
    public: false,
    status: L('개발 중 · 베타 준비', 'In development · beta prep'),
    tagline: L('큰 결과도 가볍게 다루는 데스크톱 DB 클라이언트', 'A desktop database client that stays light with large results'),
    summary: L(
      'PostgreSQL, MySQL/MariaDB, SQLite에 연결해 SQL을 쓰고 실행하고, 스키마를 둘러보고, 결과를 편집합니다. Rust 코어가 결과를 나눠 받아 화면에 보이는 행만 그리기 때문에 100만 행 결과도 부드럽게 스크롤하는 것을 목표로 합니다.',
      'Connect to PostgreSQL, MySQL/MariaDB or SQLite to write and run SQL, browse schemas and edit results. A Rust core fetches results in batches and only draws the visible rows, aiming to keep even a million-row result smooth to scroll.',
    ),
    tech: ['Rust', 'Tauri 2', 'React', 'TypeScript', 'CodeMirror 6'],
    accent: '#c2410c',
    cover: {
      img: lumenRun,
      alt: L('Lumen 메인 화면: 왼쪽 스키마 탐색기, 가운데 SQL 편집기와 100만 행 결과 그리드, 오른쪽 쿼리 통계', 'Lumen main window: schema explorer, SQL editor with a one-million-row result grid, and query statistics'),
      caption: L('100만 행 결과와 실행 통계(첫 배치 시간, 메모리, 디스크로 내린 양)', 'A one-million-row result with run statistics (first batch, memory, data spilled to disk)'),
    },
    shotNote: L(
      '화면은 개발 중인 빌드를 DB 없이 도는 브라우저 데모 모드로 띄워 찍었습니다. 스키마와 행은 데모용으로 만든 가짜 데이터이고, 연결 이름(demo-analytics, demo-prod)도 데모용입니다. 실제 DB에 연결한 화면이 아닙니다.',
      'Screens come from an in-development build running in its browser demo mode, which needs no database. The schema and rows are fake demo data, and the connection names (demo-analytics, demo-prod) are demo names too. None of it is a real database connection.',
    ),
    problems: [
      {
        title: L('큰 결과를 열면 클라이언트가 멈춘다', 'Big results freeze the client'),
        body: L('결과 전체를 메모리에 올리는 대신, 나눠 받아 보이는 범위만 화면으로 보냅니다. 결과가 메모리 한도를 넘으면 디스크로 내립니다.', 'Instead of loading the whole result into memory, Lumen fetches it in batches and sends only the visible range to the screen. Results that exceed a memory budget spill to disk.'),
      },
      {
        title: L('운영 DB에서 실수할까 걱정된다', 'Fear of mistakes on production'),
        body: L('실행 전에 실행 계획을 읽어 무거운 쿼리와 되돌릴 수 없는 문장을 먼저 알려 줍니다. 그리드 편집은 기본 키가 확인된 테이블에서만 열리고, 적용 전 변경 SQL을 미리 봅니다. 수동 트랜잭션으로 커밋·롤백을 직접 고를 수 있습니다.', 'Before a query runs, Lumen reads its plan and flags heavy queries and statements that cannot be undone. Grid editing only opens on tables whose primary key is confirmed, and you preview the SQL before applying it. Manual transactions let you decide when to commit or roll back.'),
      },
      {
        title: L('도구가 무겁고 산만하다', 'Heavy, cluttered tools'),
        body: L('OS 기본 WebView 위에서 도는 Tauri 앱이라 가볍게 뜨고, 탐색기·편집기·결과·검사 패널만 남긴 단순한 화면을 목표로 합니다.', 'It is a Tauri app on the OS WebView, so it starts light, and the window keeps to explorer, editor, results and an inspector.'),
      },
    ],
    features: [
      {
        title: L('큰 결과도 끊김 없이', 'Large results without stalls'),
        body: L('결과는 배치 단위로 스트리밍되고, 그리드는 지금 보이는 행만 바이너리로 받아 그립니다. 오른쪽 패널에서 첫 배치 시간, 전체 시간, 메모리 사용량, 디스크로 내린 양, 스크롤 fps를 바로 확인합니다. 실행 중인 쿼리는 취소할 수 있습니다.', 'Results stream in batches and the grid fetches only the rows on screen in a binary format. The side panel shows time to first batch, total time, memory, data spilled to disk and scroll fps. Running queries can be cancelled.'),
        shot: {
          img: lumenRun,
          alt: L('fulfilment_queue.sql 실행 결과 1,000,000행과 쿼리 통계 패널', 'fulfilment_queue.sql returning 1,000,000 rows, with the query statistics panel'),
          caption: L('데모 데이터 100만 행을 실행한 화면', 'Running a query over one million demo rows'),
        },
      },
      {
        title: L('스키마를 알고 있는 편집기', 'An editor that knows your schema'),
        body: L('FROM·JOIN 뒤에서 테이블을, 별칭 뒤에서 그 테이블의 컬럼을, CTE 이름까지 자동완성합니다. 컬럼 타입과 기본 키 여부가 함께 보입니다. SQL 파서 기반 포매터는 파싱에 실패하면 원문을 그대로 둡니다.', 'It completes tables after FROM and JOIN, columns after an alias, and CTE names, showing column types and primary keys. The parser-based formatter leaves your SQL untouched if it cannot parse it.'),
        shot: {
          img: lumenCompletion,
          alt: L('c. 뒤에 customers 테이블의 컬럼(id, email, name, region, created_at) 자동완성 목록이 뜬 화면', 'Completion list after c. showing customers columns: id, email, name, region, created_at'),
          caption: L('JOIN한 테이블 별칭으로 컬럼 자동완성', 'Column completion through a join alias'),
        },
      },
      {
        title: L('⌘K로 테이블·컬럼 찾기', 'Jump anywhere with ⌘K'),
        body: L('열린 연결의 테이블, 뷰, 컬럼을 한 번에 검색합니다. 어느 스키마의 어떤 테이블에 있는 컬럼인지 같이 보여 주고, Enter로 테이블을 엽니다.', 'Search tables, views and columns across open connections. Each hit shows its schema and table, and Enter opens the table.'),
        shot: {
          img: lumenSearch,
          alt: L('cust를 입력한 검색 팔레트: customers 테이블과 두 개의 customer_id 컬럼', 'Search palette for “cust”: the customers table and two customer_id columns'),
          caption: L('스키마 전체를 가로지르는 검색', 'Search across every schema'),
        },
      },
      {
        title: L('실행 전에 위험을 먼저 확인', 'See the risk before it runs'),
        body: L('Run을 누르면 먼저 EXPLAIN으로 실행 계획만 읽고(쿼리는 실행하지 않습니다), 큰 테이블 전체 스캔, 조건 없는 조인, LIMIT 없는 큰 결과, WHERE 없는 UPDATE·DELETE 같은 위험을 한 확인 창에 모아 보여 줍니다. 그대로 실행하거나, LIMIT을 붙여 실행하거나, 취소할 수 있습니다.', 'When you press Run, Lumen first reads the plan with EXPLAIN (the query does not run) and collects risks such as a full scan of a large table, a join without a condition, a large result with no LIMIT, or an UPDATE or DELETE without WHERE into one dialog. You can run it anyway, run it with a LIMIT, or cancel.'),
        points: {
          ko: ['PostgreSQL, MySQL·MariaDB, SQLite의 실행 계획을 읽습니다', '경고 기준(예상 행 수, 비용)과 LIMIT 크기는 설정에서 바꿉니다', '계획을 읽지 못하거나 1.5초를 넘기면 계획 경고 없이 실행합니다(되돌릴 수 없는 문장 확인은 그대로 합니다)'],
          en: ['Reads plans on PostgreSQL, MySQL/MariaDB and SQLite', 'Set the warning thresholds (estimated rows, cost) and the LIMIT size in Settings', 'If the plan cannot be read or takes over 1.5 s, the query runs without plan warnings (the check for statements that cannot be undone still applies)'],
        },
        shot: {
          img: lumenPreflight,
          alt: L('SELECT * FROM orders를 실행하려 하자 뜬 확인 창: 약 100만 행 전체 스캔, LIMIT 없음 경고와 Cancel, Run with LIMIT 1,000, Run anyway 버튼', 'Confirmation dialog for SELECT * FROM orders: warnings for a full scan of about 1,000,000 rows and no LIMIT, with Cancel, Run with LIMIT 1,000 and Run anyway buttons'),
          caption: L('실행 전 쿼리 위험 확인 창', 'The pre-run risk check'),
        },
      },
      {
        title: L('운영 연결과 열린 트랜잭션이 한눈에', 'Production and open transactions at a glance'),
        body: L('연결 이름에 prod가 들어가면 운영 연결로 보고, 상단 연결 표시와 상태 표시줄 왼쪽에 PROD 구역을 띄웁니다. 운영 연결에서 데이터를 바꾸는 쿼리는 실행 전에 한 번 더 묻고, 무거운 쿼리 경고 기준은 10배 엄격해집니다. 수동 트랜잭션이 열려 있으면 상태 표시줄에 TX 구역(Transaction open)이 켜집니다.', 'A connection whose name contains “prod” is treated as production: a PROD segment appears next to the connection name and at the left of the status bar. Queries that change data on it ask first, and the heavy-query thresholds become ten times stricter. While a manual transaction is open, a TX segment (Transaction open) lights up in the status bar.'),
        shot: {
          img: lumenProdTx,
          alt: L('demo-prod 연결에서 수동 트랜잭션을 연 화면: 상단에 PROD 태그, 툴바에 TX open, 상태 표시줄 왼쪽에 PROD와 Transaction open 구역', 'The demo-prod connection with a manual transaction open: a PROD tag at the top, TX open in the toolbar, and PROD and Transaction open segments at the left of the status bar'),
          caption: L('상태 표시줄의 PROD·TX 구역 (데모 연결 이름에 prod를 넣어 찍었습니다)', 'PROD and TX segments in the status bar (the demo connection is named with “prod” to show them)'),
        },
      },
      {
        title: L('행 검사와 다크 테마', 'Row inspector and dark themes'),
        body: L('행을 고르면 오른쪽에 컬럼별 값이 정리되고, NULL은 따로 표시됩니다. 기본 테마는 Slate(다크)와 Slate Light(라이트)이고 OS 설정을 따릅니다. 고대비를 포함해 9가지 테마가 있으며 고른 테마는 저장됩니다.', 'Select a row to see every column’s value on the right, with NULL marked clearly. The default themes are Slate (dark) and Slate Light (light), following your OS setting. There are nine themes in all, including high contrast, and your choice is saved.'),
        shot: {
          img: lumenDark,
          alt: L('Slate 테마에서 4번째 행을 선택하자 오른쪽에 컬럼별 값이 표시된 화면', 'Slate theme with row 4 selected and its values listed on the right'),
          caption: L('Slate(다크) 테마와 행 검사 패널', 'The Slate (dark) theme with the row inspector'),
        },
      },
      {
        title: L('보안 연결', 'Secure connections'),
        body: L('PostgreSQL·MySQL·MariaDB·SQLite 연결을 만들고, TLS는 disable부터 verify-full까지 다섯 단계 SSL 모드를 고릅니다. 베스천을 거쳐야 하면 SSH 터널(비밀번호 또는 개인 키)을 켭니다. 비밀번호를 기억하게 하면 OS 키체인에 저장합니다.', 'Create PostgreSQL, MySQL, MariaDB or SQLite connections and choose one of five SSL modes, from disable to verify-full. Turn on an SSH tunnel (password or private key) when you go through a bastion. Remembered passwords are kept in the OS keychain.'),
        shot: {
          img: lumenConnect,
          alt: L('새 연결 대화상자에서 SQLite를 선택해 데이터베이스 파일 입력란이 보이는 화면', 'New connection dialog with SQLite selected, showing the database file field'),
          caption: L('연결 대화상자 (SQLite 선택)', 'The connection dialog with SQLite selected'),
        },
      },
      {
        title: L('쿼리 기록', 'Query history'),
        body: L('실행한 SQL이 연결, 시간, 행 수, 걸린 시간과 함께 남습니다. 검색해서 찾고, 누르면 새 탭에서 다시 엽니다.', 'Every SQL you run is kept with its connection, time, row count and duration. Search it and click an entry to reopen it in a new tab.'),
        shot: {
          img: lumenHistory,
          alt: L('왼쪽 패널에 EXPLAIN과 SELECT 실행 기록이 시간과 연결 이름과 함께 표시된 화면', 'History panel listing EXPLAIN and SELECT runs with time and connection name'),
          caption: L('기록 패널', 'The history panel'),
        },
      },
      {
        title: L('세세하게 고르는 설정', 'Settings you can tune'),
        body: L('테마, 밀도(보통·조밀), 애니메이션, 편집기, 결과 그리드, 실행 전 확인 같은 동작을 한 창에서 바꿉니다.', 'Change the theme, density, motion, editor, result grid and confirm-before-run behavior from one window.'),
        shot: {
          img: lumenSettings,
          alt: L('설정 창의 Appearance 섹션: 테마 9개, 밀도, 확대, 애니메이션', 'Settings, Appearance section: nine themes, density, zoom and motion'),
          caption: L('설정 창', 'The settings window'),
        },
      },
    ],
    flow: [
      { title: L('연결 추가', 'Add a connection'), body: L('탐색기의 +로 DB 종류를 고르고 접속 정보를 넣습니다. 필요하면 TLS와 SSH 터널을 켭니다.', 'Press + in the explorer, pick a database type and enter the details. Turn on TLS or an SSH tunnel if needed.') },
      { title: L('둘러보기', 'Explore'), body: L('스키마 트리나 ⌘K로 테이블을 찾고 더블클릭으로 엽니다.', 'Find a table in the schema tree or with ⌘K and double-click to open it.') },
      { title: L('쓰고 실행', 'Write and run'), body: L('자동완성을 받으며 SQL을 쓰고 ⌘↵로 실행합니다. 실행 계획은 Explain으로 봅니다.', 'Write SQL with completion and run it with ⌘↵. Use Explain to see the plan.') },
      { title: L('확인하고 반영', 'Review and apply'), body: L('그리드에서 값을 고치면 변경 SQL을 미리 보고 적용합니다. 수동 트랜잭션이면 마지막에 커밋하거나 롤백합니다.', 'Edit values in the grid, preview the generated SQL and apply it. In manual mode, commit or roll back at the end.') },
    ],
    platforms: [
      { label: L('데이터베이스', 'Databases'), value: L('PostgreSQL(Redshift·CockroachDB 방언 포함), MySQL, MariaDB, SQLite', 'PostgreSQL (with Redshift and CockroachDB dialects), MySQL, MariaDB, SQLite') },
      { label: L('운영체제', 'Operating system'), value: L('macOS부터 준비 중 (다른 OS는 정해지지 않았습니다)', 'macOS first (other platforms not decided yet)') },
      { label: L('연결 보안', 'Connection security'), value: L('TLS 5단계 SSL 모드, SSH 터널, OS 키체인', 'TLS with five SSL modes, SSH tunnels, OS keychain') },
      { label: L('배포 상태', 'Availability'), value: L('공개 전 (베타 준비 중)', 'Not released yet (preparing a beta)') },
    ],
    differences: [
      { title: L('결과 크기에 덜 흔들리는 구조', 'Built for large results'), body: L('스트리밍, 화면 범위만 보내는 바이너리 전송, 메모리 한도를 넘으면 디스크로 내리는 결과 저장소를 Rust로 만들었습니다.', 'Streaming, a binary transfer of just the visible range, and a result store that spills to disk past a memory budget, all in Rust.') },
      { title: L('안전한 편집이 기본값', 'Safe editing by default'), body: L('실행 전에 계획을 읽어 위험한 쿼리를 묻고, 직접 입력한 SQL 결과는 읽기 전용입니다. 탐색기에서 연 테이블만 기본 키 기준으로 편집하고, 저장하지 않은 변경이 있으면 탭이나 창을 닫기 전에 묻습니다.', 'Risky queries are caught from their plan before they run, and results of hand-written SQL are read-only. Only tables opened from the explorer can be edited, keyed by their primary key, and Lumen asks before closing a tab or window with unsaved changes.') },
      { title: L('수치로 보이는 성능', 'Performance you can see'), body: L('쿼리마다 첫 배치, 전체 시간, 메모리, 디스크 사용량, 스크롤 fps를 보여 줘서 무엇이 느린지 바로 알 수 있습니다.', 'Each query reports first batch, total time, memory, disk use and scroll fps, so you can tell what is slow.') },
    ],
    faq: [
      { q: L('언제 쓸 수 있나요?', 'When can I use it?'), a: L('지금은 베타를 준비하고 있습니다. 공개 일정이 정해지면 GitHub에 먼저 알리겠습니다.', 'A beta is in preparation. The release will be announced on GitHub first.') },
      { q: L('어떤 DB를 지원하나요?', 'Which databases are supported?'), a: L('PostgreSQL(Redshift·CockroachDB 방언 포함), MySQL, MariaDB, SQLite입니다.', 'PostgreSQL (including Redshift and CockroachDB dialects), MySQL, MariaDB and SQLite.') },
      { q: L('비밀번호는 어디에 저장되나요?', 'Where are passwords stored?'), a: L('“Remember password”를 켰을 때만 OS 키체인에 저장합니다. 연결 정보 파일에는 비밀번호를 넣지 않습니다.', 'Only in the OS keychain, and only if you turn on “Remember password”. The connection file never contains passwords.') },
      { q: L('Windows나 Linux 버전도 나오나요?', 'Will there be Windows or Linux builds?'), a: L('지금은 macOS를 먼저 준비하고 있고, 다른 OS는 아직 정하지 않았습니다.', 'macOS comes first. Other platforms are not decided yet.') },
      { q: L('화면의 데이터는 실제 데이터인가요?', 'Is the data in the screenshots real?'), a: L('아닙니다. 브라우저 데모 모드가 만든 가짜 스키마와 합성 행입니다.', 'No. It is a fake schema with synthetic rows from the browser demo mode.') },
    ],
    gallery: [
      {
        img: lumenTable,
        alt: L('탐색기에서 orders 테이블을 더블클릭해 새 탭에서 연 화면', 'The orders table opened in a new tab from the explorer'),
        caption: L('탐색기에서 테이블 열기', 'Opening a table from the explorer'),
      },
    ],
    benchmark: {
      lead: L(
        '2026년 12월 30일에 Lumen과 DBeaver, DataGrip, Beekeeper Studio를 같은 조건에서 잰 결과입니다. 기기 한 대에서 잰 값이라 다른 기기나 원격 DB에서는 달라질 수 있습니다.',
        'Lumen, DBeaver, DataGrip and Beekeeper Studio, measured under the same conditions on December 30, 2026. These numbers come from one machine and may differ on other hardware or with a remote database.',
      ),
      method: {
        ko: [
          '기기: Apple M4 Pro(메모리 24 GB) 한 대, macOS',
          'DB: 같은 기기의 Docker에서 돌린 PostgreSQL 17(설정 기본값). 합성 데이터만 썼고, 쿼리는 10만 행 × 7열, 100만 행 × 7열, 10만 행 × 60열 테이블에 대한 SELECT * 세 가지입니다.',
          '도구: 개발 중인 Lumen 릴리스 빌드, DBeaver Community 26.3.1, DataGrip 2026.3, Beekeeper Studio Community 6.3.7. 연결만 추가하고 설정은 기본값 그대로 두었습니다.',
          '기본 행 제한이 도구마다 다릅니다. Lumen은 결과 전체를 받으면서 첫 배치부터 그리고, DBeaver는 200행, DataGrip은 500행, Beekeeper Studio는 50,000행까지 화면에 올립니다. 그래서 첫 화면 시간은 쿼리 전체를 끝내는 시간이 아닙니다.',
          '모든 도구를 같은 외부 계측기로 쟀습니다. 창을 60 fps로 캡처해 실행 키 입력부터 결과 그리드가 그려질 때까지를 재므로 오차는 한 프레임(약 17 ms)입니다. 쿼리 측정은 워밍업 1회를 뺀 3회의 중앙값입니다.',
          '메모리는 앱과 보조 프로세스를 합친 물리 메모리 사용량(활동 모니터의 “메모리” 값)이고, 결과가 화면에 뜨고 1초 뒤에 쟀습니다.',
        ],
        en: [
          'Machine: one Apple M4 Pro (24 GB memory) running macOS.',
          'Database: PostgreSQL 17 with default settings, in Docker on the same machine. Synthetic data only; the queries are SELECT * on tables of 100,000 rows × 7 columns, 1,000,000 rows × 7 columns and 100,000 rows × 60 columns.',
          'Tools: an in-development Lumen release build, DBeaver Community 26.3.1, DataGrip 2026.3 and Beekeeper Studio Community 6.3.7. Only a connection was added; every setting was left at its default.',
          'Default row limits differ. Lumen fetches the whole result and draws from the first batch, DBeaver shows 200 rows, DataGrip 500 rows and Beekeeper Studio up to 50,000 rows. Time to first screen is therefore not the time to finish the query.',
          'Every tool was measured with the same external probe. It captures the window at 60 fps and times from the run keystroke to the result grid being drawn, so the resolution is one frame (about 17 ms). Query numbers are the median of 3 runs after one warm-up run.',
          'Memory is the physical footprint of the app and its helper processes (the “Memory” value in Activity Monitor), read one second after the result appeared.',
        ],
      },
      tables: [
        {
          title: L('결과 첫 화면까지 걸린 시간 (ms, 3회 중앙값)', 'Time to first result screen (ms, median of 3)'),
          head: ['Lumen', 'DBeaver', 'DataGrip', 'Beekeeper Studio'],
          rows: [
            { label: L('10만 행 × 7열', '100k rows × 7 columns'), values: [L('100', '100'), L('127', '127'), L('422', '422'), L('1,207', '1,207')] },
            { label: L('100만 행 × 7열', '1M rows × 7 columns'), values: [L('91', '91'), L('134', '134'), L('431', '431'), L('2,079', '2,079')] },
            { label: L('10만 행 × 60열', '100k rows × 60 columns'), values: [L('93', '93'), L('328', '328'), L('481', '481'), L('6,213', '6,213')] },
            { label: L('화면에 올라간 행 (기본 설정)', 'Rows loaded into the grid (defaults)'), values: [L('전체(스트리밍)', 'All (streamed)'), L('200', '200'), L('500', '500'), L('50,000', '50,000')] },
          ],
        },
        {
          title: L('결과 표시 후 메모리 (MB)', 'Memory after the result is shown (MB)'),
          head: ['Lumen', 'DBeaver', 'DataGrip', 'Beekeeper Studio'],
          rows: [
            { label: L('10만 행 × 7열', '100k rows × 7 columns'), values: [L('369', '369'), L('857', '857'), L('1,960', '1,960'), L('1,509', '1,509')] },
            { label: L('100만 행 × 7열', '1M rows × 7 columns'), values: [L('390', '390'), L('862', '862'), L('1,979', '1,979'), L('1,816', '1,816')] },
            { label: L('10만 행 × 60열', '100k rows × 60 columns'), values: [L('404', '404'), L('865', '865'), L('1,968', '1,968'), L('2,945', '2,945')] },
          ],
          note: L('결과 탭을 다루는 방식이 도구마다 달라, 같은 앱에서 앞서 실행한 결과가 일부 남아 있을 수 있습니다.', 'Tools handle result tabs differently, so part of an earlier result in the same app may still be in memory.'),
        },
        {
          title: L('콜드 스타트: 앱 실행부터 창이 뜰 때까지 (ms, 3회 중앙값)', 'Cold start: launch to window shown (ms, median of 3)'),
          head: ['Lumen', 'DBeaver'],
          rows: [
            { label: L('창 표시', 'Window shown'), values: [L('292', '292'), L('2,675', '2,675')] },
          ],
          note: L('Lumen과 DBeaver만 쟀습니다. 앱 프로세스가 없는 상태에서 시작했고, 디스크 캐시는 비우지 않았습니다.', 'Only Lumen and DBeaver were measured. Each launch started with no app process running; the disk cache was not cleared.'),
        },
      ],
      footnote: L('아직 비교 값이 확정되지 않은 항목은 싣지 않았습니다.', 'Items whose comparison is not final yet are left out.'),
    },
    cta: {
      title: L('베타 소식을 받아 보세요', 'Hear about the beta'),
      body: L('공개 일정과 베타 소식은 GitHub에서 가장 먼저 알립니다.', 'Release dates and beta news go out on GitHub first.'),
    },
  },

  // ------------------------------------------------------------------ Stratum
  {
    slug: 'stratum',
    name: L('Stratum', 'Stratum'),
    public: false,
    status: L('개발 중', 'In development'),
    tagline: L('표준 사전에 맞춰 설계하는 웹 ERD 모델러', 'A web ERD modeler that designs to your data standards'),
    summary: L(
      '논리명을 입력하면 데이터 표준 사전에 따라 물리명과 도메인이 붙고, 관계를 그으면 FK가 자동으로 전파됩니다. 6개 DBMS의 DDL을 만들고 기존 DDL과 다른 모델러 파일을 가져올 수 있습니다. 작업은 브라우저에 자동 저장되며 서버 없이 동작합니다.',
      'Type a logical name and the data standards dictionary fills in the physical name and domain; draw a relationship and the foreign key propagates. Generate DDL for six DBMSs and import existing DDL or files from other modelers. Work is saved in the browser automatically, with no server required.',
    ),
    tech: ['TypeScript', 'React 18', 'Vite', 'Zustand', 'elkjs'],
    accent: '#5b4ee6',
    cover: {
      img: stratumCanvas,
      alt: L('Stratum 캔버스: 쇼핑몰 샘플의 엔터티 8개와 관계선, 주문 주제영역', 'Stratum canvas: the shopping-mall sample with eight entities, relationships and an order subject area'),
      caption: L('쇼핑몰 샘플 모델 (통합 보기)', 'The shopping-mall sample (combined view)'),
    },
    shotNote: L(
      '화면은 개발 중인 빌드에 기본으로 들어 있는 쇼핑몰 샘플 모델로 찍었습니다.',
      'Screens use the shopping-mall sample model bundled with the in-development build.',
    ),
    problems: [
      {
        title: L('명명 규칙을 사람이 지키기 어렵다', 'Naming rules are hard to keep by hand'),
        body: L('“고객번호”를 CUST_NO로 바꾸는 일을 매번 사전을 찾아 하면 실수가 쌓입니다. Stratum은 표준 단어와 도메인으로 물리명과 타입을 자동으로 붙이고 준수율을 계산합니다.', 'Looking up the dictionary every time to turn “customer number” into CUST_NO invites mistakes. Stratum applies standard words and domains automatically and tracks a compliance rate.'),
      },
      {
        title: L('도구를 바꾸면 모델을 다시 그려야 한다', 'Switching tools means redrawing'),
        body: L('erwin, dbdiagram(DBML), drawDB, ChartDB, Mermaid, Prisma, 정의서 CSV, SQL DDL을 그대로 가져옵니다.', 'Import erwin, dbdiagram (DBML), drawDB, ChartDB, Mermaid, Prisma, spec-sheet CSV or SQL DDL as they are.'),
      },
      {
        title: L('모델과 DB가 따로 논다', 'Model and database drift apart'),
        body: L('두 모델(스냅샷 포함)을 비교해 DBMS별 ALTER 스크립트를 규칙으로 만들어, 바뀐 부분만 반영할 수 있습니다.', 'Compare two models, including snapshots, to generate rule-based ALTER scripts for each DBMS and apply only what changed.'),
      },
    ],
    features: [
      {
        title: L('논리·물리·통합 보기', 'Logical, physical and combined views'),
        body: L('같은 모델을 논리명, 물리명, 둘 다로 전환해 봅니다. 엔터티는 키·메인·행위 등으로 분류되고, 주제영역으로 묶을 수 있습니다. 표기법은 IE와 Barker 중에서 고릅니다.', 'Switch the same model between logical names, physical names or both. Entities are classified (key, main, action and so on) and can be grouped into subject areas. Choose IE or Barker notation.'),
        shot: {
          img: stratumPhysical,
          alt: L('물리 보기로 전환해 TB_CUST, TB_ORD 같은 물리 테이블명이 보이는 캔버스', 'Physical view showing table names such as TB_CUST and TB_ORD'),
          caption: L('물리 보기', 'Physical view'),
        },
      },
      {
        title: L('데이터 표준 사전', 'Data standards dictionary'),
        body: L('표준 단어(한글명·영문 약어·영문명), 표준 도메인, 표준 용어를 관리합니다. 한글 논리명을 가장 긴 단어부터 나눠 약어로 물리명을 만들고, 마지막 분류어의 도메인을 적용합니다. CSV로 내보내고 가져올 수 있습니다.', 'Manage standard words (Korean name, abbreviation, English name), domains and terms. A Korean logical name is split from the longest word, abbreviated into a physical name, and given the domain of its final class word. Export and import as CSV.'),
        shot: {
          img: stratumDict,
          alt: L('데이터 표준 사전 창: 표준단어 52개 목록(고객 CUST, 주문 ORD 등)', 'Standards dictionary with 52 standard words such as 고객 CUST and 주문 ORD'),
          caption: L('표준 단어 목록', 'Standard words'),
        },
      },
      {
        title: L('표준 준수 검사', 'Compliance check'),
        body: L('엔터티와 속성마다 표준을 지켰는지 검사하고 준수율을 보여 줍니다. 사전에 없는 단어를 등록한 뒤 “전체 표준 일괄 적용”으로 한 번에 고치고, 리포트를 CSV로 받을 수 있습니다.', 'Check every entity and attribute against the standards and see a compliance rate. Add missing words, fix everything with “apply standards to all”, and download the report as CSV.'),
        shot: {
          img: stratumCompliance,
          alt: L('표준 준수 검사 창: 준수율 100%, 엔터티별 준수율 표', 'Compliance check: 100% overall with a per-entity table'),
          caption: L('샘플 모델의 준수율 100%', 'The sample model at 100% compliance'),
        },
      },
      {
        title: L('6개 DBMS DDL 생성', 'DDL for six DBMSs'),
        body: L('MySQL, MariaDB, PostgreSQL, Oracle, SQL Server, SQLite용 CREATE 문을 코멘트와 제약 조건까지 만들어 복사하거나 .sql로 내려받습니다. 반대로 DDL을 붙여 넣어 모델을 만드는 역공학도 됩니다.', 'Generate CREATE statements for MySQL, MariaDB, PostgreSQL, Oracle, SQL Server and SQLite, with comments and constraints, then copy or download a .sql file. Reverse engineering works the other way, from pasted DDL to a model.'),
        shot: {
          img: stratumDdl,
          alt: L('DDL 생성 창: MySQL용 CREATE TABLE TB_CUST 등 스크립트', 'DDL window with MySQL CREATE TABLE statements such as TB_CUST'),
          caption: L('MySQL DDL 미리보기', 'MySQL DDL preview'),
        },
      },
      {
        title: L('다른 모델러에서 가져오기', 'Import from other modelers'),
        body: L('ERDCloud, dbdiagram.io, drawDB, ChartDB, erwin, ER/Studio, DA#, SqlDBM, Lucidchart, Mermaid, Prisma, DB 메타데이터 CSV에서 내보낸 파일을 놓거나 붙여 넣으면 형식을 알아서 판별합니다.', 'Drop or paste an export from ERDCloud, dbdiagram.io, drawDB, ChartDB, erwin, ER/Studio, DA#, SqlDBM, Lucidchart, Mermaid, Prisma or a database metadata CSV, and the format is detected for you.'),
        shot: {
          img: stratumImport,
          alt: L('다른 모델러에서 가져오기 창: 도구별 내보내기 안내 카드와 파일 놓기 영역', 'Import window with a card per source tool and a drop zone'),
          caption: L('가져오기 창', 'The import window'),
        },
      },
      {
        title: L('선택 사항: 내 키로 쓰는 AI', 'Optional AI with your own key'),
        body: L('AI는 꺼져 있는 것이 기본입니다. 직접 넣은 API 키나 로컬 모델(Ollama, LM Studio)로 자연어 → ERD, 모델 리뷰, 논리명·설명 채우기, 자연어 → SQL 등을 씁니다. 결과는 변경 미리보기로 먼저 보여 주고, 적용해도 실행 취소 한 번으로 되돌립니다. 키가 없으면 AI 요청을 보내지 않습니다.', 'AI is off by default. With your own API key or a local model (Ollama, LM Studio) you can turn a description into an ERD, review a model, fill in logical names and descriptions, or write SQL from plain language. Results appear as a change preview first, and one undo reverts them. Without a key, no AI request is sent.'),
      },
      {
        title: L('다크 모드와 자동 배치', 'Dark mode and auto layout'),
        body: L('계층형(좌→우, 위→아래)·격자 자동 배치는 두 알고리즘을 함께 돌려 선 교차가 적은 쪽을 고릅니다. 미니맵, 확대·축소, 다크 모드를 지원합니다.', 'Hierarchical (left-to-right, top-to-bottom) and grid layouts run two algorithms and keep the one with fewer crossings. There is a minimap, zoom and a dark mode.'),
        shot: {
          img: stratumDark,
          alt: L('다크 모드로 바꾼 Stratum 캔버스', 'The Stratum canvas in dark mode'),
          caption: L('다크 모드', 'Dark mode'),
        },
      },
    ],
    flow: [
      { title: L('샘플이나 빈 모델로 시작', 'Start from a sample or a blank model'), body: L('쇼핑몰 샘플과 블로그·SaaS 템플릿이 있습니다. 기존 DDL이나 다른 모델러 파일을 가져와도 됩니다.', 'There is a shopping-mall sample and blog and SaaS templates, or import existing DDL or another modeler’s file.') },
      { title: L('엔터티와 관계 그리기', 'Draw entities and relationships'), body: L('E로 엔터티, R로 관계를 추가합니다. 논리명을 쓰면 물리명이 붙고, 관계를 그으면 FK가 전파됩니다.', 'Press E for an entity and R for a relationship. Physical names follow logical names, and foreign keys propagate.') },
      { title: L('표준 검사', 'Check the standards'), body: L('준수율을 보고 빠진 단어를 사전에 등록한 뒤 일괄 적용합니다.', 'Look at the compliance rate, add missing words, then apply standards to everything.') },
      { title: L('산출물 만들기', 'Produce deliverables'), body: L('DDL·ALTER 스크립트, DBML·Mermaid, SVG·PNG, 엔터티·테이블·컬럼 정의서 CSV를 내보냅니다.', 'Export DDL and ALTER scripts, DBML and Mermaid, SVG and PNG, and entity, table and column spec sheets as CSV.') },
    ],
    platforms: [
      { label: L('실행 환경', 'Runs in'), value: L('최신 웹 브라우저 (정적 사이트, 서버 필요 없음)', 'A modern web browser (static site, no server needed)') },
      { label: L('오프라인', 'Offline'), value: L('더블클릭으로 여는 단일 HTML 파일 빌드', 'A single-HTML-file build you open by double-clicking') },
      { label: L('저장', 'Storage'), value: L('브라우저 자동 저장, JSON 파일 저장·열기, 선택적으로 직접 준비한 PostgreSQL에 리비전 저장', 'Browser autosave, JSON file save and open, and optional revisioned storage in a PostgreSQL you run') },
      { label: L('DDL 대상', 'DDL targets'), value: L('MySQL, MariaDB, PostgreSQL, Oracle, SQL Server, SQLite', 'MySQL, MariaDB, PostgreSQL, Oracle, SQL Server, SQLite') },
      { label: L('배포 상태', 'Availability'), value: L('공개 전 (개발 중)', 'Not released yet (in development)') },
    ],
    differences: [
      { title: L('표준화 실무를 그대로', 'Built around data standards work'), body: L('표준 단어·도메인·용어 사전과 준수 검사, 정의서 산출물까지 국내 데이터 표준화 작업 방식에 맞췄습니다.', 'Standard words, domains and terms, compliance checks and spec-sheet deliverables follow how data standardization is done in Korean projects.') },
      { title: L('로컬 우선', 'Local first'), body: L('모델은 내 브라우저와 파일에 남습니다. 계정이나 서버 없이 쓰고, 클라우드 저장은 원할 때만 켭니다.', 'Your model lives in your browser and your files. No account or server is needed; cloud storage is opt-in.') },
      { title: L('AI는 선택, 결과는 결정적', 'AI is optional; output is deterministic'), body: L('DDL과 ALTER 스크립트는 AI 없이 규칙으로 만듭니다. AI를 켜도 변경은 미리보기 후에만 반영됩니다.', 'DDL and ALTER scripts come from rules, not AI. Even with AI on, changes apply only after you preview them.') },
    ],
    faq: [
      { q: L('언제 쓸 수 있나요?', 'When can I use it?'), a: L('아직 개발 중입니다. 공개되면 GitHub에 먼저 알리겠습니다.', 'It is still in development. The release will be announced on GitHub first.') },
      { q: L('내 모델이 서버로 올라가나요?', 'Is my model uploaded anywhere?'), a: L('기본으로는 아닙니다. 브라우저 저장소와 내려받은 파일에만 있습니다. 클라우드 저장을 직접 설정하거나 AI를 켰을 때만 그쪽으로 데이터가 갑니다.', 'Not by default. It stays in browser storage and files you download. Data leaves only if you set up cloud storage yourself or turn on AI.') },
      { q: L('AI 없이도 쓸 만한가요?', 'Is it useful without AI?'), a: L('네. 모든 기본 기능은 AI 없이 동작하고, AI 코드는 설정 창을 열 때까지 불러오지도 않습니다.', 'Yes. Every core feature works without AI, and the AI code is not even loaded until you open its settings.') },
      { q: L('erwin 파일을 가져올 수 있나요?', 'Can I import erwin files?'), a: L('erwin에서 XML로 저장하거나 DDL을 만들어 가져오면 됩니다. 바이너리 원본은 해당 도구에서 XML·정의서·DDL로 내보낸 뒤 가져오세요.', 'Save as XML or generate DDL in erwin and import that. For binary originals, export XML, a spec sheet or DDL from the tool first.') },
    ],
    gallery: [
      {
        img: stratumCanvas,
        alt: L('Stratum 캔버스 통합 보기', 'Stratum canvas, combined view'),
        caption: L('통합 보기: 논리명과 물리명을 함께', 'Combined view: logical and physical names together'),
      },
    ],
    cta: {
      title: L('공개 소식을 받아 보세요', 'Hear about the release'),
      body: L('공개 일정은 GitHub에서 가장 먼저 알립니다.', 'The release will be announced on GitHub first.'),
    },
  },

  // ------------------------------------------------------------------ Gyeol
  {
    slug: 'gyeol',
    name: L('결 (Gyeol)', 'Gyeol'),
    public: false,
    status: L('개발 중', 'In development'),
    tagline: L('프로세스의 결을 그리는 가벼운 BPMN 2.0 모델러', 'A lightweight BPMN 2.0 modeler for drawing how work flows'),
    summary: L(
      '표준 .bpmn 파일로 저장해 다른 BPMN 도구와 주고받고, 규칙 검증과 토큰 시뮬레이션으로 흐름을 확인한 뒤, 다이어그램에서 바로 프로세스 정의서(엑셀)와 PDF를 만듭니다. 같은 코드가 웹 앱과 데스크톱 앱으로 동작합니다.',
      'Save standard .bpmn files that other BPMN tools open, check the flow with rule validation and token simulation, then turn the diagram into a process spec spreadsheet or PDF. The same code runs as a web app and a desktop app.',
    ),
    tech: ['Tauri 2', 'React', 'bpmn-js', 'bpmnlint'],
    accent: '#0f766e',
    cover: {
      img: gyeolEditor,
      alt: L('결 편집 화면: 관제·운영팀·고객지원 레인으로 나눈 서비스 장애 대응 예제', 'Gyeol editor: the incident response example split into monitoring, operations and support lanes'),
      caption: L('“서비스 장애 대응” 예제', 'The “incident response” example'),
    },
    shotNote: L(
      '화면은 개발 중인 웹 빌드에 기본으로 들어 있는 산업별 예제로 찍었습니다. UI는 한국어입니다.',
      'Screens use the industry examples bundled with the in-development web build. The UI is in Korean.',
    ),
    problems: [
      {
        title: L('도구마다 파일이 안 맞는다', 'Files do not move between tools'),
        body: L('BPMN 2.0 XML 표준 형식 그대로 저장해 Camunda Modeler, Bizagi, Signavio, ARIS, Visual Paradigm 등과 파일을 주고받을 수 있습니다.', 'Diagrams are saved as standard BPMN 2.0 XML, so files work with Camunda Modeler, Bizagi, Signavio, ARIS, Visual Paradigm and others.'),
      },
      {
        title: L('그린 흐름이 맞는지 확신이 없다', 'Is the diagram even right?'),
        body: L('bpmnlint 권장 규칙 26개로 끊긴 요소, 시작·종료 누락, 암묵적 분기 같은 문제를 표시하고, 토큰 시뮬레이션으로 흐름을 한 단계씩 따라가 봅니다.', 'Twenty-six recommended bpmnlint rules flag disconnected elements, missing start or end events and implicit splits, and token simulation lets you follow the flow step by step.'),
      },
      {
        title: L('다이어그램과 문서를 따로 만든다', 'Diagram and document are separate chores'),
        body: L('단계 번호, 담당(레인), 유형, 이전·다음 단계와 분기 조건을 표로 정리한 프로세스 정의서(.xlsx)를 바로 만듭니다.', 'Produce a process spec (.xlsx) that lists each step’s number, owner (lane), type, previous and next steps with branch conditions.'),
      },
    ],
    features: [
      {
        title: L('BPMN 2.0 전체 요소 모델링', 'Full BPMN 2.0 modeling'),
        body: L('이벤트, 태스크, 게이트웨이, 하위 프로세스, 풀·레인, 데이터, 그룹, 주석까지 다룹니다. 요소 옆 컨텍스트 패드로 다음 요소를 잇고, 유형 변경·정렬·균등 배치·공간 도구·요소 검색을 씁니다. 여러 탭, 미니맵, 실행 취소, 세션 자동 복구가 됩니다.', 'Events, tasks, gateways, subprocesses, pools and lanes, data, groups and annotations are all supported. The context pad connects the next element; there is type change, alignment, distribution, a space tool and element search. Tabs, a minimap, undo and session recovery are included.'),
        shot: {
          img: gyeolEditor,
          alt: L('세 개의 레인과 병렬 게이트웨이가 있는 장애 대응 프로세스', 'An incident process with three lanes and parallel gateways'),
          caption: L('병렬 게이트웨이로 복구와 고객 공지를 동시에', 'A parallel gateway runs recovery and customer notice together'),
        },
      },
      {
        title: L('속성 패널', 'Properties panel'),
        body: L('이름, ID, 문서화, 이벤트 정의, 다중 인스턴스 같은 표준 BPMN 속성을 오른쪽 패널에서 편집합니다.', 'Edit standard BPMN properties such as name, ID, documentation, event definitions and multi-instance in the right panel.'),
        shot: {
          img: gyeolProps,
          alt: L('병렬 게이트웨이를 선택해 오른쪽 속성 패널에 이름과 ID가 보이는 화면', 'A parallel gateway selected, with name and ID in the properties panel'),
          caption: L('요소를 고르면 속성과 컨텍스트 패드가 열립니다.', 'Selecting an element opens its properties and context pad.'),
        },
      },
      {
        title: L('규칙 검증', 'Rule validation'),
        body: L('검증 버튼을 누르면 bpmnlint 권장 규칙 26개로 다이어그램을 검사하고, 문제가 있는 요소에 오류·경고 배지를 붙입니다. 산업별 예제는 모두 오류·경고 없이 통과합니다.', 'Press Validate to check the diagram against 26 recommended bpmnlint rules; problem elements get error and warning badges. Every bundled example passes with no errors or warnings.'),
        shot: {
          img: gyeolLint,
          alt: L('시작 이벤트만 있는 새 다이어그램에 오류 배지가 붙고 검증 버튼에 오류 수가 표시된 화면', 'A new diagram with only a start event shows error badges, and the Validate button shows the count'),
          caption: L('미완성 다이어그램에 붙은 오류 배지', 'Error badges on an unfinished diagram'),
        },
      },
      {
        title: L('토큰 시뮬레이션', 'Token simulation'),
        body: L('시뮬레이션 모드(T)에서 시작 이벤트의 ▶를 누르면 토큰이 흐름을 따라 움직입니다. 배타 게이트웨이에서는 어느 쪽으로 갈지 직접 고르고, 재생 속도를 바꿀 수 있습니다.', 'In simulation mode (T), press ▶ on a start event and tokens move through the flow. Choose the path at exclusive gateways and change the playback speed.'),
        shot: {
          img: gyeolSim,
          alt: L('시뮬레이션 모드에서 토큰이 병렬 게이트웨이를 지나는 모습', 'Simulation mode with tokens passing a parallel gateway'),
          caption: L('토큰이 병렬 분기를 지나는 중', 'Tokens passing a parallel split'),
        },
      },
      {
        title: L('PDF·정의서·이미지 내보내기', 'Export PDF, specs and images'),
        body: L('인쇄용 PDF(A4 가로·세로 자동, 제목·날짜 머리글), 담당별 시트가 있는 프로세스 정의서(.xlsx), SVG, 고해상도 PNG로 내보냅니다. 정의서는 엑셀, 넘버스, 구글 시트에서 열립니다.', 'Export a print-ready PDF (A4, orientation chosen automatically, with a title and date header), a process spec (.xlsx) with one sheet per owner, SVG, or high-resolution PNG. The spec opens in Excel, Numbers and Google Sheets.'),
        shot: {
          img: gyeolExport,
          alt: L('내보내기 메뉴: PDF 문서, 프로세스 정의서(엑셀), PNG 이미지, SVG 벡터', 'Export menu: PDF, process spec (Excel), PNG and SVG'),
          caption: L('내보내기 메뉴', 'The export menu'),
        },
      },
      {
        title: L('산업별 예제 10종', 'Ten industry examples'),
        body: L('주문 처리, 구매 결재, 입사자 온보딩, 품질 불량 처리, 대출 심사, 보험금 청구, 외래 진료, 민원 처리, 장애 대응, 입고 검수 예제를 바로 열어 고쳐 쓸 수 있습니다. 모두 풀·레인으로 담당을 나눴습니다.', 'Open and adapt examples for order handling, purchase approval, onboarding, quality defects, loan review, insurance claims, outpatient care, public complaints, incident response and goods receipt. All split responsibilities into pools and lanes.'),
        shot: {
          img: gyeolExamples,
          alt: L('시작 화면의 산업별 예제 목록', 'The industry example list on the start screen'),
          caption: L('예제 둘러보기', 'Browsing the examples'),
        },
      },
    ],
    flow: [
      { title: L('시작', 'Start'), body: L('새 다이어그램, 파일 열기(.bpmn), 산업별 예제 중에서 고릅니다. 파일을 끌어다 놓아도 열립니다.', 'Choose a new diagram, open a .bpmn file or pick an industry example. Dragging a file in works too.') },
      { title: L('그리기', 'Draw'), body: L('왼쪽 도구 모음과 컨텍스트 패드로 요소를 놓고 잇습니다. H·L·S·C·E 단축키로 도구를 바꿉니다.', 'Place and connect elements from the toolbox and context pad. Switch tools with H, L, S, C and E.') },
      { title: L('확인', 'Check'), body: L('검증으로 규칙 위반을 찾고, 시뮬레이션으로 흐름을 따라가 봅니다.', 'Find rule violations with Validate and follow the flow in simulation.') },
      { title: L('공유', 'Share'), body: L('.bpmn으로 저장하거나 PDF·정의서·이미지로 내보냅니다.', 'Save as .bpmn or export PDF, a spec sheet or images.') },
    ],
    platforms: [
      { label: L('웹 (Chrome·Edge)', 'Web (Chrome, Edge)'), value: L('원래 파일에 바로 덮어쓰기 저장', 'Saves back to the original file') },
      { label: L('웹 (Safari·Firefox)', 'Web (Safari, Firefox)'), value: L('열기는 파일 선택, 저장은 다운로드', 'Opens via file picker, saves as a download') },
      { label: L('데스크톱', 'Desktop'), value: L('macOS·Windows·Linux용 빌드. 최근 파일, .bpmn 더블클릭으로 열기, 닫기 전 저장 확인', 'Builds for macOS, Windows and Linux, with recent files, opening .bpmn by double-click and a save prompt on close') },
      { label: L('파일 형식', 'File format'), value: L('BPMN 2.0 XML (.bpmn)', 'BPMN 2.0 XML (.bpmn)') },
      { label: L('배포 상태', 'Availability'), value: L('공개 전 (개발 중)', 'Not released yet (in development)') },
    ],
    differences: [
      { title: L('가벼운 앱', 'Lightweight'), body: L('OS 기본 WebView를 쓰는 Tauri로 만들어 설치 파일과 메모리 사용을 작게 유지하는 것을 목표로 합니다.', 'Built on Tauri and the OS WebView, aiming to keep the installer and memory use small.') },
      { title: L('문서까지 한 번에', 'Documents included'), body: L('다이어그램에서 정의서 엑셀과 인쇄용 PDF를 바로 만들어, 보고용 문서를 따로 정리하지 않아도 됩니다.', 'Generate the spec spreadsheet and a print-ready PDF straight from the diagram instead of writing them up separately.') },
      { title: L('한국어 우선', 'Korean first'), body: L('UI와 예제, 정의서 항목이 한국어로 준비되어 있습니다.', 'The UI, examples and spec columns are prepared in Korean.') },
    ],
    faq: [
      { q: L('언제 쓸 수 있나요?', 'When can I use it?'), a: L('아직 개발 중입니다. 공개되면 GitHub에 먼저 알리겠습니다.', 'It is still in development. The release will be announced on GitHub first.') },
      { q: L('Camunda Modeler에서 만든 파일을 열 수 있나요?', 'Can it open files from Camunda Modeler?'), a: L('표준 BPMN 2.0 XML이면 열 수 있습니다. 결에서 저장한 파일도 표준 형식이라 다른 도구에서 열립니다.', 'Yes, if they are standard BPMN 2.0 XML. Files saved by Gyeol are standard too, so other tools can open them.') },
      { q: L('웹 버전은 데이터를 어디에 저장하나요?', 'Where does the web version keep data?'), a: L('서버가 없습니다. 세션 복구용 데이터는 브라우저 안에만 있고, 다이어그램은 내 파일로 저장합니다.', 'There is no server. Session recovery data stays in the browser, and diagrams are saved as your own files.') },
      { q: L('엑셀 정의서에는 무엇이 들어가나요?', 'What is in the spec spreadsheet?'), a: L('단계마다 번호, 담당(레인), 유형, 이전·다음 단계(분기 조건 포함), 설명이 들어가고 담당별 업무 시트가 따로 있습니다.', 'Each step’s number, owner (lane), type, previous and next steps with branch conditions, and description, plus a sheet per owner.') },
    ],
    gallery: [
      {
        img: gyeolHome,
        alt: L('결 시작 화면: 새 다이어그램, 파일 열기, 예제 둘러보기', 'Gyeol start screen: new diagram, open file, browse examples'),
        caption: L('시작 화면', 'Start screen'),
      },
    ],
    cta: {
      title: L('공개 소식을 받아 보세요', 'Hear about the release'),
      body: L('공개 일정은 GitHub에서 가장 먼저 알립니다.', 'The release will be announced on GitHub first.'),
    },
  },
];

export const sharedDemoNote = demoNote;

export function getProject(slug: string) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`unknown project ${slug}`);
  return p;
}

/** All screenshots of a project in page order (features, then gallery). */
export function allShots(p: Project): Shot[] {
  const seen = new Set<ImageMetadata>();
  const out: Shot[] = [];
  for (const s of [...p.features.map((f) => f.shot), ...p.gallery]) {
    if (s && !seen.has(s.img)) { seen.add(s.img); out.push(s); }
  }
  return out;
}
