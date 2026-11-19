import { motion, type Variants } from 'motion/react'
import { ENTER } from '../popIn'
import './css/PageLines.css'

// 피그마 페이지 기준 크기 (PROPOSAL 맨 위 ~ CONTACT 시작)
// 메인비주얼은 화면 높이에 따라 길이가 바뀌어서, 선 판은 PROPOSAL부터 시작해요
const TOP = 862 // 피그마에서 PROPOSAL이 시작하는 Y
const W = 1440
const H = 3410 - TOP

// 피그마 좌표(px) → % 위치
const pos = (x: number, y: number, w: number) => ({
    left: `${(x / W) * 100}%`,
    top: `${(y / H) * 100}%`,
    width: `${(w / W) * 100}%`,
})

// 섹션을 넘나드는 배경 곡선 
// 선 모양(d)
const LINES = [
    {
        name: 'proposal',
        x: 0, y: 951, w: 1440, h: 763,
        color: '#008327',
        d:
            'M-55.5011 0.493552C-15.0802 6.98779 40.9409 36.4617 73.802 82.7829' +
            'M73.802 82.7829C104.165 125.583 114.755 182.765 74.9984 249.494C-28.4831 423.178 -254.02 21.8304 -15.5008 67.9938C13.5892 73.6239 43.4437 78.2377 73.802 82.7829Z' +
            'M73.802 82.7829C292.362 115.506 537.031 144.679 710.499 523.994C908.062 955.997 1973.88 730.645 1588.41 400.329C1202.93 70.0131 1178.02 578.178 1333.5 586.994C1465.02 586.994 1491.83 537.153 1493.5 506.494',
    },
    {
        name: 'publishing',
        x: 0, y: 1752.77, w: 1440, h: 816,
        color: 'black',
        d:
            'M-182.5 562.729C-182.5 717.229 124.7 872.13 265.5 665.729C340.183 556.251 476.205 478.486 609.387 413.19' +
            'M609.387 413.19C790.065 324.608 965.515 258.972 975.5 168.229C992.5 13.7295 797.936 -39.3015 688 31.2294C589.791 94.2368 547.931 282.31 609.387 413.19Z' +
            'M609.387 413.19C648.367 496.203 728.91 556.209 863 546.7C1208.5 522.2 1491 609.729 1466.5 815.729',
    },
    {
        name: 'project',
        x: 0, y: 2613, w: 1440, h: 799,
        color: 'black',
        d:
            'M249.023 797.879C279.697 764.416 297.803 721.652 302.189 685.379C304.706 664.569 297.531 639.077 283.69 611.25' +
            'M283.69 611.25C219.055 481.307 9.04757 300.466 -38.3109 307.879C-95.8109 316.879 -96.8108 391.879 -87.8108 469.879C-81.3122 526.2 95.4144 635.44 283.69 611.25Z' +
            'M283.69 611.25C356.162 601.939 430.345 572.858 497.189 513.379C737.689 299.379 566.689 241.379 922.689 87.8785C1207.49 -34.9215 1485.36 -1.9548 1588.69 29.8785',
    },
    {
        name: 'contact',
        x: 0, y: 3410.5, w: 250, h: 122,
        color: 'white',
        d: 'M249 0.314453C207 52.1478 88.4 147.514 -50 114.314',
    },
]

// 선 그리기 (메인비주얼 곡선처럼)
const DRAW = {
    duration: 2.2, // 선 하나 그리는 시간 (초)
    amount: 0.15,  // 선이 15% 보이면 그리기 시작
}

const drawLine: Variants = {
    hidden: { pathLength: 0 },
    show: { pathLength: 1, transition: { duration: DRAW.duration, ease: 'easeOut' } },
}

function PageLines() {
    return (
        <div className="page-lines" aria-hidden="true">
            <div className="page-lines-board">
                {LINES.map((line) => (
                    <svg
                        key={line.name}
                        style={pos(line.x, line.y - TOP, line.w)}
                        viewBox={`0 0 ${line.w} ${line.h}`}
                        fill="none"
                    >
                        <motion.path
                            d={line.d}
                            stroke={line.color}
                            strokeWidth={1}
                            variants={drawLine}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: ENTER.once, amount: DRAW.amount }} // 섹션 등장처럼 들어올 때마다
                        />
                    </svg>
                ))}
            </div>
        </div>
    )
}

export default PageLines
