// =========================================================
//  사이트 전체에서 쓰는 내용 + 설정값
// =========================================================

// 연락처
export const CONTACT_INFO = {
    email: 'yeongsingim923@gmail.com',
    github: 'https://github.com/yeongsingim923-bot',
    githubLabel: 'github.com/yeongsingim923-bot', // 화면에 보이는 글자
    resume: 'resume.pdf',          // public에 넣은 이력서
    resumeLabel: '이력서 보기',      // 화면에 보이는 글자
    resumeFile: "김영신_이력서.pdf"  // 다운로드될 때 파일 이름
}

// 팝업 / 알림 공통
export const POPUP = {
    duration: 0.3, // 열리고 닫히는 시간(초)
    fromScale: 0.92, // 열릴 때 시작 크기
    toastTime: 1.5, // 작은 알림이 떠 있는 시간(초)
}

// 책갈피 색 (PROPOSAL)
export const RIBBONS = [
    { color: '#A41010', image: 'image/proposal/ribbons/ribbon-01-red.png' },
    { color: '#055318', image: 'image/proposal/ribbons/ribbon-02-green.png' },
    { color: '#161412', image: 'image/proposal/ribbons/ribbon-03-black.png' },
    { color: '#052657', image: 'image/proposal/ribbons/ribbon-04-blue.png' },
]

// PROPOSAL
export type ProposalItem = {
    category: string 
    title: string
    period: string
    tools: string
    role: string
    desc: string
    image?: string 
    works?: string
    url?: string
}

export const PROPOSALS: ProposalItem[] = [
    {
        category: 'Hospital',
        title: '편한속내과',
        period: '09.29 ~ 10.12',
        tools: 'Figma, Visual Studio Code',
        role: '기획, 디자인, 퍼블리싱',
        desc: '많은 병원 정보를 자주 찾는 순서대로 나누고, 덩어리별로 정렬해 한눈에 읽히도록 구성했습니다.',
        image: "image/proposal/thumbnails/proposal-hospital.png",
        works: "image/proposal/works/works-hospital.jpg",
        url: "https://yuyi24.mycafe24.com/hospital/",
    },

    {
        category: 'Cafe',
        title: 'KANU',
        period: '10.13 ~ 10.30',
        tools: 'Figma, Visual Studio Code',
        role: '기획, 디자인, 퍼블리싱',
        desc: '카누의 ‘The Smallest Café’를 살려, 검정과 레드로 브랜드 분위기를 일관되게 담아냈습니다.',
        image: "image/proposal/thumbnails/proposal-KAUN.png",
        works: "image/proposal/works/works-KAUN.jpg",
        url:'https://yuyi24.mycafe24.com/KANU/',
    },

    {
        category: 'Bakery',
        title: '갓빵',
        period: '11.02 ~ 11.13',
        tools: 'Figma, Visual Studio Code',
        role: '기획, 디자인, 퍼블리싱',
        desc: '따뜻한 색감과 손글씨로 동네 빵집의 친근함을 담고, 빵 사진을 크게 써 맛있어 보이도록 했습니다.',
        image: "image/proposal/thumbnails/proposal-gatbbang.png",
        works: "image/proposal/works/works-gatbbang.jpg",
        url:'https://yuyi24.mycafe24.com/bread/',
    },

    {
        category: 'food platform',
        title: '한끼 지도 (작업중)',
        period: '11.23 ~ 12.xx',
        tools: 'Figma, Visual Studio Code',
        role: '기획, 디자인, 퍼블리싱',
        desc: '카테고리 → 랭킹 → 가게 상세 → 카카오맵 길 찾기까지 이어지는 흐름을 짧게 만들고, 인증 리뷰와 별점 분포로 믿고 고를 수 있는 맛집 정보를 담았습니다.',
        image: "image/proposal/thumbnails/proposal-hankki.png",
        works: "image/proposal/works/works-hankki.png",
        url:'',
    },

]

// PUBLISHING (파워셀)
export type PublishingItem = {
    name: string
    date: string
    github: string
    live?: string
}

export const PUBLISHING_ITEMS: PublishingItem[] = [
    { name: 'hospital-homepage', date: '2026-10-07', github: 'https://github.com/yeongsingim923-bot/hospital', live: 'https://yuyi24.mycafe24.com/hospital/' },
    { name: 'kanu-redesign', date: '2026-10-21', github: 'https://github.com/yeongsingim923-bot/KANU', live: 'https://yuyi24.mycafe24.com/KANU/' },
    { name: 'gatbbang', date: '2026-11-09', github: 'https://github.com/yeongsingim923-bot/bread', live: 'https://yuyi24.mycafe24.com/bread/' },
    { name: 'hankki-jido', date: '2026-11-23', github: 'https://github.com/yeongsingim923-bot/hankki-jido', live: '' },
]

// PROJECT (책 더미)
// color: 책 색 / comingSoon: true면 빈 책 (누르면 흔들리고 알림)
export type ProjectItem = {
    name: string
    desc: string
    url?: string
    image?: string
    color: 'green' | 'black' | 'white'
    comingSoon?: boolean
}

export const PROJECTS: ProjectItem[] = [
    { name: '편한속내과', desc: '내과 병원 홈페이지', url: 'https://yuyi24.mycafe24.com/hospital/', image:'image/project/project-hospital.png', color: 'green',  },
    { name: 'KANU', desc: '카누 홈페이지 리디자인', url: 'https://yuyi24.mycafe24.com/KANU/', image:'image/project/project-kanu.png', color: 'black',  },
    { name: '갓빵', desc: '갓빵 홈페이지', url: 'https://yuyi24.mycafe24.com/bread/', image:'image/project/project-bread.jpg', color: 'white',  },
    { name: '한끼 지도 (준비중)', desc: '한끼 지도 플렛폼', url: '', image: 'image/project/project-hankki.jpg', color: 'green',  },
    // { name: 'Coming soon', desc: 'Next chapter in progress.', color: 'green', comingSoon: true },
]

// 공통 문구
export const TEXT = {
    comingSoon: 'Coming soon',
    copied: 'Copied!',
    thanks: 'Thank you for visiting.',
}
