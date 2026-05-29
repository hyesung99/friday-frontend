import { Button } from '@teamsparta/stack-button'
import { css } from '@emotion/css'
import { BigCtaButton } from './styles'

type Props = {
  price: number
  discountRate: number
  onApply: () => void
}

const overrideButton = css`
  background: #e8344e !important;
  border-radius: 999px !important;
  height: 52px !important;
  font-size: 16px !important;
`

export const PriceCard = ({ price, discountRate, onApply }: Props) => {
  const discounted = Math.round((price * (100 - discountRate)) / 100)

  return (
    <section
      className="cd-card"
      style={{
        marginTop: 24,
        border: '1px solid #ececec',
        borderRadius: 12,
        padding: 16,
      }}
    >
      <div className="cd-card-body">
        <div className="cd-row" style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ color: '#e8344e', fontSize: 20, fontWeight: 800 }}>
            {discountRate}%
          </span>
          <span style={{ textDecoration: 'line-through' }}>
            {price.toLocaleString()}원
          </span>
        </div>

        <div style={{ fontSize: 28, fontWeight: 800, margin: '4px 0 16px' }}>
          {discounted.toLocaleString()}원
        </div>

        <Button
          colorScheme="primary"
          fullWidth
          className={overrideButton}
          style={{ marginBottom: 8 }}
          onClick={onApply}
        >
          지금 신청하기
        </Button>

        <BigCtaButton type="button" onClick={onApply}>
          무료 상담 신청
        </BigCtaButton>
      </div>
    </section>
  )
}
