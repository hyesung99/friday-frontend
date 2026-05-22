import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import { postApply } from "@/apis/apply/apis";
import type { ApplyRequest } from "@/apis/apply/requests";
import type { ApplyResponse } from "@/apis/apply/responses";

export const usePostApplyMutation = (
  options?: UseMutationOptions<ApplyResponse, Error, ApplyRequest>,
) => {
  return useMutation({
    mutationFn: postApply,
    ...options,
  });
};
