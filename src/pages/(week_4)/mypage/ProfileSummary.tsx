type Props = {
  name?: string
  point?: number
  couponCount?: number
  voucherCount?: number
}

export const ProfileSummary = ({
  name,
  point,
  couponCount,
  voucherCount,
}: Props) => {
  return (
    <section className="mp-card mp-profile">
      <div className="mp-profile-name">{name ?? '···'}님</div>
      <div className="mp-profile-stats">
        <div>
          <span>{(point ?? 0).toLocaleString()}</span>
          포인트
        </div>
        <div>
          <span>{couponCount ?? 0}</span>
          쿠폰
        </div>
        <div>
          <span>{voucherCount ?? 0}</span>
          수강권
        </div>
      </div>
    </section>
  )
}
