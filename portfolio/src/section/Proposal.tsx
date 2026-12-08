import { forwardRef, useCallback, useRef, useState, type ReactNode } from 'react'
import HTMLFlipBook from 'react-pageflip'
import { motion, type Variants } from 'motion/react'
import SectionTitle from '../components/SectionTitle'
import { Modal } from '../components/Popup'
import { PROPOSALS, RIBBONS } from '../data/constants'
import { popInView } from '../data/popIn'
import SectionLines from '../components/SectionLines'
import '../css/section/Proposal.css'

// 피그마 기준 크기
const W = 1440
const H = 825

// 피그마 좌표(px) → % 위치
const pos = (x: number, y: number, w: number) => ({
    left: `${(x / W) * 100}%`,
    top: `${(y / H) * 100}%`,
    width: `${(w / W) * 100}%`,
})

// 피그마 크기(px) → 화면 따라 줄어드는 크기 (cqw)
const cq = (px: number) => `${(px / W) * 100}cqw`

// 책 (react-pageflip)
const BOOK = {
    pageWidth: 588,
    pageHeight: 510,
    minWidth: 200,
    maxWidth: 588,
    minHeight: 173,
    maxHeight: 510,
    flipTime: 900, // 책장 넘기는 시간 (ms)
    shadow: 0.3,   // 넘길 때 그림자 진하기 (0~1)
}

// 책갈피 크기 
const TAB = {
    ribbon: 33,   // 그림 책갈피 폭
    width: 36,    // 단색 띠 폭
    height: 23,   // 단색 띠가 책 위로 튀어나온 높이
    gap: 16,      // 책갈피 사이 간격
    pageLeft: 17, // 지금 시안 책갈피: 책등에서 오른쪽으로
    spineGap: 17, // 본 시안 책갈피: 책등에서 왼쪽으로
    delay: 0.8,   // 그림 책갈피가 내려오는 때 (책장 넘김의 80% 지점)
}

// 그림 책갈피: 위로 말려 있다가 → 아래로 내려옴
const dropRibbon: Variants = {
    hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 0, transition: { duration: 0.3 } },
    show: {
        clipPath: 'inset(0 0 0% 0)',
        opacity: 1,
        transition: { delay: (BOOK.flipTime / 1000) * TAB.delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
}

// 몇 번째 시안의 책갈피
const ribbonOf = (i: number) => RIBBONS[i % RIBBONS.length]

// 1 → 01
const pad = (n: number) => String(n).padStart(2, '0')

// 책 한 페이지 (react-pageflip은 ref 있는 컴포넌트만 받음)
const Page = forwardRef<HTMLDivElement, { className: string; children: ReactNode }>(
    ({ className, children }, ref) => (
        <div ref={ref} className={`pf-page ${className}`}>
            {children}
        </div>
    ),
)
Page.displayName = 'Page'

// 책에서 쓰는 기능만
type FlipApi = {
    pageFlip: () => { flip: (page: number) => void }
}

function Proposal() {
    const bookRef = useRef<FlipApi>(null)
    const [current, setCurrent] = useState(0)                       // 지금 시안
    const [target, setTarget] = useState<number | null>(null)       // 넘어가는 중인 목적지
    const [zoomIndex, setZoomIndex] = useState<number | null>(null) // 크게 보는 시안
    const [zoomKind, setZoomKind] = useState<'image' | 'works'>('image')    
    const openZoom = (i: number, kind: 'image' | 'works') => {
        setZoomKind(kind)
        setZoomIndex(i)
    }

    const last = PROPOSALS.length - 1
    const shown = target ?? current // 책갈피 기준: 넘어가는 중이면 목적지

    // 시안 하나 = 2쪽 (왼쪽 이미지, 오른쪽 정보)
    const goTo = (i: number) => {
        if (i === shown) return
        setTarget(i)
        bookRef.current?.pageFlip().flip(i * 2)
    }
    const goPrev = () => goTo(shown === 0 ? last : shown - 1)
    const goNext = () => goTo(shown === last ? 0 : shown + 1)

    const closeZoom = useCallback(() => setZoomIndex(null), [])

    // 책갈피 위치: 본 시안은 책등 왼쪽 / 지금 시안은 페이지 위 / 안 본 시안은 오른쪽
    const tabLeft = (i: number) => {
        const spine = '50%' // 책등 = 책 가운데
        const step = TAB.width + TAB.gap

        if (i === shown) return `calc(${spine} + ${cq(TAB.pageLeft)})`

        if (i < shown) {
            return `calc(${spine} - ${cq(TAB.spineGap + TAB.width + (shown - 1 - i) * step)})`
        }

        const order = i > shown ? i - shown : i + 1
        return `calc(${spine} + ${cq(TAB.pageLeft + TAB.ribbon + TAB.gap + (order - 1) * step)})`
    }

    const zoomItem = zoomIndex === null ? null : PROPOSALS[zoomIndex]

    return (
        <section id="proposal" className="proposal">
            {/* 배경 얼굴 */}
            <div className="pf-face-board">
                <img
                    className="pf-face"
                    src="image/common/leaf-bg.png"
                    alt=""
                    style={{ ...pos(707, -170, 829), height: `${(1243 / H) * 100}%` }}
                />
            </div>

            {/* 배경 곡선 */}
            <SectionLines section="proposal" />

            <motion.div className="pf-board" {...popInView}>
                {/* 타이틀 */}
                <SectionTitle title="PROPOSAL" />

                {/* 화살표 */}
                <button type="button" className="pf-arrow" style={pos(30, 448, 97)} onClick={goPrev} aria-label="이전 시안">
                    <img src="image/proposal/arrows/arrow-prev.png" alt="" />
                </button>
                <button type="button" className="pf-arrow" style={pos(1351, 448, 97)} onClick={goNext} aria-label="다음 시안">
                    <img src="image/proposal/arrows/arrow-next.png" alt="" />
                </button>

                {/* 책 */}
                <div className="pf-wrap" style={pos(146, 228, 1176)}>
                    <HTMLFlipBook
                        ref={bookRef}
                        className="pf-book"
                        style={{}}
                        startPage={0}
                        size="stretch"
                        width={BOOK.pageWidth}
                        height={BOOK.pageHeight}
                        minWidth={BOOK.minWidth}
                        maxWidth={BOOK.maxWidth}
                        minHeight={BOOK.minHeight}
                        maxHeight={BOOK.maxHeight}
                        drawShadow
                        flippingTime={BOOK.flipTime}
                        usePortrait={false} // 좁아져도 한 쪽씩 안 보기 (PC 전용)
                        startZIndex={0}
                        autoSize
                        maxShadowOpacity={BOOK.shadow}
                        showCover={false}
                        mobileScrollSupport={false} // 폰 스크롤 지원 안 함 (PC 전용)
                        clickEventForward
                        useMouseEvents
                        swipeDistance={30}
                        showPageCorners
                        disableFlipByClick
                        renderOnlyPageLengthChange // 넘기는 중에 다시 그리지 않기 (꼬임 방지)
                        onFlip={(e: { data: number }) => {
                            setCurrent(Math.floor(e.data / 2))
                            setTarget(null)
                        }}
                    >
                        {PROPOSALS.flatMap((item, i) => [
                            // 왼쪽: 시안 이미지
                            <Page key={`img-${i}`} className="pf-page--image">
                                <button type="button" className="pf-thumb" onClick={() => openZoom(i, 'image')}>
                                    {item.image && <img src={item.image} alt={`${item.title} 시안`} />}
                                    <svg className="pf-zoom" viewBox="0 0 120 120" aria-hidden="true">
                                        <circle cx="50" cy="50" r="32" />
                                        <line x1="74" y1="74" x2="108" y2="108" />
                                    </svg>
                                    <span className="sr-only">{item.title} 시안 크게 보기</span>
                                </button>
                            </Page>,

                            // 오른쪽: 정보
                            <Page key={`info-${i}`} className="pf-page--info">
                                <p className='pf-category'>{pad(i + 1)}. {item.category}</p>
                                <div className="pf-title-row">
                                    <h3 className="pf-title">{item.title}</h3>
                                    {item.url && (
                                        <a className="pf-site" 
                                            href={item.url} target="_blank" 
                                            rel="noreferrer"
                                            onMouseMove={(e) => e.stopPropagation()}
                                            onMouseDown={(e) => e.stopPropagation()}
                                        >
                                            사이트 바로가기
                                        </a>
                                    )}
                                </div>
                                    <dl className="pf-meta">
                                    <dt>기간</dt>
                                    <dd>{item.period}</dd>
                                    <dt>도구</dt>
                                    <dd>{item.tools}</dd>
                                    <dt>역할</dt>
                                    <dd>{item.role}</dd>
                                </dl>
                                <p className="pf-desc">{item.desc}</p>
                                {item.works && (
                                    <button type='button' className='pf-works' onClick={() => openZoom(i, 'works')}>
                                        전체 작업물 보기 →
                                    </button>
                                )}
                            </Page>,
                        ])}
                    </HTMLFlipBook>

                    {/* 책갈피 (책 바깥에 띄워서 넘기는 동안 같이 이동) */}
                    <div className="pf-marks">
                        {PROPOSALS.map((item, i) => (
                            <button
                                key={item.title + i}
                                type="button"
                                className={`pf-mark ${i === shown ? 'is-current' : ''}`}
                                style={{ left: tabLeft(i), width: cq(TAB.width) }}
                                onClick={() => goTo(i)}
                                aria-label={`${pad(i + 1)}번 시안 보기`}
                            >
                                {/* 단색 띠 */}
                                <span
                                    className="pf-mark-tab"
                                    style={{ background: ribbonOf(i).color, height: cq(TAB.height) }}
                                />
                                {/* 그림 책갈피 */}
                                <motion.img
                                    className="pf-mark-ribbon"
                                    src={ribbonOf(i).image}
                                    alt=""
                                    style={{ top: `-${cq(TAB.height)}`, width: cq(TAB.ribbon) }}
                                    variants={dropRibbon}
                                    initial={false}
                                    animate={i === shown ? 'show' : 'hidden'}
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* 시안 크게 보기 팝업 */}
            <Modal
                open={zoomItem !== null}
                title={zoomItem ? `${pad((zoomIndex ?? 0) + 1)}. ${zoomItem.category} · ${zoomItem.title}` : ''}
                onClose={closeZoom}
            >
                {(zoomKind === 'works' ? zoomItem?.works : zoomItem?.image) ? (
                    <img
                        className="pf-zoom-image"
                        src={zoomKind === 'works' ? zoomItem?.works : zoomItem?.image}
                        alt={`${zoomItem?.title} ${zoomKind === 'works' ? '전체 작업물' : '시안'}`}
                    />
                ) : (
                    <div className="pf-zoom-empty">시안 이미지를 넣어주세요</div>
                )}
            </Modal>
        </section>
    )
}

export default Proposal
