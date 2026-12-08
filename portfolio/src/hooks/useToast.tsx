import { useCallback, useEffect, useRef, useState } from 'react'
import { POPUP } from '../data/constants'

// 작은 알림을 띄우는 훅
// const toast = useToast()  →  toast.show('Copied!')  →  1.5초 뒤 자동으로 사라짐
export function useToast() {
    const [message, setMessage] = useState<string | null>(null)
    const timer = useRef(0)

    const show = useCallback((text: string) => {
        window.clearTimeout(timer.current)
        setMessage(text)
        timer.current = window.setTimeout(() => setMessage(null), POPUP.toastTime * 1000)
    }, [])

    // 컴포넌트가 사라질 때 타이머 정리
    useEffect(() => () => window.clearTimeout(timer.current), [])

    return { message, show }
}
