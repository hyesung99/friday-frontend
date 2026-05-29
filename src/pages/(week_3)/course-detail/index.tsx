import { useState } from 'react'
import { PrimaryCtaButton, SecondaryCtaButton } from './styles'
import { Hero } from './Hero'
import { PriceCard } from './PriceCard'
import { Curriculum } from './Curriculum'
import './course-detail.css'

const COURSE = {
  title: '왕초보를 위한 웹개발 종합반',
  subtitle: '5주 만에 나만의 웹 서비스를 완성하는 실전 코스',
  price: 297000,
  discountRate: 40,
  isBestSeller: true,
  lectures: [
    { title: 'OT & 개발 환경 세팅', duration: '32분', isFree: true },
    { title: 'HTML/CSS 로 화면 만들기', duration: '1시간 12분', isFree: true },
    { title: 'JavaScript 기초 문법', duration: '1시간 40분', isFree: false },
    { title: '서버 만들기 (Flask)', duration: '2시간 5분', isFree: false },
    { title: '내 서비스 배포하기', duration: '54분', isFree: false },
  ],
}

export const CourseDetailPage = () => {
  const [wished, setWished] = useState(false)

  const handleApply = () => {
    alert('신청 페이지로 이동합니다')
  }

  return (
    <div className="cd-page">
      <Hero
        title={COURSE.title}
        subtitle={COURSE.subtitle}
        isBestSeller={COURSE.isBestSeller}
      />

      <Curriculum lectures={COURSE.lectures} />

      <PriceCard
        price={COURSE.price}
        discountRate={COURSE.discountRate}
        onApply={handleApply}
      />

      <div
        style={{
          display: 'flex',
          gap: 8,
          marginTop: 16,
          paddingTop: 16,
          borderTop: '1px solid #f0f0f0',
        }}
      >
        <SecondaryCtaButton
          type="button"
          onClick={() => setWished((v) => !v)}
          style={{
            flex: '0 0 96px',
            background: wished ? '#fff5f6' : '#ffffff',
            color: wished ? '#e8344e' : '#8b8f95',
            borderColor: wished ? '#e8344e' : '#d9d9d9',
          }}
        >
          {wished ? '♥ 찜' : '♡ 찜'}
        </SecondaryCtaButton>

        <PrimaryCtaButton type="button" onClick={handleApply} style={{ flex: 1 }}>
          수강 신청하기
        </PrimaryCtaButton>
      </div>
    </div>
  )
}
