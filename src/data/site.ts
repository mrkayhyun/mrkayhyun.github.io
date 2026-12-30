export type Lang = 'ko' | 'en';

export const SITE_URL = 'https://mrkayhyun.github.io';

export const links = {
  github: 'https://github.com/mrkayhyun',
  blog: 'https://blog.naver.com/nanansia',
  linkedin: 'https://www.linkedin.com/in/dong-hyun-kim-b6a1ba57/',
  email: 'mailto:mrkayhyun@gmail.com',
  emailText: 'mrkayhyun@gmail.com',
  sshmux: 'https://github.com/mrkayhyun/sshmux',
  source: 'https://github.com/mrkayhyun/mrkayhyun.github.io',
};

export const ui = {
  ko: {
    siteName: 'DongHyun Kim',
    siteTitle: 'DongHyun Kim · 백엔드·인프라 엔지니어',
    siteDescription:
      '13년차 백엔드·인프라 엔지니어 DongHyun Kim의 소개와 개인 프로젝트(Gito, Lumen, Stratum, 결)를 모은 사이트입니다.',
    skip: '본문으로 건너뛰기',
    navAbout: '소개',
    navProjects: '프로젝트',
    navContact: '연락',
    langSwitch: 'English',
    langSwitchLabel: '영어 페이지로 이동',
    themeToggle: '다크 모드 전환',
    heroKicker: '백엔드 · 인프라 엔지니어',
    heroTitle: '안정적인 시스템을 만들고, 반복 업무는 AI로 자동화합니다.',
    heroBody:
      '13년 동안 Java·Spring Boot 백엔드와 AWS 인프라를 다뤄 왔습니다. 지금은 Claude Code·Codex·Kiro 같은 AI 코딩 에이전트로 개발과 운영 업무를 자동화하는 일(AX)에 집중하고 있습니다.',
    ctaProjects: '프로젝트 보기',
    ctaGithub: 'GitHub 팔로우',
    aboutTitle: '소개',
    aboutBody: [
      '교육 서비스 플랫폼 개발로 시작해 출장지원시스템(BTMS) MSA 설계, AWS 인프라 운영, 보안 인증 대응까지 개발·인프라·보안을 함께 맡아 왔습니다.',
      '개인 프로젝트로는 직접 쓰고 싶은 개발 도구를 만듭니다. 터미널 Git 도구, DB 클라이언트, ERD 모델러, BPMN 모델러가 그 결과물입니다.',
    ],
    highlightsTitle: '해 온 일',
    highlights: [
      '출장지원시스템(BTMS) MSA 설계·개발',
      'AWS 비용 연 20% 절감, Docker·CodeDeploy 기반 무중단 배포와 모니터링 구축',
      'PCI DSS 인증 7년 유지, 보안 취약점 대응과 보안 감사 자동화',
      'Claude Code·Codex·Kiro로 개발·인프라 업무 자동화',
    ],
    stackTitle: '주로 쓰는 기술',
    projectsTitle: '프로젝트',
    projectsLead: '공개된 Gito와, 개발 중인 세 가지 도구입니다.',
    moreTitle: '그 밖의 공개 저장소',
    sshmuxDesc: '여러 SSH 세션을 tmux 분할 레이아웃으로 한 번에 여는 도구 (Go + Bubble Tea + tmux)',
    contactTitle: '연락',
    contactBody: '외주 작업이나 문의는 이메일로 보내 주세요. 새 프로젝트 소식은 GitHub에 먼저 올라옵니다.',
    blog: '블로그',
    email: '이메일',
    footer: '이 사이트는 Astro로 만들고 GitHub Pages로 배포합니다.',
    footerSource: '사이트 소스',
    detail: '자세히 보기',
    backHome: '← 전체 프로젝트',
    features: '주요 기능',
    tech: '기술',
    install: '설치',
    links: '링크',
    status: '상태',
    screenshot: '스크린샷',
    privateNote:
      '아직 공개 전인 프로젝트라 저장소와 내려받기 링크는 없습니다. 공개 소식은 GitHub에서 가장 먼저 알려 드립니다.',
    followCta: 'GitHub에서 팔로우하기',
    otherProjects: '다른 프로젝트',
    notFoundTitle: '페이지를 찾을 수 없습니다',
    notFoundBody: '주소가 바뀌었거나 없는 페이지입니다.',
    notFoundHome: '첫 페이지로',
  },
  en: {
    siteName: 'DongHyun Kim',
    siteTitle: 'DongHyun Kim · Backend & Infrastructure Engineer',
    siteDescription:
      'DongHyun Kim, a backend and infrastructure engineer with 13 years of experience, and his side projects: Gito, Lumen, Stratum and Gyeol.',
    skip: 'Skip to content',
    navAbout: 'About',
    navProjects: 'Projects',
    navContact: 'Contact',
    langSwitch: '한국어',
    langSwitchLabel: 'View this page in Korean',
    themeToggle: 'Toggle dark mode',
    heroKicker: 'Backend & infrastructure engineer',
    heroTitle: 'I build stable systems and hand the repetitive work to AI.',
    heroBody:
      'I have spent 13 years on Java and Spring Boot backends and AWS infrastructure. These days I focus on AX (AI transformation): automating development and operations work with AI coding agents such as Claude Code, Codex and Kiro.',
    ctaProjects: 'See projects',
    ctaGithub: 'Follow on GitHub',
    aboutTitle: 'About',
    aboutBody: [
      'I started out building an education service platform, then designed a business-travel management system (BTMS) as microservices, ran AWS infrastructure and handled security certification. My work has covered development, infrastructure and security together.',
      'As side projects, I build the developer tools I want to use: a terminal Git client, a database client, an ERD modeler and a BPMN modeler.',
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Designed and built a business-travel management system (BTMS) as microservices',
      'Cut AWS costs by 20% a year; built zero-downtime deploys and monitoring with Docker and CodeDeploy',
      'Kept PCI DSS certification for 7 years; handled vulnerabilities and automated security audits',
      'Automating development and infrastructure work with Claude Code, Codex and Kiro',
    ],
    stackTitle: 'Tools I use most',
    projectsTitle: 'Projects',
    projectsLead: 'Gito is public. The other three tools are in development.',
    moreTitle: 'Other public repositories',
    sshmuxDesc: 'Opens several SSH sessions at once in a split tmux layout (Go + Bubble Tea + tmux)',
    contactTitle: 'Contact',
    contactBody: 'For freelance work or other questions, send me an email. New projects show up on GitHub first.',
    blog: 'Blog (Korean)',
    email: 'Email',
    footer: 'Built with Astro and deployed on GitHub Pages.',
    footerSource: 'Site source',
    detail: 'Read more',
    backHome: '← All projects',
    features: 'Features',
    tech: 'Built with',
    install: 'Install',
    links: 'Links',
    status: 'Status',
    screenshot: 'Screenshot',
    privateNote:
      'This project is not public yet, so there is no repository or download link. Follow me on GitHub to hear when it is released.',
    followCta: 'Follow on GitHub',
    otherProjects: 'Other projects',
    notFoundTitle: 'Page not found',
    notFoundBody: 'The address may have changed, or the page does not exist.',
    notFoundHome: 'Go to the home page',
  },
} as const;

export const stack = ['Java', 'Spring Boot', 'Go', 'TypeScript', 'Next.js', 'MySQL', 'AWS', 'Docker', 'Jenkins', 'Claude Code', 'Codex', 'Kiro'];

export function homeHref(lang: Lang) {
  return lang === 'ko' ? '/' : '/en/';
}

export function projectHref(lang: Lang, slug: string) {
  return lang === 'ko' ? `/projects/${slug}/` : `/en/projects/${slug}/`;
}
