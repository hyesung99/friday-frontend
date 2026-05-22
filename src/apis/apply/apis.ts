import type { ApplyRequest } from "./requests";
import type { ApplyResponse } from "./responses";

export const postApply = (request: ApplyRequest): Promise<ApplyResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.85) {
        resolve({ orderId: `ORD-${request.courseId}-${Date.now()}` });
      } else {
        reject(new Error("일시적인 오류가 발생했어요. 다시 시도해주세요."));
      }
    }, 800);
  });
};
