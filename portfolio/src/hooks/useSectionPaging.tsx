import { useEffect } from 'react'
import { animate } from 'motion/react'

// 페이지 넘김
const PAGE = {
    bounce: 0.3,   // 넘어갈 때 튕기는 정도
    duration: 0.9, // 넘어가는 시간 (초)
    rest: 150,     // 도착하고 다음 넘김까지 쉬는 시간 (ms)
    gap: 200,      // (트랙패드 미끄러짐 방지)
}

// 멈출 자리: 각 섹션 맨 위 (화면보다 훨씬 긴 섹션은 아래 끝도 한 번 더)
const getStops = () => {
    const vh = window.innerHeight
    const max = document.documentElement.scrollHeight - vh
    const stops = new Set<number>()

    document.querySelectorAll<HTMLElement>('main > section').forEach((section) => {
        const top = section.getBoundingClientRect().top + window.scrollY
        stops.add(Math.round(Math.min(top, max)))
        if (section.offsetHeight > vh * 1.15) { // 조금 긴 건 무시 (자잘하게 한 번 더 멈추지 않게)
            stops.add(Math.round(Math.min(top + section.offsetHeight - vh, max)))
        }
    })

    return [...stops].sort((a, b) => a - b)
}

// 팝업이 열려 있거나 팝업 안이면 넘기지 않기
const isLocked = (e: Event) =>
    document.body.style.overflow === 'hidden' ||
    (e.target instanceof Element && e.target.closest('.popup-backdrop') !== null)

export function useSectionPaging() {
    useEffect(() => {
        let busy = false            // 넘어가는 중인지
        let lastWheel = 0           // 마지막 휠 시간
        let stop: (() => void) | null = null

        // y 위치로 뚀잉 이동
        const goTo = (y: number) => {
            busy = true
            stop?.()
            const controls = animate(window.scrollY, y, {
                type: 'spring',
                bounce: PAGE.bounce,
                duration: PAGE.duration,
                onUpdate: (v) => window.scrollTo({ top: v, behavior: 'instant' }),
                onComplete: () => window.setTimeout(() => (busy = false), PAGE.rest),
            })
            stop = () => controls.stop()
        }

        // 다음(1) / 이전(-1) 자리로
        const step = (dir: 1 | -1) => {
            const stops = getStops()
            const y = window.scrollY
            const target = dir > 0 ? stops.find((s) => s > y + 2) : [...stops].reverse().find((s) => s < y - 2)
            if (target !== undefined) goTo(target)
        }

        // 휠
        const onWheel = (e: WheelEvent) => {
            if (isLocked(e) || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
            e.preventDefault()

            const now = performance.now()
            const isNewGesture = now - lastWheel > PAGE.gap
            lastWheel = now

            if (busy || !isNewGesture || Math.abs(e.deltaY) < 2) return
            step(e.deltaY > 0 ? 1 : -1)
        }

        // 키보드
        const onKey = (e: KeyboardEvent) => {
            if (isLocked(e)) return
            if (e.target instanceof HTMLElement && e.target.closest('input, textarea, button, a')) {
                if (e.key === ' ') return // 버튼 위에서 스페이스는 원래대로 (클릭)
            }
            const down = ['ArrowDown', 'PageDown', ' '].includes(e.key)
            const up = ['ArrowUp', 'PageUp'].includes(e.key)
            if (!down && !up) return
            e.preventDefault()
            if (!busy) step(down ? 1 : -1)
        }

        // #proposal 같은 링크 (메인비주얼 책 메뉴)도 뚀잉 이동
        const onClick = (e: MouseEvent) => {
            const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
            const section = link && document.querySelector<HTMLElement>(link.getAttribute('href') ?? '')
            if (!section) return
            e.preventDefault()
            const max = document.documentElement.scrollHeight - window.innerHeight
            goTo(Math.min(section.getBoundingClientRect().top + window.scrollY, max))
        }

        window.addEventListener('wheel', onWheel, { passive: false })
        window.addEventListener('keydown', onKey)
        document.addEventListener('click', onClick)

        return () => {
            stop?.()
            window.removeEventListener('wheel', onWheel)
            window.removeEventListener('keydown', onKey)
            document.removeEventListener('click', onClick)
        }
    }, [])
}
