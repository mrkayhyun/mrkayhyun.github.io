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
import gitoDoctor from '../assets/shots/gito/doctor.webp';
import gitoPr from '../assets/shots/gito/pr.webp';
import gitoGraph from '../assets/shots/gito/graph.webp';
import gitoLogMerge from '../assets/shots/gito/log-merge.webp';
import gitoLogLanes from '../assets/shots/gito/log-lanes.webp';
import gitoMergeParent from '../assets/shots/gito/merge-parent1.webp';

import lumenRun from '../assets/shots/lumen/run.webp';
import lumenSearch from '../assets/shots/lumen/search.webp';
import lumenHistory from '../assets/shots/lumen/history.webp';
import lumenConnect from '../assets/shots/lumen/connect-sqlserver.webp';
import lumenDuckdb from '../assets/shots/lumen/duckdb-files.webp';
import lumenSettings from '../assets/shots/lumen/settings.webp';
import lumenDark from '../assets/shots/lumen/dark-inspector.webp';
import lumenCompletion from '../assets/shots/lumen/completion.webp';
import lumenTable from '../assets/shots/lumen/table.webp';
import lumenPreflight from '../assets/shots/lumen/preflight.webp';
import lumenProdTx from '../assets/shots/lumen/prod-tx.webp';
import lumenCompare from '../assets/shots/lumen/schema-compare.webp';
import lumenSyncScript from '../assets/shots/lumen/schema-sync-script.webp';

import stratumCanvas from '../assets/shots/stratum/canvas.webp';
import stratumDdl from '../assets/shots/stratum/ddl.webp';
import stratumDict from '../assets/shots/stratum/dictionary.webp';
import stratumCompliance from '../assets/shots/stratum/compliance.webp';
import stratumImport from '../assets/shots/stratum/import.webp';
import stratumPhysical from '../assets/shots/stratum/physical.webp';
import stratumDark from '../assets/shots/stratum/dark.webp';
import stratumDbImport from '../assets/shots/stratum/db-import.webp';
import stratumDbImportNotes from '../assets/shots/stratum/db-import-notes.webp';
import stratumCloud from '../assets/shots/stratum/cloud.webp';
import stratumTabConflict from '../assets/shots/stratum/tab-conflict.webp';

import gyeolHome from '../assets/shots/gyeol/home.webp';
import gyeolExamples from '../assets/shots/gyeol/examples.webp';
import gyeolEditor from '../assets/shots/gyeol/editor.webp';
import gyeolProps from '../assets/shots/gyeol/properties.webp';
import gyeolLint from '../assets/shots/gyeol/lint.webp';
import gyeolSim from '../assets/shots/gyeol/simulation.webp';
import gyeolExport from '../assets/shots/gyeol/export.webp';
import gyeolValidation from '../assets/shots/gyeol/validation-panel.webp';
import gyeolValidationRules from '../assets/shots/gyeol/validation-rules.webp';
import gyeolImportWarning from '../assets/shots/gyeol/import-warning.webp';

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
  head: (string | Text)[];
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
/** A merged or released change, newest first. Shown on the home page and product cards. */
export interface Update {
  date: string;
  text: Text;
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
  updates: Update[];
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
    status: L('공개 · MIT · v1.8.0', 'Public · MIT · v1.8.0'),
    tagline: L('터미널에서 필요한 Git 작업만 골라 실행하세요', 'Run just the Git task you need, right in the terminal'),
    summary: L(
      '같은 파일에서 필요한 부분만 커밋하고, 변경 이력을 검색하고, 브랜치와 병합을 그래프로 보고, 충돌을 한 구간씩 해결하는 키보드 중심 Git TUI입니다. 명령마다 화면 하나가 열리고, 작업을 마치면 바로 셸로 돌아옵니다.',
      'A keyboard-driven Git TUI for staging part of a file, finding the commit that changed something, seeing branches and merges as a graph, and resolving conflicts one hunk at a time. Each command opens one screen and drops you back at the shell when you are done.',
    ),
    tech: ['Go', 'Bubble Tea', 'Lip Gloss', 'GoReleaser'],
    accent: '#c2410c',
    cover: {
      img: gitoHunk,
      alt: L('gito status의 diff 화면에서 server.toml의 두 번째 변경 구간을 선택한 모습', 'gito status diff view with the second hunk of server.toml selected'),
      caption: L('변경 구간(hunk) 단위 스테이징', 'Hunk-level staging'),
    },
    gif: {
      src: '/gito-demo.webp',
      width: 1440,
      height: 754,
      alt: L(
        'gito에서 server.toml의 두 번째 변경 구간만 스테이징하고, timeout을 검색해 커밋을 연 뒤, gito graph로 두 기능 브랜치의 병합을 보고, gito log에서 병합 커밋을 부모별 diff로 여는 데모',
        'Demo: staging the second hunk of server.toml in gito, searching the log for timeout and opening the commit, viewing two merged feature branches in gito graph, then opening a merge in gito log and stepping through the diff against each parent',
      ),
      caption: L('gito 저장소에 있는 v1.8.0 데모 영상입니다.', 'The v1.8.0 demo recording from the gito repository.'),
    },
    shotNote: L(
      '아래 화면은 예시용 저장소(가상의 작성자, example.com 메일)에서 찍었습니다. 런처, gito graph, gito log 병합 화면은 v1.8.0, gito doctor 화면은 v1.6.1, gito pr 화면은 v1.7.0 출시 전 main 빌드, 나머지는 v1.5.0입니다. gito pr 화면은 GitHub을 부르지 않는 가짜 gh로 만든 예시 데이터입니다.',
      'The screens below come from a sample repository with made-up authors and example.com addresses. The launcher, gito graph and gito log merge screens are from v1.8.0, the gito doctor screen from v1.6.1, the gito pr screen from a main build just before v1.7.0, and the others from v1.5.0. The gito pr screen shows sample data from a fake gh that never calls GitHub.',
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
        title: L('브랜치와 병합을 그래프로 (gito graph)', 'Branches and merges as a graph (gito graph)'),
        body: L(
          'v1.8.0에 들어온 gito graph는 HEAD, 모든 로컬 브랜치, 모든 태그의 이력을 브랜치와 병합이 선으로 이어진 그래프로 보여 줍니다. 커밋마다 브랜치, 태그, HEAD가 붙고, Enter로 gito log와 같은 커밋 상세를 엽니다. 선은 git log --graph 출력을 읽지 않고 각 커밋의 부모로 계산하며, 스크롤하면 500개씩 더 불러옵니다.',
          'gito graph, new in v1.8.0, shows the history of HEAD, every local branch and every tag, with branches and merges drawn as lanes. Each commit carries its branches, tags and HEAD, and Enter opens the same commit detail as gito log. The lanes are computed from each commit’s parents rather than read from git log --graph, and the next 500 commits load as you scroll.',
        ),
        points: {
          ko: ['a로 원격 브랜치도 함께 표시', '좁은 터미널에서는 선을 줄이고 …로 숨긴 선을 표시'],
          en: ['a adds remote branches', 'On a narrow terminal fewer lanes are drawn and … marks the hidden ones'],
        },
        shot: {
          img: gitoGraph,
          alt: L('gito graph: feature/cache와 feature/metrics가 main에 병합된 선, HEAD → main, feat/read-timeout 브랜치, v0.1.0·v0.2.0 태그가 표시된 12개 커밋', 'gito graph: 12 commits with lanes for feature/cache and feature/metrics merging into main, HEAD → main, the feat/read-timeout branch, and tags v0.1.0 and v0.2.0'),
          caption: L('두 기능 브랜치가 main에 병합된 예시 저장소 (v1.8.0)', 'A sample repository with two feature branches merged into main (v1.8.0)'),
        },
      },
      {
        title: L('gito log에서 병합 커밋 구분', 'Merge commits stand out in gito log'),
        body: L(
          'v1.8.0부터 gito log는 병합 커밋 앞에 부모 수와 병합한 브랜치를 담은 배지([merge ×2 ← feature/cache])를 붙이고, 줄마다 브랜치, 태그, HEAD를 표시합니다. 브랜치 이름은 git과 GitHub이 쓰는 병합 커밋 제목에서 읽습니다. m을 누르면 전체, 병합 커밋만, 병합 커밋 제외가 차례로 바뀌고, 셸에서는 --merges, --no-merges로 같은 목록을 엽니다.',
          'Since v1.8.0, gito log starts each merge commit with a badge giving its number of parents and the merged branch, such as [merge ×2 ← feature/cache], and every row shows its branches, tags and HEAD. The branch name is read from the merge subjects git and GitHub write. m cycles through all commits, merges only and no merges, and --merges or --no-merges opens the same lists from the shell.',
        ),
        points: {
          ko: ['t로 gito graph와 같은 선을 목록 왼쪽에 그림 (기본은 꺼짐)', '기존 필터, / 검색, 500개 단위 불러오기는 그대로'],
          en: ['t draws the gito graph lanes to the left of the list (off by default)', 'Filters, / search and 500-commit pages work as before'],
        },
        shot: {
          img: gitoLogMerge,
          alt: L('gito log: 6cb937f에 [merge ×2 ← feature/metrics] 배지와 HEAD → main, 8709c97에 [merge ×2 ← feature/cache] 배지와 v0.2.0 태그', 'gito log: 6cb937f with a [merge ×2 ← feature/metrics] badge and HEAD → main, 8709c97 with a [merge ×2 ← feature/cache] badge and tag v0.2.0'),
          caption: L('병합 배지와 브랜치·태그 표시 (v1.8.0)', 'Merge badges with branches and tags (v1.8.0)'),
        },
      },
      {
        title: L('병합 커밋을 부모별 diff로', 'A merge’s diff against each parent'),
        body: L(
          '병합 커밋의 상세는 git show와 같은 결합 diff로 열립니다. p를 누르면 첫 번째 부모와의 diff, 두 번째 부모와의 diff로 차례로 바뀌고 다시 결합 diff로 돌아옵니다. 제목 아래 줄에 지금 어느 diff인지 표시됩니다. gito log와 gito graph 모두에서 됩니다.',
          'The detail of a merge commit opens on git’s combined diff, as in git show. p steps to the diff against the first parent, then the second, and back to the combined diff, and the line under the subject says which one is shown. It works in both gito log and gito graph.',
        ),
        shot: {
          img: gitoMergeParent,
          alt: L('병합 커밋 6cb937f의 상세: diff against parent 1 of 2 (51ff3d4), METRICS.md에 두 줄 추가', 'Detail of merge commit 6cb937f: diff against parent 1 of 2 (51ff3d4), two lines added to METRICS.md'),
          caption: L('첫 번째 부모와 비교하면 feature/metrics가 가져온 변경만 보입니다.', 'Against the first parent, only what feature/metrics brought in is shown.'),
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
        title: L('gito doctor로 설정 점검', 'Check your setup with gito doctor'),
        body: L(
          '처음 설치했을 때나 무언가 동작하지 않을 때 gito doctor를 실행하면 Git 버전(2.23 이상), user.name·user.email, 쓰고 있는 설정 파일과 잘못된 값, 꺼졌거나 신뢰를 기다리는 훅, AI 커밋 제안 설정을 한 화면에 보여 줍니다. 줄마다 [ok]·[info]·[warn]·[fail]로 표시하고, [fail]이 있으면 종료 코드 1로 끝나서 스크립트에서도 쓸 수 있습니다.',
          'Run gito doctor after installing or when something stops working. It reports the Git version (2.23 or newer), user.name and user.email, which config file is in use and any invalid values, hooks that are disabled or waiting for trust, and the AI commit settings. Each line is marked [ok], [info], [warn] or [fail], and it exits with code 1 when anything fails, so scripts can use it too.',
        ),
        points: {
          ko: ['저장소 밖에서도 동작하고 네트워크 요청을 보내지 않습니다', 'API 키는 설정 여부(set/not set)만 표시합니다', '주소에 든 인증 정보는 지우고 보여 줍니다'],
          en: ['Works outside a repository and makes no network requests', 'API keys are shown only as set or not set', 'Credentials embedded in a URL are stripped before printing'],
        },
        shot: {
          img: gitoDoctor,
          alt: L('gito doctor 출력: Git 항목은 모두 ok, gito.json 사용 중, 저장소 훅 1개가 신뢰를 기다린다는 warn, 로컬 AI 공급자 설정 ok', 'gito doctor output: all Git checks ok, gito.json in use, a warning that one repository hook waits for trust, and a local AI provider configured'),
          caption: L('예시 저장소에서 실행한 gito doctor (v1.6.1)', 'gito doctor in the sample repository (v1.6.1)'),
        },
      },
      {
        title: L('GitHub PR 화면 (gito pr)', 'GitHub pull requests (gito pr)'),
        body: L(
          'v1.7.0에 들어온 gito pr은 설치된 GitHub CLI(gh)를 통해 지금 브랜치의 PR(상태, 리뷰 결정, 체크 결과, 브랜치, 설명), 내가 연 PR, 내 리뷰를 기다리는 PR을 한 화면에서 보여 줍니다. c로 골라 둔 PR을 gh pr checkout으로 체크아웃하고, n으로 지금 브랜치의 PR 양식을 열어 gh pr create로 만듭니다. 양식의 제목과 본문은 기준 브랜치 이후 커밋으로 채워집니다. 토큰은 gito가 읽거나 저장하지 않고 gh가 다룹니다.',
          'gito pr, new in v1.7.0, uses your installed GitHub CLI (gh) to show the current branch’s pull request (state, review decision, checks, branches, description), your open pull requests, and the ones waiting for your review. c checks the selected one out with gh pr checkout, and n opens a form for the current branch that runs gh pr create. The form fills the title and body from the commits since the base branch. gh handles the token; gito never reads or stores it.',
        ),
        points: {
          ko: ['gh가 없거나 로그인하지 않았으면 그렇다고 알려 주고 아무것도 하지 않습니다', 'PR 만들기와 체크아웃은 실행 전에 y로 한 번 더 묻습니다', 'AI 공급자를 설정했다면 양식에서 ctrl+g로 제목·본문 초안을 받습니다 (AI 커밋 메시지와 같은 비밀 값 가리기 적용)'],
          en: ['Without gh, or when gh is not logged in, the screen says so and does nothing else', 'Creating and checking out a pull request both ask for y first', 'With an AI provider configured, ctrl+g in the form drafts the title and body, with the same secret masking as AI commit messages'],
        },
        shot: {
          img: gitoPr,
          alt: L('gito pr의 현재 브랜치 화면: #42 feat(config): make read timeout configurable, 상태 OPEN, 리뷰 필요, 체크 통과 2개·진행 중 1개, feat/read-timeout → main', 'gito pr current-branch view: #42 feat(config): make read timeout configurable, state OPEN, review required, checks 2 passed and 1 pending, feat/read-timeout → main'),
          caption: L('gito pr (v1.7.0 출시 전 main 빌드, 가짜 gh가 돌려준 예시 데이터)', 'gito pr (main build just before v1.7.0, sample data from a fake gh)'),
        },
      },
      {
        title: L('내려받은 파일의 출처 확인', 'Verify where a download came from'),
        body: L(
          'v1.6.1부터 릴리스 압축 파일마다 GitHub 아티팩트 증명(빌드 출처 정보, SLSA provenance)이 붙습니다. GitHub CLI로 gh attestation verify를 실행하면 그 파일이 이 저장소의 릴리스 워크플로에서 만들어졌는지 확인할 수 있습니다. checksums.txt로 하는 체크섬 확인도 그대로 할 수 있습니다.',
          'Starting with v1.6.1, every release archive carries a GitHub artifact attestation (signed build provenance, SLSA). Run gh attestation verify with the GitHub CLI to confirm the file was built by this repository’s release workflow. Checking against checksums.txt still works as before.',
        ),
        points: {
          ko: ['예: gh attestation verify gito_1.8.0_darwin_arm64.tar.gz --repo mrkayhyun/gito'],
          en: ['Example: gh attestation verify gito_1.8.0_darwin_arm64.tar.gz --repo mrkayhyun/gito'],
        },
      },
      {
        title: L('런처 하나로 시작', 'One launcher for everything'),
        body: L(
          'gito만 실행하면 기본 명령 목록이 뜨고, 1–9·0으로 앞의 열 개를 바로 엽니다. 직접 등록한 훅은 그 아래에 붙습니다. branch, stash, tag, remote, reflog, blame, graph, sync, pr, rebase, cherry-pick, undo, worktree, config도 같은 방식으로 다룹니다. gito doctor는 메뉴 없이 셸에서 바로 실행합니다.',
          'Run gito with no arguments for the launcher and open the first ten commands with 1–9 or 0. Your own hooks are listed below them. Branch, stash, tag, remote, reflog, blame, graph, sync, pr, rebase, cherry-pick, undo, worktree and config all work the same way. gito doctor runs straight from the shell, without the launcher.',
        ),
        shot: {
          img: gitoLauncher,
          alt: L('gito 런처: status부터 config까지 번호가 붙은 19개 명령 목록, graph·sync·pr 포함', 'gito launcher: 19 numbered commands from status to config, including graph, sync and pr'),
          caption: L('번호나 방향키로 명령을 고릅니다 (v1.8.0).', 'Pick a command by number or with the arrow keys (v1.8.0).'),
        },
      },
    ],
    flow: [
      { title: L('설치', 'Install'), body: L('Homebrew, go install, 또는 릴리스 파일로 설치하고 gito version과 gito doctor로 확인합니다.', 'Install with Homebrew, go install or a release archive, then run gito version and gito doctor.') },
      { title: L('저장소에서 실행', 'Run it in a repository'), body: L('gito로 메뉴를 열거나 gito status, gito log src/처럼 바로 원하는 작업으로 들어갑니다.', 'Open the launcher with gito, or go straight to a task with gito status or gito log src/.') },
      { title: L('키보드로 작업', 'Work from the keyboard'), body: L('화면 위쪽에 그 화면에서 쓸 수 있는 키가 늘 표시됩니다.', 'The keys that work on each screen are always listed at the top.') },
      { title: L('셸로 복귀', 'Back to the shell'), body: L('q를 누르면 셸로 돌아옵니다. 다음 명령은 평소처럼 이어서 입력하면 됩니다.', 'Press q to return to the shell and carry on as usual.') },
    ],
    platforms: [
      { label: L('운영체제', 'Operating systems'), value: L('macOS, Linux, Windows (릴리스 바이너리)', 'macOS, Linux and Windows (release binaries)') },
      { label: L('설치', 'Install'), value: L('Homebrew(macOS·Linux), go install(Go 1.25 이상), 릴리스 압축 파일', 'Homebrew (macOS, Linux), go install (Go 1.25+), release archives') },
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
      { q: L('내려받은 파일이 정상인지 어떻게 확인하나요?', 'How do I check a downloaded archive?'), a: L('checksums.txt의 SHA-256 값과 비교하거나, GitHub CLI로 gh attestation verify <파일> --repo mrkayhyun/gito를 실행해 이 저장소의 릴리스 워크플로가 만든 파일인지 확인합니다. 출처 증명은 v1.6.1부터 붙습니다.', 'Compare it with the SHA-256 in checksums.txt, or run gh attestation verify <file> --repo mrkayhyun/gito with the GitHub CLI to confirm this repository’s release workflow built it. Attestations start with v1.6.1.') },
      { q: L('모든 파일에서 구간 스테이징이 되나요?', 'Can I stage hunks in any file?'), a: L('수정된 텍스트 파일에서 됩니다. 새 파일·삭제·이름 변경·바이너리·모드 변경·심볼릭 링크·서브모듈·충돌 파일은 파일 단위 작업이나 Git을 쓰세요.', 'It works on modified text files. For new, deleted or renamed files, binaries, mode changes, symlinks, submodules and conflicts, use file-level actions or Git.') },
      { q: L('커밋 메시지 제안을 쓰면 코드가 외부로 나가나요?', 'Does the commit suggestion send my code anywhere?'), a: L('공급자를 직접 설정하고 커밋 유형 화면에서 a를 눌렀을 때만 staged diff를 그 모델로 보냅니다. 설정하지 않으면 아무것도 보내지 않습니다. 보내기 전에 git diff --cached로 민감한 내용이 없는지 확인하세요.', 'Only if you configure a provider and press a on the type screen; then the staged diff goes to that model. Without a provider nothing is sent. Check git diff --cached for sensitive content first.') },
      { q: L('언어와 테마는 어떻게 바꾸나요?', 'How do I change the language or theme?'), a: L('gito config에서 바꾸거나 설정 파일의 lang(en/ko/ja/zh)과 theme(auto/light/dark)을 고칩니다. GITO_LANG, GITO_THEME 환경 변수도 됩니다.', 'Use gito config, or set lang (en/ko/ja/zh) and theme (auto/light/dark) in the config file. The GITO_LANG and GITO_THEME environment variables work too.') },
      { q: L('라이선스는요?', 'What is the license?'), a: L('MIT입니다. 이슈와 풀 리퀘스트를 환영합니다.', 'MIT. Issues and pull requests are welcome.') },
    ],
    gallery: [
      {
        img: gitoLogLanes,
        alt: L('gito log에서 t로 그래프 선을 켠 화면: 해시 왼쪽에 두 기능 브랜치의 병합 선', 'gito log with lanes turned on by t: merge lanes for two feature branches left of the hashes'),
        caption: L('log: t로 gito graph와 같은 선 표시 (v1.8.0)', 'log: t draws the same lanes as gito graph (v1.8.0)'),
      },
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
      { label: L('Go 1.25 이상', 'Go 1.25 or newer'), code: 'go install github.com/mrkayhyun/gito@latest' },
      { label: L('설치 확인', 'Check the install'), code: 'gito version' },
      { label: L('설정 점검', 'Check your setup'), code: 'gito doctor' },
      { label: L('릴리스 파일 출처 확인 (GitHub CLI)', 'Verify a release archive (GitHub CLI)'), code: 'gh attestation verify gito_1.8.0_darwin_arm64.tar.gz --repo mrkayhyun/gito' },
    ],
    links: [
      { label: L('GitHub 저장소', 'GitHub repository'), href: 'https://github.com/mrkayhyun/gito' },
      { label: L('최신 릴리스 (macOS·Linux·Windows 바이너리)', 'Latest release (macOS, Linux and Windows binaries)'), href: 'https://github.com/mrkayhyun/gito/releases/latest' },
      { label: L('v1.8.0 릴리스 노트', 'v1.8.0 release notes'), href: 'https://github.com/mrkayhyun/gito/releases/tag/v1.8.0' },
      { label: L('명령어와 단축키 문서', 'Commands and key bindings'), href: 'https://github.com/mrkayhyun/gito/blob/main/docs/commands.md' },
    ],
    cta: {
      title: L('지금 바로 설치해 보세요', 'Try it now'),
      body: L('한 줄이면 설치됩니다. 써 보고 불편한 점은 GitHub 이슈로 알려 주세요.', 'It installs with one command. Tell me what gets in your way through GitHub issues.'),
    },
    updates: [
      { date: '2027-01-02', text: L('v1.8.0 릴리스: 브랜치·병합을 선으로 그린 gito graph, gito log의 병합 배지·병합 필터(m)·그래프 선(t)·부모별 diff(p)', 'v1.8.0 released: gito graph draws branches and merges as lanes; gito log adds merge badges, a merge filter (m), graph lanes (t) and per-parent diffs (p)') },
      { date: '2027-01-01', text: L('v1.7.0 릴리스: gh로 GitHub PR을 보고 체크아웃·생성하는 gito pr, 의존성 보안 업데이트, 소스 빌드에 Go 1.25 이상 필요', 'v1.7.0 released: gito pr views, checks out and creates GitHub pull requests through gh; dependency security updates; source builds need Go 1.25+') },
      { date: '2026-12-31', text: L('v1.6.1 릴리스: gito doctor로 설정 점검, 릴리스 파일 출처 증명(gh attestation verify)', 'v1.6.1 released: gito doctor checks your setup, and release archives carry verifiable build provenance (gh attestation verify)') },
    ],
  },

  // ------------------------------------------------------------------ Lumen
  {
    slug: 'lumen',
    name: L('Lumen', 'Lumen'),
    public: false,
    status: L('개발 중 · 베타 준비', 'In development · beta prep'),
    tagline: L('큰 결과도 가볍게 다루는 데스크톱 DB 클라이언트', 'A desktop database client that stays light with large results'),
    summary: L(
      'PostgreSQL, MySQL/MariaDB, SQLite, SQL Server에 연결해 SQL을 쓰고 실행하고, 스키마를 둘러보고 비교하고, 결과를 편집합니다. DuckDB는 선택 기능이라 별도 빌드에서만 쓸 수 있습니다. Rust 코어가 결과를 나눠 받아 화면에 보이는 행만 그리기 때문에 100만 행 결과도 부드럽게 스크롤하는 것을 목표로 합니다.',
      'Connect to PostgreSQL, MySQL/MariaDB, SQLite or SQL Server to write and run SQL, browse and compare schemas, and edit results. DuckDB is an optional feature, available only in a separate build. A Rust core fetches results in batches and only draws the visible rows, aiming to keep even a million-row result smooth to scroll.',
    ),
    tech: ['Rust', 'Tauri 2', 'React', 'TypeScript', 'CodeMirror 6'],
    accent: '#1d4ed8',
    cover: {
      img: lumenRun,
      alt: L('Lumen 메인 화면: 왼쪽 스키마 탐색기, 가운데 SQL 편집기와 100만 행 결과 그리드, 오른쪽 쿼리 통계', 'Lumen main window: schema explorer, SQL editor with a one-million-row result grid, and query statistics'),
      caption: L('100만 행 결과와 실행 통계(첫 배치 시간, 메모리, 디스크로 내린 양)', 'A one-million-row result with run statistics (first batch, memory, data spilled to disk)'),
    },
    shotNote: L(
      '화면은 개발 중인 빌드를 DB 없이 도는 브라우저 데모 모드로 띄워 찍었습니다. 스키마와 행은 데모용으로 만든 가짜 데이터이고, 연결 이름(demo-analytics, demo-prod, demo-mssql, demo-files)과 연결 대화상자에 넣은 호스트·파일 경로도 예시입니다. 실제 DB에 연결한 화면이 아닙니다.',
      'Screens come from an in-development build running in its browser demo mode, which needs no database. The schema and rows are fake demo data, and the connection names (demo-analytics, demo-prod, demo-mssql, demo-files) and the host and file paths typed into the connection dialog are examples. None of it is a real database connection.',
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
        body: L('결과는 배치 단위로 스트리밍되고, 그리드는 지금 보이는 행만 바이너리로 받아 그립니다. 오른쪽 패널에서 첫 배치 시간, 전체 시간, 메모리 사용량, 디스크로 내린 양, 스크롤 fps를 바로 확인합니다. 실행 중인 쿼리는 취소할 수 있습니다. 휠을 굴린 뒤 그리드가 처음 바뀌기까지의 시간도 줄였습니다(아래 성능 측정).', 'Results stream in batches and the grid fetches only the rows on screen in a binary format. The side panel shows time to first batch, total time, memory, data spilled to disk and scroll fps. Running queries can be cancelled. The time from a wheel turn to the grid’s first change has also come down (see Performance below).'),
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
          ko: ['PostgreSQL, MySQL·MariaDB, SQLite, SQL Server(SHOWPLAN_XML), DuckDB의 실행 계획을 읽습니다', '경고 기준(예상 행 수, 비용)과 LIMIT 크기는 설정에서 바꿉니다', '계획을 읽지 못하거나 1.5초를 넘기면 계획 경고 없이 실행합니다(되돌릴 수 없는 문장 확인은 그대로 합니다)'],
          en: ['Reads plans on PostgreSQL, MySQL/MariaDB, SQLite, SQL Server (SHOWPLAN_XML) and DuckDB', 'Set the warning thresholds (estimated rows, cost) and the LIMIT size in Settings', 'If the plan cannot be read or takes over 1.5 s, the query runs without plan warnings (the check for statements that cannot be undone still applies)'],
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
        title: L('스키마 비교와 동기화 스크립트', 'Compare schemas and build a sync script'),
        body: L('왼쪽 레일의 Compare schemas에서 원본과 대상(두 연결, 또는 한 연결의 두 스키마)을 고르면 테이블과 뷰의 추가·삭제·변경이 트리로 나오고, 변경된 테이블은 컬럼·기본 키·FK·인덱스 단위로 펼쳐집니다. 고른 항목은 변경 표와 양쪽 DDL을 나란히 보여 줍니다. 체크한 항목만으로 동기화 스크립트를 만들어 대상 연결의 새 편집기 탭으로 엽니다. 스크립트는 그 자리에서 실행되지 않고, 탭에서 Run을 누르면 기존 실행 전 위험 점검을 그대로 거칩니다.', 'Open Compare schemas from the left rail and pick a source and a target (two connections, or two schemas on one). Added, removed and changed tables and views appear in a tree, and a changed table expands into columns, primary key, foreign keys and indexes. The selected item shows a change table and both DDLs side by side. A sync script built from only the checked items opens in a new editor tab on the target connection. Nothing runs there; pressing Run in that tab goes through the usual pre-run risk check.'),
        points: {
          ko: ['PostgreSQL, MySQL·MariaDB, SQLite, SQL Server, DuckDB (같은 엔진끼리 비교)', 'DROP(테이블·뷰·컬럼)은 처음 선택에서 빠져 있습니다', '데이터가 줄거나 실패할 수 있는 변경(타입 축소, NOT NULL 추가 등)은 화면과 스크립트에 WARNING으로 표시합니다'],
          en: ['PostgreSQL, MySQL/MariaDB, SQLite, SQL Server and DuckDB (same engine on both sides)', 'DROP of tables, views and columns is left out of the initial selection', 'Changes that can lose data or fail, such as narrowing a type or adding NOT NULL, are marked WARNING on screen and in the script'],
        },
        shot: {
          img: lumenCompare,
          alt: L('Compare schemas 창: 원본 demo-analytics의 public, 대상 billing. 트리에 customers(변경), refunds(추가), tmp_import(삭제, 선택 안 됨), v_revenue_by_segment(변경). 오른쪽에 customers의 컬럼 변경 표와 양쪽 CREATE TABLE', 'Compare schemas: source public and target billing on demo-analytics. The tree lists customers (changed), refunds (added), tmp_import (removed, unchecked) and v_revenue_by_segment (changed); on the right, the column changes of customers and both CREATE TABLE statements'),
          caption: L('스키마 비교 화면 (브라우저 데모 모드의 합성 비교 결과)', 'Schema comparison (a synthetic result from the browser demo mode)'),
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
        body: L('PostgreSQL·MySQL·MariaDB·SQL Server 연결에서 TLS는 disable부터 verify-full까지 다섯 단계 SSL 모드를 고릅니다. 베스천을 거쳐야 하면 SSH 터널(비밀번호 또는 개인 키)을 켭니다. 비밀번호를 기억하게 하면 OS 키체인에 저장합니다.', 'For PostgreSQL, MySQL, MariaDB and SQL Server connections, choose one of five SSL modes, from disable to verify-full. Turn on an SSH tunnel (password or private key) when you go through a bastion. Remembered passwords are kept in the OS keychain.'),
        shot: {
          img: lumenConnect,
          alt: L('새 연결 대화상자에서 SQL Server를 고른 화면: 호스트 localhost, 포트 1433, 사용자 sa, SSL mode는 Require, SSH tunnel을 켜서 SSH 호스트·사용자·개인 키 입력란이 보임', 'New connection dialog with SQL Server selected: host localhost, port 1433, user sa, SSL mode Require, and SSH tunnel turned on with fields for the SSH host, user and private key'),
          caption: L('연결 대화상자 (SQL Server, TLS와 SSH 터널)', 'The connection dialog (SQL Server with TLS and an SSH tunnel)'),
        },
      },
      {
        title: L('SQL Server 지원', 'SQL Server support'),
        body: L('SQL Server 2022에서 테스트했습니다. 다른 엔진과 같이 결과 스트리밍, 실행 취소, 스키마 탐색, 그리드 편집, 실행 전 위험 점검, 스키마 비교가 됩니다. GO로 나눈 배치는 SSMS·sqlcmd처럼 배치 단위로 보냅니다.', 'Tested on SQL Server 2022. As with the other engines, it streams results, cancels running queries, browses the schema, edits the grid, checks risk before a run and compares schemas. Scripts split with GO are sent batch by batch, as SSMS and sqlcmd do.'),
        points: {
          ko: ['로그인은 SQL 인증만 됩니다. Windows 인증과 Entra ID(Azure AD) 인증은 아직 지원하지 않습니다', '툴바에서 기본 스키마를 바꿀 수 없습니다(dbo가 있으면 dbo)', 'TDS 8.0 strict 암호화 모드는 지원하지 않습니다'],
          en: ['Sign-in is SQL authentication only. Windows authentication and Entra ID (Azure AD) are not supported yet', 'The default schema cannot be switched from the toolbar (it is dbo when dbo exists)', 'TDS 8.0 strict encryption is not supported'],
        },
      },
      {
        title: L('DuckDB로 Parquet·CSV 파일 바로 조회 · 선택 기능(별도 빌드)', 'Query Parquet and CSV files with DuckDB · optional (separate build)'),
        body: L('DuckDB 파일이나 메모리 DB를 열 수 있고, Parquet·CSV 파일 경로(또는 *.csv 같은 glob)를 주면 파일마다 같은 이름의 뷰가 생겨 SELECT * FROM sales처럼 바로 조회합니다. 파일은 그 자리에서 읽고 복사하지 않습니다. 그리드 편집, 실행 전 점검, 스키마 비교도 됩니다. DuckDB는 빌드가 무거워 기본 빌드에서 빠져 있고, 따로 만든 빌드에만 들어갑니다.', 'Open a DuckDB file or an in-memory database, or give paths to Parquet and CSV files (or a glob such as *.csv): each file becomes a view with its name, so you can run SELECT * FROM sales straight away. Files are read in place, never copied. Grid editing, the pre-run check and schema comparison work too. DuckDB is heavy to build, so it is left out of the default build and only ships in a separate one.'),
        points: {
          ko: ['기본 빌드에서는 목록에 보이지만 연결하면 포함되지 않았다는 오류가 납니다', 'JSON 파일은 읽지 못합니다', 'TIMESTAMPTZ 값은 UTC로 보입니다'],
          en: ['In the default build it appears in the list, but connecting reports that it was not compiled in', 'JSON files cannot be read', 'TIMESTAMPTZ values are shown in UTC'],
        },
        shot: {
          img: lumenDuckdb,
          alt: L('새 연결 대화상자에서 DuckDB를 고르고 Data files(Parquet, CSV)를 선택해 sales.parquet와 events/*.csv 두 경로를 넣은 화면', 'New connection dialog with DuckDB and Data files (Parquet, CSV) selected, listing sales.parquet and events/*.csv'),
          caption: L('DuckDB 연결에서 데이터 파일 열기 (예시 경로)', 'Opening data files in a DuckDB connection (example paths)'),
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
      { label: L('데이터베이스', 'Databases'), value: L('PostgreSQL(Redshift·CockroachDB 방언 포함), MySQL, MariaDB, SQLite, SQL Server(2022에서 테스트, SQL 인증만)', 'PostgreSQL (with Redshift and CockroachDB dialects), MySQL, MariaDB, SQLite, SQL Server (tested on 2022, SQL authentication only)') },
      { label: L('선택 기능(별도 빌드)', 'Optional (separate build)'), value: L('DuckDB: 파일·메모리 DB, Parquet·CSV 파일 바로 조회', 'DuckDB: file and in-memory databases, querying Parquet and CSV files directly') },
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
      { q: L('어떤 DB를 지원하나요?', 'Which databases are supported?'), a: L('PostgreSQL(Redshift·CockroachDB 방언 포함), MySQL, MariaDB, SQLite, SQL Server입니다. SQL Server는 2022에서 테스트했고 SQL 인증만 됩니다. DuckDB는 선택 기능이라 별도 빌드에만 들어갑니다.', 'PostgreSQL (including Redshift and CockroachDB dialects), MySQL, MariaDB, SQLite and SQL Server. SQL Server was tested on 2022 and supports SQL authentication only. DuckDB is optional and only ships in a separate build.') },
      { q: L('SQL Server에서 아직 안 되는 것은 무엇인가요?', 'What does not work on SQL Server yet?'), a: L('Windows 인증과 Entra ID(Azure AD) 로그인, 툴바의 기본 스키마 전환, TDS 8.0 strict 암호화 모드입니다. SQL 인증, TLS(SSL 모드 다섯 단계), SSH 터널은 됩니다.', 'Windows authentication and Entra ID (Azure AD) sign-in, switching the default schema from the toolbar, and TDS 8.0 strict encryption. SQL authentication, TLS (all five SSL modes) and SSH tunnels work.') },
      { q: L('DuckDB는 왜 별도 빌드인가요?', 'Why is DuckDB a separate build?'), a: L('DuckDB는 C++ 소스 전체를 함께 컴파일해야 해서 빌드 시간이 길어지고 앱 실행 파일도 약 35 MB 커집니다. 그래서 기본 빌드에서는 빼 두었고, 기본 빌드에 넣을지는 아직 정하지 않았습니다.', 'DuckDB compiles its whole C++ source with the app, which lengthens the build and adds about 35 MB to the app binary. It is left out of the default build for now, and whether to include it by default is not decided yet.') },
      { q: L('비밀번호는 어디에 저장되나요?', 'Where are passwords stored?'), a: L('“Remember password”를 켰을 때만 OS 키체인에 저장합니다. 연결 정보 파일에는 비밀번호를 넣지 않습니다.', 'Only in the OS keychain, and only if you turn on “Remember password”. The connection file never contains passwords.') },
      { q: L('Windows나 Linux 버전도 나오나요?', 'Will there be Windows or Linux builds?'), a: L('지금은 macOS를 먼저 준비하고 있고, 다른 OS는 아직 정하지 않았습니다.', 'macOS comes first. Other platforms are not decided yet.') },
      { q: L('화면의 데이터는 실제 데이터인가요?', 'Is the data in the screenshots real?'), a: L('아닙니다. 브라우저 데모 모드가 만든 가짜 스키마와 합성 행입니다. 스키마 비교 화면도 데모 모드에 들어 있는 합성 비교 결과입니다.', 'No. It is a fake schema with synthetic rows from the browser demo mode. The schema comparison screens also show the demo mode’s synthetic comparison.') },
      { q: L('동기화 스크립트를 만들면 바로 DB가 바뀌나요?', 'Does building a sync script change the database?'), a: L('아니요. 스크립트는 편집기 탭으로만 열리고, 직접 검토한 뒤 Run을 눌러야 실행됩니다. 그때 되돌릴 수 없는 문장 확인과 운영 연결 확인, 실행 계획 점검을 거칩니다. PostgreSQL은 한 트랜잭션으로 실행할 수 있지만 MySQL·MariaDB는 DDL마다 자동 커밋된다는 점도 스크립트 머리말에 적어 줍니다.', 'No. It only opens in an editor tab; it runs when you review it and press Run, which goes through the checks for statements that cannot be undone, production connections and the plan. The script header also notes that PostgreSQL can run it in one transaction while MySQL and MariaDB commit each DDL statement.') },
    ],
    gallery: [
      {
        img: lumenSyncScript,
        alt: L('대상 연결에 열린 sync_billing.sql 탭: WARNING 주석과 ALTER TABLE billing.customers, CREATE TABLE billing.refunds 문장', 'The sync_billing.sql tab on the target connection: a WARNING comment, ALTER TABLE billing.customers and CREATE TABLE billing.refunds statements'),
        caption: L('편집기 탭으로 열린 동기화 스크립트 (아직 실행 전)', 'The sync script opened in an editor tab (not run yet)'),
      },
      {
        img: lumenTable,
        alt: L('탐색기에서 orders 테이블을 더블클릭해 새 탭에서 연 화면', 'The orders table opened in a new tab from the explorer'),
        caption: L('탐색기에서 테이블 열기', 'Opening a table from the explorer'),
      },
    ],
    benchmark: {
      lead: L(
        '2026년 12월 30일에 Lumen과 DBeaver, DataGrip, Beekeeper Studio를 같은 조건에서 잰 결과입니다. 스크롤 반응의 Lumen 값만 12월 31일 개선 뒤 같은 방법으로 다시 쟀습니다. 기기 한 대에서 잰 값이라 다른 기기나 원격 DB에서는 달라질 수 있습니다.',
        'Lumen, DBeaver, DataGrip and Beekeeper Studio, measured under the same conditions on December 30, 2026. Only the Lumen scroll-response numbers were taken again with the same method after the December 31 improvement. These numbers come from one machine and may differ on other hardware or with a remote database.',
      ),
      method: {
        ko: [
          '기기: Apple M4 Pro(메모리 24 GB) 한 대, macOS',
          'DB: 같은 기기의 Docker에서 돌린 PostgreSQL 17(설정 기본값). 합성 데이터만 썼고, 쿼리는 10만 행 × 7열, 100만 행 × 7열, 10만 행 × 60열 테이블에 대한 SELECT * 세 가지입니다.',
          '도구: 개발 중인 Lumen 릴리스 빌드, DBeaver Community 26.3.1, DataGrip 2026.3, Beekeeper Studio Community 6.3.7. 연결만 추가하고 설정은 기본값 그대로 두었습니다.',
          '기본 행 제한이 도구마다 다릅니다. Lumen은 결과 전체를 받으면서 첫 배치부터 그리고, DBeaver는 200행, DataGrip은 500행, Beekeeper Studio는 50,000행까지 화면에 올립니다. 그래서 첫 화면 시간은 쿼리 전체를 끝내는 시간이 아닙니다.',
          '모든 도구를 같은 외부 계측기로 쟀습니다. 창을 60 fps로 캡처해 실행 키 입력부터 결과 그리드가 그려질 때까지를 재므로 오차는 한 프레임(약 17 ms)입니다. 쿼리 측정은 워밍업 1회를 뺀 3회의 중앙값입니다.',
          '메모리는 앱과 보조 프로세스를 합친 물리 메모리 사용량(활동 모니터의 “메모리” 값)이고, 결과가 화면에 뜨고 1초 뒤에 쟀습니다.',
          '스크롤 반응은 결과 그리드에 휠 이벤트(5줄)를 250 ms 간격으로 30번 보내고, 이벤트부터 그리드 영역이 처음 바뀐 프레임까지를 같은 60 fps 계측기로 쟀습니다. 한 회차의 중앙값(p50)을 구하고, 여러 회차의 중앙값을 적었습니다. Lumen은 릴리스 빌드를 두 번 띄워 3회씩, 모두 6회를 쟀고, 다른 도구는 3회입니다. 한 프레임 해상도라 ±17 ms 정도의 오차가 있습니다.',
        ],
        en: [
          'Machine: one Apple M4 Pro (24 GB memory) running macOS.',
          'Database: PostgreSQL 17 with default settings, in Docker on the same machine. Synthetic data only; the queries are SELECT * on tables of 100,000 rows × 7 columns, 1,000,000 rows × 7 columns and 100,000 rows × 60 columns.',
          'Tools: an in-development Lumen release build, DBeaver Community 26.3.1, DataGrip 2026.3 and Beekeeper Studio Community 6.3.7. Only a connection was added; every setting was left at its default.',
          'Default row limits differ. Lumen fetches the whole result and draws from the first batch, DBeaver shows 200 rows, DataGrip 500 rows and Beekeeper Studio up to 50,000 rows. Time to first screen is therefore not the time to finish the query.',
          'Every tool was measured with the same external probe. It captures the window at 60 fps and times from the run keystroke to the result grid being drawn, so the resolution is one frame (about 17 ms). Query numbers are the median of 3 runs after one warm-up run.',
          'Memory is the physical footprint of the app and its helper processes (the “Memory” value in Activity Monitor), read one second after the result appeared.',
          'Scroll response: 30 wheel events (5 lines each) were sent to the result grid 250 ms apart, and the same 60 fps probe timed each event to the first frame in which the grid area changed. Each round gives a median (p50); the table shows the median across rounds. Lumen was measured in 6 rounds (a release build launched twice, 3 rounds each); the other tools in 3. With one-frame resolution the error is about ±17 ms.',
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
        {
          title: L('스크롤 반응: 휠 이벤트부터 그리드 첫 변화까지 (ms, p50 중앙값)', 'Scroll response: wheel event to first grid change (ms, median p50)'),
          head: [L('Lumen (개선 전)', 'Lumen (before)'), L('Lumen (현재)', 'Lumen (now)'), 'DBeaver', 'Beekeeper Studio'],
          rows: [
            { label: L('100만 행 × 7열', '1M rows × 7 columns'), values: [L('40.6', '40.6'), L('19.9', '19.9'), L('18.8', '18.8'), L('30.3', '30.3')] },
            { label: L('10만 행 × 60열', '100k rows × 60 columns'), values: [L('39.1', '39.1'), L('25.4', '25.4'), L('미측정', 'not measured'), L('미측정', 'not measured')] },
          ],
          note: L(
            '개선 내용: 그리드가 스크롤 이벤트와 같은 프레임에 다시 그리도록 바꿨습니다(이전에는 거의 매번 한 프레임 늦게 그렸습니다). DBeaver와 Beekeeper Studio 값은 12월 30일 측정값이고 다시 재지 않았습니다. DBeaver는 화면에 올린 200행 안에서, Beekeeper Studio는 메모리에 올린 50,000행 안에서 스크롤한 값이고, Lumen은 100만 행 전체 범위에서 화면에 필요한 행을 받아 오며 스크롤한 값입니다. DataGrip은 측정하지 못했습니다.',
            'What changed: the grid now redraws in the same frame as the scroll event (before, it was almost always one frame late). The DBeaver and Beekeeper Studio numbers are from December 30 and were not measured again. DBeaver scrolls within the 200 rows it loaded and Beekeeper Studio within the 50,000 rows it keeps in memory, while Lumen scrolls over the full million rows, fetching the rows it needs. DataGrip could not be measured.',
          ),
        },
      ],
      footnote: L('아직 비교 값이 확정되지 않은 항목은 싣지 않았습니다.', 'Items whose comparison is not final yet are left out.'),
    },
    cta: {
      title: L('베타 소식을 받아 보세요', 'Hear about the beta'),
      body: L('공개 일정과 베타 소식은 GitHub에서 가장 먼저 알립니다.', 'Release dates and beta news go out on GitHub first.'),
    },
    updates: [
      { date: '2027-01-01', text: L('SQL Server 지원 (2022에서 테스트, SQL 인증·TLS·SSH. Windows·Entra 인증은 미지원)', 'SQL Server support (tested on 2022; SQL authentication, TLS and SSH. Windows and Entra authentication not supported)') },
      { date: '2027-01-01', text: L('DuckDB 지원, 선택 기능(별도 빌드): Parquet·CSV 파일 바로 조회', 'DuckDB support as an optional feature (separate build): query Parquet and CSV files directly') },
      { date: '2026-12-31', text: L('스키마 비교와 선택 항목만 담은 동기화 스크립트 (PostgreSQL·MySQL/MariaDB·SQLite)', 'Schema comparison and a sync script for just the items you pick (PostgreSQL, MySQL/MariaDB, SQLite)') },
      { date: '2026-12-31', text: L('휠 스크롤 첫 반응 개선: 100만 행에서 40.6 ms → 19.9 ms (p50)', 'Faster wheel-scroll response: 40.6 ms → 19.9 ms (p50) on a million rows') },
      { date: '2026-12-30', text: L('실행 전 쿼리 위험 점검: 실행 계획을 먼저 읽어 무거운 쿼리를 확인 창으로 알림', 'Pre-run risk check: reads the plan first and flags heavy queries in one dialog') },
    ],
  },

  // ------------------------------------------------------------------ Stratum
  {
    slug: 'stratum',
    name: L('Stratum', 'Stratum'),
    public: false,
    status: L('개발 중', 'In development'),
    tagline: L('표준 사전에 맞춰 설계하는 웹 ERD 모델러', 'A web ERD modeler that designs to your data standards'),
    summary: L(
      '논리명을 입력하면 데이터 표준 사전에 따라 물리명과 도메인이 붙고, 관계를 그으면 FK가 자동으로 전파됩니다. 6개 DBMS의 DDL을 만들고, 기존 DDL·다른 모델러 파일·실제 DB의 스키마를 가져올 수 있습니다. 작업은 브라우저에 자동 저장되고, 로그인하면 클라우드에도 저장할 수 있습니다.',
      'Type a logical name and the data standards dictionary fills in the physical name and domain; draw a relationship and the foreign key propagates. Generate DDL for six DBMSs, and import existing DDL, files from other modelers or the schema of a live database. Work is saved in the browser automatically, and you can sign in to save it to the cloud as well.',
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
        body: L('운영 중인 DB의 스키마를 읽기 전용으로 읽어 ERD로 가져오고, 두 모델(스냅샷 포함)을 비교해 DBMS별 ALTER 스크립트를 규칙으로 만들어 바뀐 부분만 반영할 수 있습니다.', 'Read the schema of a running database (read-only) into an ERD, and compare two models, including snapshots, to generate rule-based ALTER scripts for each DBMS and apply only what changed.'),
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
        title: L('실제 DB에서 ERD 가져오기', 'Import an ERD from a live database'),
        body: L(
          'PostgreSQL, MySQL, MariaDB의 테이블·컬럼·키·인덱스·주석을 ERD로 가져옵니다. 내 PC에서 도는 가져오기 명령이 읽기 전용 트랜잭션으로 카탈로그만 조회해 스키마 파일(JSON)을 만들고, 그 파일을 파일 ▸ 실제 DB에서 가져오기 창에 놓으면 자동 배치된 ERD가 됩니다. Stratum 웹 앱과 서버는 DB에 접속하지 않습니다.',
          'Bring the tables, columns, keys, indexes and comments of PostgreSQL, MySQL or MariaDB into an ERD. An import command on your own computer queries only the catalog, inside a read-only transaction, and writes a schema file (JSON). Drop that file into File ▸ Import from a live database and it becomes an auto-arranged ERD. The Stratum web app and server never connect to your database.',
        ),
        points: {
          ko: ['비밀번호는 터미널에서 묻고, 만든 파일에는 호스트·사용자·비밀번호가 들어가지 않습니다', '“고객번호 - 설명” 모양의 컬럼 주석은 논리명과 설명으로 나눠 넣고, 식별·비식별·1:1 관계를 FK와 키로 판단합니다', '식 인덱스처럼 옮기지 못한 항목은 가져오기 확인 사항 창에 목록으로 보여 줍니다'],
          en: ['The password is asked for in the terminal, and the file contains no host, user or password', 'Column comments shaped like “name - description” become a logical name and a description; identifying, non-identifying and 1:1 relationships are inferred from the foreign keys and keys', 'Anything that could not be carried over, such as an expression index, is listed in an import notes window'],
        },
        shot: {
          img: stratumDbImport,
          alt: L('로컬 Docker의 합성 PostgreSQL 스키마에서 가져온 ERD: 고객, 상품, 주문, 주문상품, 결제 테이블과 FK 관계', 'An ERD imported from a synthetic PostgreSQL schema in local Docker: customer, product, orders, order_item and payment tables with their foreign keys'),
          caption: L('합성 데모 스키마(demo_shop)를 가져온 결과. 사전에 등록하지 않은 이름이라 준수율은 0%입니다.', 'The synthetic demo_shop schema after import. Its names are not in the dictionary yet, so compliance shows 0%.'),
        },
      },
      {
        title: L('로그인과 클라우드 저장', 'Sign in and save to the cloud'),
        body: L(
          '이메일과 비밀번호로 가입하고 로그인하면 모델을 클라우드 프로젝트로 저장하고 다른 기기에서 이어서 열 수 있습니다. 저장할 때마다 리비전이 쌓여 이전 버전을 불러올 수 있고, 다른 곳에서 먼저 저장했으면 덮어쓰지 않고 새 프로젝트로 저장할지 최신본을 열지 묻습니다. 로그인하지 않아도 모든 편집 기능은 그대로 쓸 수 있습니다.',
          'Sign up and sign in with an email and password to save a model as a cloud project and open it again on another device. Each save adds a revision you can load later, and if someone saved first elsewhere, Stratum asks whether to save yours as a new project or open the latest one instead of overwriting. Every editing feature works without signing in.',
        ),
        shot: {
          img: stratumCloud,
          alt: L('클라우드 프로젝트 창: 쇼핑몰 샘플, demo-주문 시스템, demo-회원 관리 프로젝트의 리비전, 엔터티·관계 수, 최근 저장 시각과 열기·버전·삭제 버튼', 'Cloud projects window: the shopping-mall sample, demo order system and demo member projects with revision, entity and relationship counts, last saved time and Open, Versions and Delete buttons'),
          caption: L('클라우드 프로젝트 목록 (데모 계정과 데모 프로젝트)', 'The cloud project list (a demo account with demo projects)'),
        },
      },
      {
        title: L('여러 탭에서 열어도 서로 덮어쓰지 않음', 'Two tabs never overwrite each other'),
        body: L(
          '같은 브라우저의 다른 탭이 모델을 먼저 저장하면, 저장하지 않은 변경이 있는 탭은 자동 저장을 멈추고 다시 불러오기, 이 탭 것으로 유지, 이 탭 것을 사본 파일로 받고 다시 불러오기 중에서 고르게 합니다. 변경이 없는 탭은 다른 탭의 모델을 바로 따라갑니다. 저장 공간이 차서 자동 저장이 실패하면 상태 표시줄과 안내 창으로 알립니다.',
          'When another tab in the same browser saves first, a tab with unsaved changes stops autosaving and lets you choose: reload, keep this tab’s model, or download this tab’s model as a copy and then reload. A tab without changes simply follows the other tab. If autosave fails because storage is full, the status bar and a dialog tell you.',
        ),
        shot: {
          img: stratumTabConflict,
          alt: L('다른 탭에서 모델을 저장했어요 창: 다시 불러오기, 이 탭 것으로 유지, 사본 파일로 받고 다시 불러오기 설명과 버튼', 'The “another tab saved this model” dialog explaining and offering reload, keep this tab’s model, and download a copy then reload'),
          caption: L('두 탭에서 같은 모델을 고쳤을 때 뜨는 창', 'The dialog shown when two tabs edit the same model'),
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
      { label: L('저장', 'Storage'), value: L('브라우저 자동 저장, JSON 파일 저장·열기, 로그인하면 클라우드 프로젝트(리비전 이력)', 'Browser autosave, JSON file save and open, and cloud projects with revision history when you sign in') },
      { label: L('실제 DB 가져오기', 'Live database import'), value: L('PostgreSQL, MySQL, MariaDB (읽기 전용 조회)', 'PostgreSQL, MySQL, MariaDB (read-only queries)') },
      { label: L('DDL 대상', 'DDL targets'), value: L('MySQL, MariaDB, PostgreSQL, Oracle, SQL Server, SQLite', 'MySQL, MariaDB, PostgreSQL, Oracle, SQL Server, SQLite') },
      { label: L('배포 상태', 'Availability'), value: L('공개 전 (개발 중)', 'Not released yet (in development)') },
    ],
    differences: [
      { title: L('표준화 실무를 그대로', 'Built around data standards work'), body: L('표준 단어·도메인·용어 사전과 준수 검사, 정의서 산출물까지 국내 데이터 표준화 작업 방식에 맞췄습니다.', 'Standard words, domains and terms, compliance checks and spec-sheet deliverables follow how data standardization is done in Korean projects.') },
      { title: L('로컬 우선', 'Local first'), body: L('모델은 내 브라우저와 파일에 남습니다. 계정 없이 모든 편집 기능을 쓰고, 클라우드 저장은 로그인해서 직접 저장할 때만 씁니다. 실제 DB 스키마도 내 PC에서 읽은 파일로만 가져옵니다.', 'Your model lives in your browser and your files. Every editing feature works without an account; the cloud is used only when you sign in and save. Live database schemas also arrive only as a file read on your own computer.') },
      { title: L('AI는 선택, 결과는 결정적', 'AI is optional; output is deterministic'), body: L('DDL과 ALTER 스크립트는 AI 없이 규칙으로 만듭니다. AI를 켜도 변경은 미리보기 후에만 반영됩니다.', 'DDL and ALTER scripts come from rules, not AI. Even with AI on, changes apply only after you preview them.') },
    ],
    faq: [
      { q: L('언제 쓸 수 있나요?', 'When can I use it?'), a: L('아직 개발 중입니다. 공개되면 GitHub에 먼저 알리겠습니다.', 'It is still in development. The release will be announced on GitHub first.') },
      { q: L('내 모델이 서버로 올라가나요?', 'Is my model uploaded anywhere?'), a: L('기본으로는 아닙니다. 브라우저 저장소와 내려받은 파일에만 있습니다. 로그인해서 클라우드에 저장하거나 AI를 켰을 때만 그쪽으로 데이터가 갑니다.', 'Not by default. It stays in browser storage and files you download. Data leaves only when you sign in and save to the cloud, or turn on AI.') },
      { q: L('실제 DB에서 가져올 때 Stratum이 DB에 접속하나요?', 'Does Stratum connect to my database when importing?'), a: L('아니요. 내 PC에서 실행하는 가져오기 명령이 읽기 전용으로 스키마만 읽어 파일을 만들고, Stratum은 그 파일만 읽습니다. 데이터 행은 읽지 않고, 접속 정보는 파일에 남지 않습니다. 읽기 권한만 있는 계정을 쓰는 것을 권합니다.', 'No. An import command on your computer reads only the schema, read-only, and writes a file; Stratum reads just that file. No data rows are read and no connection details end up in the file. An account with read permission only is recommended.') },
      { q: L('AI 없이도 쓸 만한가요?', 'Is it useful without AI?'), a: L('네. 모든 기본 기능은 AI 없이 동작하고, AI 코드는 설정 창을 열 때까지 불러오지도 않습니다.', 'Yes. Every core feature works without AI, and the AI code is not even loaded until you open its settings.') },
      { q: L('erwin 파일을 가져올 수 있나요?', 'Can I import erwin files?'), a: L('erwin에서 XML로 저장하거나 DDL을 만들어 가져오면 됩니다. 바이너리 원본은 해당 도구에서 XML·정의서·DDL로 내보낸 뒤 가져오세요.', 'Save as XML or generate DDL in erwin and import that. For binary originals, export XML, a spec sheet or DDL from the tool first.') },
    ],
    gallery: [
      {
        img: stratumCanvas,
        alt: L('Stratum 캔버스 통합 보기', 'Stratum canvas, combined view'),
        caption: L('통합 보기: 논리명과 물리명을 함께', 'Combined view: logical and physical names together'),
      },
      {
        img: stratumDbImportNotes,
        alt: L('가져오기 확인 사항 창: 식 인덱스 ix_customer_email_lower와 부분 인덱스 ix_orders_open을 다른 DBMS로 옮길 수 없어 건너뛰었다는 두 항목', 'Import notes window: two entries saying the expression index ix_customer_email_lower and the partial index ix_orders_open were skipped because they cannot move to another DBMS'),
        caption: L('실제 DB 가져오기 뒤 옮기지 못한 항목 안내', 'Items that could not be carried over after a live database import'),
      },
    ],
    cta: {
      title: L('공개 소식을 받아 보세요', 'Hear about the release'),
      body: L('공개 일정은 GitHub에서 가장 먼저 알립니다.', 'The release will be announced on GitHub first.'),
    },
    updates: [
      { date: '2026-12-31', text: L('실제 DB(PostgreSQL·MySQL·MariaDB)에서 ERD 가져오기', 'Import an ERD from a live PostgreSQL, MySQL or MariaDB database') },
      { date: '2026-12-30', text: L('로그인·계정과 클라우드 저장, 여러 탭 덮어쓰기 충돌 보호', 'Sign-in, accounts and cloud saving, plus protection against tabs overwriting each other') },
    ],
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
        body: L('BPMN 2.0 XML 표준 형식 그대로 저장해 Camunda Modeler, Bizagi, Signavio, ARIS, Visual Paradigm 등과 파일을 주고받을 수 있습니다. Camunda 7·8(Zeebe) 확장 속성이나 Signavio 확장이 든 파일을 열고 다시 저장해도 내용이 빠지지 않는지 자동 테스트로 확인합니다.', 'Diagrams are saved as standard BPMN 2.0 XML, so files work with Camunda Modeler, Bizagi, Signavio, ARIS, Visual Paradigm and others. Automated tests open and re-save files with Camunda 7 and 8 (Zeebe) extensions and Signavio extensions to check that nothing is lost.'),
      },
      {
        title: L('그린 흐름이 맞는지 확신이 없다', 'Is the diagram even right?'),
        body: L('bpmnlint 권장 규칙 26개와 결이 더한 “도달할 수 없는 요소” 규칙으로 끊긴 요소, 시작·종료 누락, 암묵적 분기 같은 문제를 검증 패널에 모아 보여 주고, 토큰 시뮬레이션으로 흐름을 한 단계씩 따라가 봅니다.', 'Twenty-six recommended bpmnlint rules plus Gyeol’s own “unreachable element” rule flag disconnected elements, missing start or end events and implicit splits in a validation panel, and token simulation lets you follow the flow step by step.'),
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
        title: L('BPMN 검증 패널', 'BPMN validation panel'),
        body: L('검증을 켜면 캔버스 옆에 검증 패널이 열리고, 문제가 오류·경고 순으로 한국어 문구, 요소 이름, 규칙과 함께 나열됩니다. 항목을 누르면 그 요소를 선택해 화면 가운데로 옮기고, 접힌 하위 프로세스 안에 있으면 그 안으로 들어갑니다. 규칙은 bpmnlint 권장 규칙 26개에 시작 이벤트에서 닿지 않는 요소를 잡는 결 규칙 하나를 더한 27개입니다. 산업별 예제는 모두 오류·경고 없이 통과합니다.', 'Turn on Validate and a validation panel opens beside the canvas, listing problems (errors first, then warnings) with a Korean message, the element name and the rule. Click an item to select that element and bring it to the center, stepping into a collapsed subprocess if needed. There are 27 rules: the 26 recommended bpmnlint rules plus one Gyeol rule for elements that cannot be reached from a start event. Every bundled example passes with no errors or warnings.'),
        points: {
          ko: ['규칙마다 끄기·경고·오류를 고르고, 그 설정은 .bpmn 파일 안에 함께 저장됩니다(다른 도구에서도 그대로 열립니다)', '설정 변경도 실행 취소할 수 있습니다', '원하면 PDF에는 “검증 요약” 쪽을, 정의서 엑셀에는 “검증 결과” 시트를 붙입니다', '검증 결과가 저장이나 내보내기를 막지는 않습니다'],
          en: ['Set each rule to off, warning or error; the setting is saved inside the .bpmn file (other tools still open it)', 'Rule changes can be undone', 'Optionally add a “validation summary” page to the PDF and a “validation results” sheet to the spec spreadsheet', 'Validation never blocks saving or exporting'],
        },
        shot: {
          img: gyeolValidation,
          alt: L('demo-구매 요청 처리 다이어그램에서 검증 패널이 오류 7개(도달할 수 없는 요소, 암묵적 종료, 이름 없는 요소 등)를 나열하고 해당 요소에 오류 배지가 붙은 화면', 'The demo purchase request diagram with the validation panel listing seven errors (unreachable elements, implicit end, unnamed element and so on) and error badges on those elements'),
          caption: L('일부러 문제를 남긴 데모 다이어그램을 검증한 화면', 'Validating a demo diagram with deliberate problems'),
        },
      },
      {
        title: L('해석하지 못한 내용이 있으면 먼저 알림', 'A warning when part of a file could not be read'),
        body: L('다른 도구에서 만든 파일에 결이 해석하지 못한 요소나 속성이 있으면, 열 때 몇 건인지 알려 주고 다른 이름으로 저장하기를 권합니다. 그 상태로 원본 파일에 덮어쓰려 하면 사라질 내용을 보여 주며 한 번 더 묻고, 취소하면 쓰지 않습니다.', 'If a file from another tool contains elements or attributes Gyeol cannot read, opening it tells you how many and suggests saving under a new name. Trying to overwrite the original anyway shows what would be lost and asks again; cancel and nothing is written.'),
        shot: {
          img: gyeolImportWarning,
          alt: L('파일을 열자 “해석하지 못한 내용 2건이 있습니다. 저장하면 그 내용은 사라질 수 있으니 다른 이름으로 저장을 권합니다” 알림이 뜬 화면', 'A notice after opening a file: two items could not be interpreted, they may be lost on save, so saving under a new name is recommended'),
          caption: L('알 수 없는 확장 요소를 넣은 데모 파일을 연 화면', 'Opening a demo file that contains an unknown extension element'),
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
      { label: L('데스크톱', 'Desktop'), value: L('macOS·Windows·Linux용 빌드. 최근 파일, .bpmn 더블클릭으로 열기, 창을 닫거나 메뉴·⌘Q로 종료할 때 저장하지 않은 탭 확인', 'Builds for macOS, Windows and Linux, with recent files, opening .bpmn by double-click, and a prompt about unsaved tabs when you close the window or quit from the menu or with ⌘Q') },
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
      { q: L('Camunda Modeler나 Signavio에서 만든 파일을 열 수 있나요?', 'Can it open files from Camunda Modeler or Signavio?'), a: L('표준 BPMN 2.0 XML이면 열 수 있습니다. Camunda 7·8(Zeebe) 확장 속성과 Signavio 확장이 든 형식은 열고 다시 저장해도 내용이 빠지지 않는지 자동 테스트로 확인합니다. 결이 해석하지 못한 내용이 있으면 열 때 알려 줍니다. 결에서 저장한 파일도 표준 형식이라 다른 도구에서 열립니다.', 'Yes, if they are standard BPMN 2.0 XML. Automated tests check that files with Camunda 7 and 8 (Zeebe) extensions and Signavio extensions keep their content when opened and saved again. If anything cannot be interpreted, Gyeol tells you when the file opens. Files saved by Gyeol are standard too, so other tools can open them.') },
      { q: L('종료할 때 저장하지 않은 내용은 어떻게 되나요?', 'What happens to unsaved work when I quit?'), a: L('데스크톱 앱은 창을 닫을 때와 메뉴나 ⌘Q로 종료할 때 저장하지 않은 탭이 있으면 먼저 묻습니다. Dock 메뉴의 종료나 로그아웃처럼 시스템이 끝내는 경우는 아직 묻지 않습니다.', 'The desktop app asks first if any tab has unsaved changes, both when you close the window and when you quit from the menu or with ⌘Q. Quitting from the Dock menu or logging out does not ask yet.') },
      { q: L('웹 버전은 데이터를 어디에 저장하나요?', 'Where does the web version keep data?'), a: L('서버가 없습니다. 세션 복구용 데이터는 브라우저 안에만 있고, 다이어그램은 내 파일로 저장합니다.', 'There is no server. Session recovery data stays in the browser, and diagrams are saved as your own files.') },
      { q: L('엑셀 정의서에는 무엇이 들어가나요?', 'What is in the spec spreadsheet?'), a: L('단계마다 번호, 담당(레인), 유형, 이전·다음 단계(분기 조건 포함), 설명이 들어가고 담당별 업무 시트가 따로 있습니다.', 'Each step’s number, owner (lane), type, previous and next steps with branch conditions, and description, plus a sheet per owner.') },
    ],
    gallery: [
      {
        img: gyeolValidationRules,
        alt: L('검증 패널의 규칙 설정: 시작 이벤트 필요, 끊긴 요소, 도달할 수 없는 요소 같은 규칙마다 오류(기본)·경고 선택 상자', 'Rule settings in the validation panel: an error/warning selector for each rule such as start event required, disconnected element and unreachable element'),
        caption: L('검증 패널의 규칙 설정 (파일에 함께 저장)', 'Rule settings in the validation panel (saved with the file)'),
      },
      {
        img: gyeolLint,
        alt: L('시작 이벤트만 있는 새 다이어그램에 오류 배지가 붙고 검증 버튼에 오류 수가 표시된 화면', 'A new diagram with only a start event shows error badges, and the Validate button shows the count'),
        caption: L('미완성 다이어그램에 붙은 오류 배지', 'Error badges on an unfinished diagram'),
      },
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
    updates: [
      { date: '2026-12-31', text: L('BPMN 검증 패널: 문제 목록, 요소로 이동, 파일별 규칙 설정', 'BPMN validation panel: problem list, jump to element, per-file rule settings') },
      { date: '2026-12-30', text: L('해석하지 못한 내용 경고, ⌘Q 종료 시 저장 확인', 'Warning for content that could not be read; save prompt when quitting with ⌘Q') },
    ],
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
