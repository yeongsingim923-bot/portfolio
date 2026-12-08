import '../css/components/SectionTitle.css'

// 섹션 제목 + 아래 가로줄
function SectionTitle({ title }: { title: string }) {
    return (
        <div className="section-title">
            <h2>{title}</h2>
        </div>
    )
}

export default SectionTitle
