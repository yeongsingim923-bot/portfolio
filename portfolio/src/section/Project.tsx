import { useState } from 'react'
import { LayoutGroup, motion, type Variants } from 'motion/react'
import SectionTitle from '../components/SectionTitle'
import { Toast } from '../components/Popup'
import { useToast } from '../hooks/useToast'
import { PROJECTS, TEXT, type ProjectItem } from '../data/constants'
import { popInView } from '../data/popIn'
import SectionLines from '../components/SectionLines'
import '../css/section/Project.css'

// 책마다 왼쪽 들여쓰기 (삐뚤게 쌓인 느낌)
const INDENTS = ['0%', '6%', '2%', '0%', '4%']

// 연출 (초)
const T = {
    open: 0.5,  // 펼치고 접히는 시간
    shake: 0.45, // 빈 책 흔들리는 시간
}

//책 (접힌 책 마우스 올림 / 빈 책 흔들림)
const moveBook: Variants = {
    still: { x: 0 },
    hover: { x: 14 },
    shake: { x: [0, -10, 10, -7, 7, -3, 0], transition: { duration: T.shake } },
}

//펼친 책 내용
const fadeOpen: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { delay: T.open * 0.5 } },
}

// 1 → 01
const pad = (n: number) => String(n).padStart(2, '0')

function Project() {
    const [openIndex, setOpenIndex] = useState(0)                 // 펼쳐진 책
    const [shake, setShake] = useState({ index: -1, count: 0 }) // 흔들 책 + 다시 흔들기용 숫자
    const toast = useToast()

    const onBookClick = (item: ProjectItem, i: number) => {
        // 빈 책: 흔들고 알림
        if (item.comingSoon) {
            setShake((prev) => ({ index: i, count: prev.count + 1 }))
            toast.show(TEXT.comingSoon)
            return
        }
        setOpenIndex(i)
    }

    return (
        <section id="project" className="project">
            {/* 배경 곡선 */}
            <SectionLines section="project" />

            {/* 팟! 등장 */}
            <motion.div className="section-pop" {...popInView}>
                {/* 타이틀 */}
                <SectionTitle title="PROJECT" />

                {/* 책 더미 */}
                <LayoutGroup>
                    <div className="pj-stack">
                        {PROJECTS.map((item, i) => {
                            const isOpen = i === openIndex && !item.comingSoon
                            const isShaking = shake.index === i

                            return (
                                <motion.div
                                    key={isShaking ? `${i}-${shake.count}` : i} // 숫자가 바뀌면 다시 흔들림
                                    layout
                                    className={`pj-book pj-book--${item.color} ${isOpen ? 'is-open' : ''} ${item.comingSoon ? 'is-soon' : ''}`}
                                    style={{ marginLeft: INDENTS[i % INDENTS.length] }}
                                    variants={moveBook}
                                    initial={isShaking ? 'still' : false}
                                    animate={isShaking ? 'shake' : 'still'}
                                    whileHover={isOpen ? undefined : 'hover'}
                                    transition={{ layout: { duration: T.open, ease: [0.22, 1, 0.36, 1] } }}
                                >
                                    {isOpen ? (
                                        // 펼친 책
                                        <motion.div className="pj-open" variants={fadeOpen} initial="hidden" animate="show">
                                            <div className="pj-text">
                                                <p className="pj-num">PROJECT {pad(i + 1)}</p>
                                                <h3 className="pj-name">{item.name}</h3>
                                                <p className="pj-desc">{item.desc}</p>
                                                {item.url && (
                                                    <a className="pj-button" href={item.url} target="_blank" rel="noreferrer">
                                                        사이트 열기
                                                    </a>
                                                )}
                                            </div>
                                            <div className="pj-image">
                                                {item.image && <img src={item.image} alt={`${item.name} 화면`} />}
                                            </div>
                                        </motion.div>
                                    ) : (
                                        // 접힌 책 (한 줄)
                                        <button
                                            type="button"
                                            className="pj-row"
                                            onClick={() => onBookClick(item, i)}
                                            aria-label={item.comingSoon ? `${pad(i + 1)}번 준비 중` : `${item.name} 펼치기`}
                                        >
                                            <span className="pj-num">PROJECT {pad(i + 1)}</span>
                                            <span className="pj-name">{item.name}</span>
                                            <span className="pj-desc">{item.desc}</span>
                                        </button>
                                    )}
                                </motion.div>
                            )
                        })}
                    </div>
                </LayoutGroup>
            </motion.div>

            {/* 알림 */}
            <Toast message={toast.message} />
        </section>
    )
}

export default Project
