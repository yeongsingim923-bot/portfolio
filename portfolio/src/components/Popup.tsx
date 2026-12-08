import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import { POPUP } from '../data/constants'
import '../css/components/Popup.css'

// 열고 닫는 속도
const FADE = { duration: POPUP.duration }
const POP = { duration: POPUP.duration, ease: [0.22, 1, 0.36, 1] as const }

//뒤 배경
const fadeBackdrop: Variants = {
    hidden: { opacity: 0, transition: FADE },
    show: { opacity: 1, transition: FADE },
}

//팝업 카드
const popCard: Variants = {
    hidden: { opacity: 0, scale: POPUP.fromScale, transition: POP },
    show: { opacity: 1, scale: 1, transition: POP },
}

//알림
const popToast: Variants = {
    hidden: { opacity: 0, y: 16, x: '-50%', scale: POPUP.fromScale, transition: FADE },
    show: { opacity: 1, y: 0, x: '-50%', scale: 1, transition: FADE },
}

//  큰 팝업 
// <Modal open={열림} title="제목" onClose={닫기}>내용</Modal>
// X 버튼 / 바깥 클릭 / ESC 로 닫힘, 열려 있는 동안 뒤 스크롤 막기
type ModalProps = {
    open: boolean
    title: string
    onClose: () => void
    children: ReactNode
}

export function Modal({ open, title, onClose, children }: ModalProps) {
    useEffect(() => {
        if (!open) return

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        const prevOverflow = document.body.style.overflow

        window.addEventListener('keydown', onKey)
        document.body.style.overflow = 'hidden'

        return () => {
            window.removeEventListener('keydown', onKey)
            document.body.style.overflow = prevOverflow
        }
    }, [open, onClose])

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="popup-backdrop"
                    onClick={onClose}
                    variants={fadeBackdrop}
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                >
                    <motion.div
                        className="popup-card"
                        role="dialog"
                        aria-modal="true"
                        aria-label={title}
                        onClick={(e) => e.stopPropagation()} // 카드 안을 눌러도 안 닫히게
                        variants={popCard}
                    >
                        <div className="popup-top">
                            <p className="popup-title">{title}</p>
                            <button type="button" className="popup-close" onClick={onClose} aria-label="닫기">
                                <img src="image/common/close.png" alt="" />
                            </button>
                        </div>
                        <div className="popup-body">{children}</div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

//  작은 알림 (useToast와 같이)
// <Toast message={toast.message} />
export function Toast({ message }: { message: string | null }) {
    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    key={message}
                    className="toast"
                    role="status"
                    variants={popToast}
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                >
                    {message}
                </motion.div>
            )}
        </AnimatePresence>
    )
}
