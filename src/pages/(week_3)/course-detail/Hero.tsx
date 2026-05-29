import { vars } from '@teamsparta/stack-tokens'

type Props = {
  title: string
  subtitle: string
  isBestSeller: boolean
}

export const Hero = ({ title, subtitle, isBestSeller }: Props) => {
  const wrapStyle = {
    padding: '28px 0 20px',
    borderBottom: '1px solid #f0f0f0',
  }

  return (
    <header style={wrapStyle}>
      <span className={'cd-badge ' + (isBestSeller ? 'cd-badge-on' : '')}>
        {isBestSeller ? 'BEST' : 'NEW'}
      </span>

      <h1
        style={{
          margin: '12px 0 8px',
          fontSize: 26,
          lineHeight: 1.3,
          fontWeight: 800,
          color: vars.text.primary,
        }}
      >
        {title}
      </h1>

      <p style={{ margin: 0, fontSize: 15, color: '#8b8f95' }}>{subtitle}</p>
    </header>
  )
}
