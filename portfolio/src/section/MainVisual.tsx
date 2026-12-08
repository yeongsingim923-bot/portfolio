import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionTemplate, type Variants } from 'motion/react'
import '../css/section/MainVisual.css'

// 피그마 기준 크기 
const W = 1440
const H = 862

// 피그마 좌표(px) → % 위치
const pos = (x: number, y: number, w: number) => ({
    left: `${(x / W) * 100}%`,
    top: `${(y / H) * 100}%`,
    width: `${(w / W) * 100}%`,
})

// 연출 타이밍 (초)
const T = {
    line: 3,     // 곡선 그리는 시간
    sketch: 1.5,   // 첫 책 등장
    light: 2.25,  // 창문 불 켜짐
    color: 2.4,  // 색 번짐 시작
    title: 2,  // 타이틀 등장
}
const INTRO_END = T.title + 0.6 // 연출이 완전히 끝나는 시간
const INTRO_KEY = 'mv-intro-done' // 연출 봤는지 기억하는 이름

// 색·민트가 번지는 시작점 = 창문 가운데
const ORIGIN = 'at 62% 44%'

// 책이 꽂히는 순서 (왼쪽 → 오른쪽)
const DROP_ORDER = ['deco', 'proposal', 'publishing', 'project', 'contact']
const STAGGER = 0.1

//  메뉴 책 
type Book = {
    id: string
    label: string
    hit: [number, number, number, number]
    move: string
}

const BOOKS: Book[] = [
    { id: 'contact', label: 'CONTACT', hit: [62.9, 80.8, 37.1, 17.2], move: 'translateX(3%)' },
    { id: 'proposal', label: 'PROPOSAL', hit: [15.8, 4.2, 8.3, 94], move: 'translateY(-4%)' },
    { id: 'publishing', label: 'PUBLISHING', hit: [31.5, 0, 7.9, 99], move: 'translateY(-4%)' },
    { id: 'project', label: 'PROJECT', hit: [41.3, 18.6, 19.1, 80.2], move: 'translateY(-4%)' },
]

//  곡선 
const LINE_PATH =
    'M-2400 560 C-1200 460 -142 319 0 274.624 ' + 
    'C284.885 185.26 567.319 462.894 662.04 483.67 ' +
    'C737.252 500.166 801.425 401.501 818.859 334.529 ' +
    // 창문 아래 고리: 뾰족하게 꺾이지 않고 부드럽게 한 바퀴 돌도록 다듬음
    'C825.1 310.3 815 268 790 268 ' +
    'C765 268 732 278 732 300 ' +
    'C732 325 777.9 353.2 818.859 334.529 ' +
    'C922.383 287.286 1081.86 28.48 1219.65 7.38304 ' +
    'C1307 -5.99082 1385.68 2.23456 1440 14.1404'

//  연출 상태별 모습 (variants) 
// hidden: 시작 전 / show: 연출 재생 / done: 바로 완성 (건너뛰기)
//선
const drawLine: Variants = {
    hidden: { pathLength: 0 },
    show: { pathLength: 1, transition: { duration: T.line, ease: 'easeOut' } },
    done: { pathLength: 1, transition: { duration: 0 } },
}
//책
const dropBook: Variants = {
    hidden: { opacity: 0, y: '-12%' },
    show: (order: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: T.sketch + order * STAGGER, type: 'spring', stiffness: 500, damping: 20 },
    }),
    done: { opacity: 1, y: 0, transition: { duration: 0 } },
}

//화분
const showPlantLine: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: {
        opacity: 1,
        scale: 1,
        transition: { delay: T.sketch + DROP_ORDER.length * STAGGER, duration: 0.3 },
    },
    done: { opacity: 1, scale: 1, transition: { duration: 0 } },
}

//창문
const windowLine: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: [0, 0, 1, 1, 0],
        transition: {
        duration: T.light + 0.5,
        times: [0, T.sketch / (T.light + 0.5), (T.sketch + 0.1) / (T.light + 0.5), 0.95, 1],
        },
    },
    done: { opacity: 0, transition: { duration: 0 } },
}

//창문 빛
const windowOn: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { delay: T.light, duration: 0.5 } },
    done: { opacity: 1, transition: { duration: 0 } },
}

//색칠
const spreadColor: Variants = {
    hidden: { clipPath: `circle(0% ${ORIGIN})` },
    show: {
        clipPath: `circle(120% ${ORIGIN})`,
        transition: { delay: T.color, duration: 1.2, ease: 'easeInOut' },
    },
    done: { clipPath: `circle(120% ${ORIGIN})`, transition: { duration: 0 } },
}

const fadeTitle: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { delay: T.title, duration: 0.6 } },
    done: { opacity: 1, y: 0, transition: { duration: 0 } },
}

const REMEMBER_INTRO = false // 개발 중: false (매번 재생), 완성 후: true
//  연출 봤는지 저장/확인 
const readSeen = () => {
    if (!REMEMBER_INTRO) return false
    try {
        return sessionStorage.getItem(INTRO_KEY) === 'true'
    } catch {
        return false
    }
}

const saveSeen = () => {
    try {
        sessionStorage.setItem(INTRO_KEY, 'true')
    } catch {
        // 저장이 막힌 브라우저면 그냥 넘어감
    }
}

function MainVisual() {
    const [hovered, setHovered] = useState<string | null>(null)
    const [skip, setSkip] = useState(readSeen) // true면 연출 없이 완성 화면

    // 연출 중에 스크롤·키보드를 쓰면 바로 건너뛰기
    useEffect(() => {
        if (skip) return

        const events = ['wheel', 'keydown'] as const
        const finish = () => {
            setSkip(true)
            saveSeen()
        }

        const stopListening = () => events.forEach((e) => window.removeEventListener(e, finish))

        events.forEach((e) => window.addEventListener(e, finish, { once: true }))

        // 연출이 끝까지 재생되면: 봤다고 저장하고 감지 중단
        const timer = window.setTimeout(() => {
            saveSeen()
            stopListening()
        }, INTRO_END * 1000)

        return () => {
            window.clearTimeout(timer)
            stopListening()
        }
    }, [skip])

    // 스크롤 따라 민트가 번지는 효과
    const sectionRef = useRef<HTMLElement>(null)

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'], // 메인비주얼 맨 위 → 화면 밖으로 다 나갈 때까지
    })
    
    const radius = useTransform(scrollYProgress, [0.2, 0.9], [0, 150])
    const mintClip = useMotionTemplate`circle(${radius}% ${ORIGIN})`

    // 책장 (선화/색 공통)
    const renderShelf = (type: 'line' | 'color') => (
        <div className="mv-layer mv-shelf" style={{ ...pos(51, 480, 734), aspectRatio: '734 / 354' }}>
            {['deco', ...BOOKS.map((b) => b.id)].map((id) => {
                const book = BOOKS.find((b) => b.id === id)
                const src = id === 'deco' ? `image/main/books/books-deco-${type}.svg` : `image/main/books/book-${id}-${type}.svg`

                return (
                    <motion.div
                        key={id}
                        className="mv-book-wrap"
                        variants={type === 'line' ? dropBook : undefined}
                        custom={DROP_ORDER.indexOf(id)}
                    >
                        <img
                            src={src}
                            alt=""
                            className="mv-book"
                            style={{ transform: book && hovered === id ? book.move : 'none' }}
                        />
                    </motion.div>
                )
            })}
        </div>
    )

    return (
        <section id="main" className="main-visual" ref={sectionRef}>
            <motion.div
                className="mv-board"
                initial={skip ? false : 'hidden'}
                animate={skip ? 'done' : 'show'}
            >
            {/* 타이틀 */}
            <motion.header className="mv-header" variants={fadeTitle}>
                <h1 className="mv-title">김영신's Portfolio</h1>
                <p className="mv-by">by 김영신</p>
            </motion.header>

            {/* 창문 선화 */}
            <motion.div className="mv-group" variants={windowLine}>
                <div className="mv-layer" style={pos(528, 231, 637)}>
                    <img src="image/common/windows/window-line.svg" alt="" />
                </div>
            </motion.div>

            {/* 창문 색 + 빛줄기 */}
            <motion.div className="mv-group" variants={windowOn}>
                <div className="mv-layer" style={pos(528, 231, 637)}>
                    <img src="image/common/windows/window-light.svg" alt="" />
                    <img src="image/common/windows/window-color.svg" alt="" />
                </div>
            </motion.div>

            {/* 곡선 */}
            <svg className="mv-line" style={pos(0, 321, 1440)} viewBox="0 0 1440 486" fill="none">
                <motion.path d={LINE_PATH} stroke="white" strokeWidth={1} variants={drawLine} />
            </svg>

            {/* 책장·화분 선화 */}
            <div className="mv-group">
                {renderShelf('line')}
                <motion.div className="mv-layer" style={pos(993, 477, 363)} variants={showPlantLine}>
                    <img src="image/main/plant/plant-line.png" alt="" />
                </motion.div>
            </div>

            {/* 책장·화분 색 */}
            <motion.div className="mv-group" variants={spreadColor}>
                {renderShelf('color')}
                <div className="mv-layer" style={pos(1013, 477, 363)}>
                    <img src="image/main/plant/plant-shadow.png" alt="" />
                </div>

                <div className="mv-layer" style={pos(993, 477, 363)}>
                    <img src="image/main/plant/plant-color.png" alt="" />
                </div>
            </motion.div>

            {/*  바닥선 */}
            <div className="mv-floor" />            

            {/* 책 투명 버튼 (맨 위) */}
                <div className="mv-layer mv-hits" style={{ ...pos(51, 480, 734), aspectRatio: '734 / 354' }}>
                    {BOOKS.map((book) => (
                        <a
                            key={book.id}
                            href={`#${book.id}`}
                            aria-label={book.label}
                            className="mv-book-hit"
                            style={{
                                left: `${book.hit[0]}%`,
                                top: `${book.hit[1]}%`,
                                width: `${book.hit[2]}%`,
                                height: `${book.hit[3]}%`,
                            }}
                            onMouseEnter={() => setHovered(book.id)}
                            onMouseLeave={() => setHovered(null)}
                            onFocus={() => setHovered(book.id)}
                            onBlur={() => setHovered(null)}
                        />
                ))}
                </div>
            </motion.div>

            {/* 스크롤하면 창문에서 민트가 번짐 */}
            <motion.div className="mv-to-mint" style={{ clipPath: mintClip }}>
                {/* PROPOSAL 얼굴 위쪽: 민트가 번진 곳에서만 보임 (PROPOSAL Y -170 → 여기선 862 - 170) */}
                <div className="mv-face-board">
                    <img
                        className="mv-face"
                        src="image/common/leaf-bg.png"
                        alt=""
                        style={{ ...pos(707, H - 170, 829), height: `${(1243 / H) * 100}%` }}
                    />
                </div>
            </motion.div>
            
        </section>
    )
}

export default MainVisual