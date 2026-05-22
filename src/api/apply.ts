export type ApplyRequest = {
  courseId: string;
  name: string;
  phone: string;
  agreeService: boolean;
  agreePrivacy: boolean;
  agreeMarketing: boolean;
};

export type ApplyResponse = {
  orderId: string;
};

export const postApply = (data: ApplyRequest): Promise<ApplyResponse> => {
  console.log('[mock postApply]', data);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.85) {
        resolve({ orderId: `ORD-${Date.now()}` });
      } else {
        reject(new Error('일시적인 오류가 발생했어요. 다시 시도해주세요.'));
      }
    }, 800);
  });
};
