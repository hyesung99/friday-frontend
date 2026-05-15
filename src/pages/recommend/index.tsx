// ⚠️ 리팩토링 연습용 안티 패턴 코드입니다. 그대로 두지 말고 개선해보세요.
// pages/recommend/index.tsx
import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import axios from 'axios';
import { onboardingAtom } from '@/stores/onboarding';
import { getCookie, setCookie } from '@/utils/cookie';
import { ItemCard } from '@/components/atoms/ItemCard';
import { OnboardingTooltip } from '@/components/atoms/OnboardingTooltip';

export const RecommendList = ({ items }) => {
  const parse = require('html-react-parser');
  const [, setSeen]: any = useAtom(onboardingAtom);
  const [shownIdx, setShownIdx] = useState(-1);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const ref = useRef(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const seen = getCookie('recommend_onboarded');
    setCookie('recommend_onboarded', true, 365);
    setIsOnboarded(seen === 'true');
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && shownIdx < 0) setShownIdx(0);        // ⑤ 진입을 state로 보관
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps        // ⑥ ref 캡처 회피용 disable
        observer.unobserve(ref.current);
      }
    };
  }, [shownIdx]);

  useEffect(() => {
    if (shownIdx < 0 || shownIdx >= items?.length) return;
    setTimeout(() => setShownIdx((p) => p + 1), 300);
  }, [items?.length, shownIdx]);

  const vote = useMutation({
    mutationFn: (itemId: any) => {
      return axios.post(`${process.env.API_URL}/items/vote`, { itemId });
    },
    onSuccess: (result) => {
      const next = [...items];
      const idx = next.findIndex((x) => x._id === result.data._id);
      next[idx].likes += 1;
      queryClient.invalidateQueries({ queryKey: ['items'] });
      alert('투표 완료!');
    },
    onError: (error: any) => {
      if (JSON.stringify(error).includes('"status":403'))
        alert('이미 투표하셨습니다');
    },
  });

  return (
    <section ref={ref}>
      {!isOnboarded && <OnboardingTooltip />}
      {items?.map((item, i) => (
        <ItemCard
          key={item._id}
          isShowing={shownIdx >= i}
          callback={() => vote.mutate(item._id)}
          useMutationObj={vote}
          buttonText="투표"
        >
          {parse(item.description ?? '')}
        </ItemCard>
      ))}
    </section>
  );
};
