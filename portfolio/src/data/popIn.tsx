import type { Variants } from 'motion/react'

// 섹션 등장 (공통)
export const ENTER = {
    scale: 0.92,   // 처음엔 작게 (1 = 원래 크기)
    y: 50,         // 아래에서 올라오는 거리 (px)
    bounce: 0.25,  // 튕기는 정도
    duration: 0.8, // 걸리는 시간 (초)
    amount: 0.5,   // 섹션이 절반 보이면 시작
    once: false,   // false: 들어올 때마다 매번 / true: 처음 한 번만
}

const popIn: Variants = {
    hidden: { scale: ENTER.scale, y: ENTER.y, opacity: 0 },
    show: {
        scale: 1,
        y: 0,
        opacity: 1,
        transition: { type: 'spring', bounce: ENTER.bounce, duration: ENTER.duration },
    },
}

// motion 요소에 펼쳐 넣기: <motion.div {...popInView}>
export const popInView = {
    variants: popIn,
    initial: 'hidden',
    whileInView: 'show',
    viewport: { once: ENTER.once, amount: ENTER.amount },
}
