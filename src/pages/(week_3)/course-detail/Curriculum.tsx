import { css } from '@emotion/css'

type Lecture = {
  title: string
  duration: string
  isFree: boolean
}

const rowClass = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid #f0f0f0;
`

const titleClass = css`
  font-size: 15px;
  color: #141617;
`

export const Curriculum = ({ lectures }: { lectures: Lecture[] }) => {
  return (
    <section style={{ marginTop: 28 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>커리큘럼</h2>

      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {lectures.map((lec, i) => (
          <li key={i} className={rowClass} style={{ gap: 12 }}>
            <span className={titleClass}>
              {i + 1}. {lec.title}
            </span>

            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {lec.isFree && (
                <span
                  style={{
                    background: '#e6f7ee',
                    color: '#1aa260',
                    fontSize: 11,
                    fontWeight: 700,
                    borderRadius: 4,
                    padding: '2px 6px',
                  }}
                >
                  무료
                </span>
              )}
              <span style={{ fontSize: 13, color: '#8b8f95' }}>{lec.duration}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
