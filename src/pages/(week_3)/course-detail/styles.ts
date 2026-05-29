import styled from '@emotion/styled'

export const PrimaryCtaButton = styled.button`
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 8px;
  background: #e8344e;
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #d12c43;
  }

  @media (max-width: 360px) {
    height: 48px;
    font-size: 15px;
  }
`

export const SecondaryCtaButton = styled.button`
  width: 100%;
  height: 52px;
  border: 1px solid #e8344e;
  border-radius: 8px;
  background: #ffffff;
  color: #e8344e;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #fff5f6;
  }

  @media (max-width: 360px) {
    height: 48px;
    font-size: 15px;
  }
`

export const BigCtaButton = styled.button`
  width: 100%;
  height: 60px;
  border: none;
  border-radius: 8px;
  background: #e8344e;
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #d12c43;
  }

  @media (max-width: 360px) {
    height: 54px;
    font-size: 16px;
  }
`
