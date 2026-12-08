import { useRef, useState } from 'react'
import { motion, useInView, type Variants } from 'motion/react'
import SectionTitle from '../components/SectionTitle'
import { Toast } from '../components/Popup'
import { useToast } from '../hooks/useToast'
import { CONTACT_INFO, TEXT } from '../data/constants'
import { popInView } from '../data/popIn'
import SectionLines from '../components/SectionLines'
import '../css/section/Contact.css'

// 마지막 장면 (곡선 + 창문 빛줄기까지)
const W = 1440
const H = 440

// 피그마 좌표(px) → % 위치
const pos = (x: number, y: number, w: number) => ({
    left: `${(x / W) * 100}%`,
    top: `${(y / H) * 100}%`,
    width: `${(w / W) * 100}%`,
})

// 곡선 
const LINE_PATH =
    'M-0.5 337.425 C48.0801 286.846 112.2 248.708 183.763 220.961 ' +
    'C504.042 96.7788 973.403 180.719 866 288.911 ' +
    'C799.348 356.052 429.564 390.652 183.763 220.961 ' +
    'C178.79 217.528 173.868 214.011 169 210.409 ' +
    'C-76.4771 28.7797 873 -136.4 1302 91.9036 ' + // 오른쪽 위 꺾임 부드럽게
    'C1443 166.903 1281 269.908 1163.5 249.408'

// 창문 
const WINDOW = pos(1005, 106, 344)

// 연출 (초)
const T = {
    draw: 4,      // 선이 창문까지 그려지는 시간 → 다 그려지면 불 꺼짐
    flicker: 0.9, // 깜빡깜빡 → 툭
    dim: 0.8,     // 방이 어두워지는 시간
    thanks: 1.1,  // 불 꺼지고 문구 나올 때까지
}

//선 그리기 (장면이 보이면 그리고, 벗어나면 되감기)
const drawToWindow: Variants = {
    hidden: { pathLength: 0, transition: { duration: 0.3 } },
    show: { pathLength: 1, transition: { delay: 0.3, duration: T.draw, ease: 'easeInOut' } },
}

//창문 불
const windowLight: Variants = {
    on: { opacity: 1, transition: { duration: 0.3 } },
    off: {
        opacity: [1, 0.2, 1, 0.1, 0.8, 0],
        transition: { duration: T.flicker, times: [0, 0.15, 0.3, 0.5, 0.7, 1] },
    },
}

//방 어두워짐
const dimRoom: Variants = {
    on: { opacity: 0, transition: { duration: 0.3 } },
    off: { opacity: 1, transition: { delay: T.flicker * 0.8, duration: T.dim } },
}

//Thank you 문구
const showThanks: Variants = {
    on: { opacity: 0, y: 10, transition: { duration: 0.2 } },
    off: { opacity: 1, y: 0, transition: { delay: T.thanks, duration: 0.8 } },
}

function Contact() {
    const toast = useToast()
    const [lightOff, setLightOff] = useState(false) // 불 꺼졌는지

    // 마지막 장면이 화면에 들어왔는지 (절반 보이면)
    const sceneRef = useRef<HTMLDivElement>(null)
    const sceneInView = useInView(sceneRef, { amount: 0.5 })

    // 이메일 복사 (막힌 브라우저면 메일 쓰기로)
    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_INFO.email)
        } catch {
            window.location.href = `mailto:${CONTACT_INFO.email}`
            return
        }
        toast.show(TEXT.copied)
    }

    const state = lightOff ? 'off' : 'on'

    return (
        <section id="contact" className="contact">
            {/* 배경 곡선 */}
            <SectionLines section="contact" />

            {/* 팟! 등장 */}
            <motion.div className="section-pop" {...popInView}>
                {/* 타이틀 */}
                <SectionTitle title="CONTACT" />

                {/* 연락처 */}
                <ul className="ct-list">
                    <li>
                        <span className="ct-label">EMAIL</span>
                        <button type="button" className="ct-value" onClick={copyEmail}>
                            {CONTACT_INFO.email}
                        </button>
                    </li>

                    <li>
                        <span className="ct-label">GITHUB</span>
                        <a className="ct-value" href={CONTACT_INFO.github} target="_blank" rel="noreferrer">
                            {CONTACT_INFO.githubLabel}
                        </a>
                    </li>

                    <li>
                        <span className="ct-label">RESUME</span>
                        <span className='ct-actions'>
                            <a className="ct-value" href={CONTACT_INFO.resume} target="_blank" rel="noreferrer">
                                {CONTACT_INFO.resumeLabel}
                            </a>

                            <a className="ct-download" href={CONTACT_INFO.resume} download={CONTACT_INFO.resumeFile}>
                                다운로드 ↓
                            </a>
                        </span>                        
                    </li>
                </ul>
            </motion.div>

            {/* 불 꺼지면 방이 살짝 어두워짐 */}
            <motion.div className="ct-dim" variants={dimRoom} initial={false} animate={state} />

            {/* 마지막 장면: 곡선이 창문에 닿으면 불이 꺼짐 */}
            {/* 장면을 벗어나면 불 다시 켜기 (다시 들어오면 선부터 다시) */}
            <motion.div
                className="ct-scene"
                ref={sceneRef}
                viewport={{ amount: 0.5 }}
                onViewportLeave={() => setLightOff(false)}
            >
                <motion.p className="ct-thanks" variants={showThanks} initial="on" animate={state}>
                    {TEXT.thanks}
                </motion.p>

                {/* 창문 */}
                <div className="ct-window" style={WINDOW}>
                    <img src="image/common/windows/window-line.svg" alt="" />
                    <motion.img src="image/common/windows/window-light.svg" alt="" variants={windowLight} initial={false} animate={state} />
                    <motion.img src="image/common/windows/window-color.svg" alt="" variants={windowLight} initial={false} animate={state} />

                    {/* 창문 누르면 불 켜기/끄기 (창문 모양 자리만) */}
                    <button
                        type="button"
                        className="ct-window-hit"
                        onClick={() => setLightOff((off) => !off)}
                        aria-label={lightOff ? '불 켜기' : '불 끄기'}
                    />
                </div>

                {/* 곡선 */}
                <svg className="ct-line" viewBox={`0 0 ${W} ${H}`} fill="none" aria-hidden="true">
                    {/* 선 시작점(왼쪽 아래)만 스르르 흐리게 - 판 밖으로 나간 선은 안 잘리게 svg 안에서 */}
                    <defs>
                        <radialGradient id="ct-fade" gradientUnits="userSpaceOnUse" cx="-0.5" cy="337.4" r="70">
                            <stop offset="0" stopColor="black" />
                            <stop offset="1" stopColor="white" />
                        </radialGradient>
                        <mask id="ct-line-fade" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2500" height="1500">
                            <rect x="-500" y="-500" width="2500" height="1500" fill="url(#ct-fade)" />
                        </mask>
                    </defs>
                    <motion.path
                        mask="url(#ct-line-fade)"
                        d={LINE_PATH}
                        stroke="white"
                        strokeWidth={1}
                        variants={drawToWindow}
                        initial="hidden"
                        animate={sceneInView ? 'show' : 'hidden'}
                        onAnimationComplete={(name) => name === 'show' && setLightOff(true)} // 선이 창문에 닿으면 불 끄기
                    />
                </svg>
            </motion.div>

            {/* 알림 */}
            <Toast message={toast.message} />
        </section>
    )
}

export default Contact
