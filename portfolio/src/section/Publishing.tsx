import { useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { TypeAnimation } from 'react-type-animation'
import SectionTitle from '../components/SectionTitle'
import { PUBLISHING_ITEMS } from '../data/constants'
import { popInView } from '../data/popIn'
import SectionLines from '../components/SectionLines'
import '../css/section/Publishing.css'

// 터미널 글자
const TERMINAL = {
    title: 'Windows PowerShell',
    header: ['Windows PowerShell', 'Copyright (C) Microsoft Corporation. All rights reserved.'],
    prompt: 'PS C:\\portfolio>',
    command: 'ls',
    directory: 'C:\\portfolio\\publishing',
} as const

// 타이핑 연출 (ms)
const TYPE = {
    start: 550, // 화면에 보이고 타이핑 시작까지
    speed: 15,  // 타이핑 속도 (1~99, 클수록 빠름)
    after: 300, // 타이핑 끝나고 결과 나오기까지
} as const // 숫자를 정확한 값으로 고정 (speed 타입 때문에 필요)

const NAME_WIDTH = 19 // Name 칸 너비 (글자 수)

function Publishing() {
    const termRef = useRef<HTMLDivElement>(null)
    const inView = useInView(termRef, { once: true, amount: 0.4 }) // 40% 보이면 시작
    const [typed, setTyped] = useState(false) // 타이핑 끝났는지

    return (
        <section id="publishing" className="publishing">
            {/* 배경 곡선 */}
            <SectionLines section="publishing" />

            <motion.div className="section-pop" {...popInView}>
                {/* 타이틀 */}
                <SectionTitle title="PUBLISHING" />

                <div className="ps-window">
                    {/* 창 위쪽 흰 막대 */}
                    <div className="ps-bar">
                        <svg className="ps-icon" viewBox="0 0 16 16" aria-hidden="true">
                            <rect width="16" height="16" rx="2" fill="#012456" />
                            <path d="M4 4 L8 8 L4 12" fill="none" stroke="#fff" strokeWidth="1.6" />
                            <line x1="8.5" y1="12" x2="12" y2="12" stroke="#fff" strokeWidth="1.6" />
                        </svg>
                        <span className="ps-bar-title">{TERMINAL.title}</span>
                        <span className="ps-bar-btn" aria-hidden="true">—</span>
                        <span className="ps-bar-btn" aria-hidden="true">☐</span>
                        <span className="ps-bar-btn ps-bar-close" aria-hidden="true">✕</span>
                    </div>

                    {/* 터미널 (누르면 타이핑 건너뛰기) */}
                    <div className="ps-term" ref={termRef} onClick={() => setTyped(true)}>
                        {TERMINAL.header.map((line) => (
                            <p key={line}>{line}</p>
                        ))}
                        <br />

                        {/* 명령어 줄 */}
                        <p>
                            {TERMINAL.prompt}{' '}
                            <span className="ps-cmd">
                                {typed ? (
                                    TERMINAL.command
                                ) : inView ? (
                                    <TypeAnimation
                                        sequence={[TYPE.start, TERMINAL.command, TYPE.after, () => setTyped(true)]}
                                        speed={TYPE.speed}
                                        cursor={false}
                                    />
                                ) : null}
                            </span>
                            {!typed && <span className="ps-cursor" />}
                        </p>

                        {/* 결과 (타이핑 끝나면 한 번에) */}
                        {typed && (
                            <>
                                <br />
                                <p>{`    Directory: ${TERMINAL.directory}`}</p>
                                <br />
                                <p className="ps-head">
                                    {'Mode     Date          '}
                                    {'Name'.padEnd(NAME_WIDTH)}
                                    {'Link'}
                                </p>
                                <p className="ps-head">
                                    {'----     ----          '}
                                    {'----'.padEnd(NAME_WIDTH)}
                                    {'----'}
                                </p>

                                {PUBLISHING_ITEMS.map((item) => (
                                    <p key={item.name}>
                                        {`d-----   ${item.date}    `}
                                        {item.name.padEnd(NAME_WIDTH)}
                                        <a className="ps-link ps-link--github" href={item.github} target="_blank" rel="noreferrer">
                                            [GitHub]
                                        </a>
                                        
                                        {item.live && (
                                            <>
                                                {' '}
                                                <a className="ps-link ps-link--live" href={item.live} target="_blank" rel="noreferrer">
                                                    [Live]
                                                </a>
                                            </>
                                        )}
                                    </p>
                                ))}
                                <br />

                                <p>
                                    {TERMINAL.prompt} <span className="ps-cursor" />
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </motion.div>
        </section>
    )
}

export default Publishing
