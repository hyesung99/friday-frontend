import { useAtom } from 'jotai';
import { Button } from '@/components/atoms/Button';
import { isSuccessModalOpenAtom } from '@/stores/apply';

export const SuccessModal = () => {
  const [isOpen, setIsOpen] = useAtom(isSuccessModalOpenAtom);

  if (!isOpen) return null;

  return (
    <div className="apply-modal-backdrop">
      <div className="apply-modal">
        <h3>신청이 완료되었습니다 🎉</h3>
        <p>이메일로 결제 안내를 보내드릴게요.</p>
        <Button onClick={() => setIsOpen(false)}>확인</Button>
      </div>
    </div>
  );
};
