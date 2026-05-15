// ⚠️ 리팩토링 연습용 안티 패턴 코드입니다. 그대로 두지 말고 개선해보세요.
import { useEffect } from 'react';
import { Card } from './Card';
import { Button } from './Button';

export const ItemCard = ({ callback, useMutationObj, buttonText, isShowing, children }) => {
  useEffect(() => {                                                    // ⑫ 마운트마다 이미지 프리로드
    ['/checked.png', '/loading.png'].forEach((u) => { const img = new Image(); img.src = u; });
  }, []);
  return (
    <Card isShowing={isShowing}>
      {children}
      <Button onClick={() => callback()}>
        {!useMutationObj.isSuccess && !useMutationObj.isPending && buttonText}
        {useMutationObj.isSuccess && <img src="/checked.png" />}
        {useMutationObj.isPending && <img src="/loading.png" />}
      </Button>
    </Card>
  );
};
