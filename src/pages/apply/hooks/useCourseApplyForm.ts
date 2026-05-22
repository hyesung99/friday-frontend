import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { applyQueryKeys } from '../_data/apply.queries';
import { usePostApplyMutation } from '../_data/apply.mutations';
import { DEFAULT_APPLY_FORM_VALUES } from '../constants';
import { applyFormSchema } from '../schema';
import type { ApplyForm } from '../types';

export const useCourseApplyForm = () => {
  const queryClient = useQueryClient();
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const formMethods = useForm<ApplyForm>({
    resolver: zodResolver(applyFormSchema),
    mode: 'all',
    defaultValues: DEFAULT_APPLY_FORM_VALUES,
  });

  const apply = usePostApplyMutation({
    onSuccess: () => {
      setIsSuccessModalOpen(true);
      void queryClient.invalidateQueries({ queryKey: applyQueryKeys.userOrders });
      // analytics.track('apply_success');
    },
    onError: (error: Error) => {
      alert(error.message);
    },
  });

  const onSubmit = (data: ApplyForm) => {
    apply.mutate(data);
  };

  return {
    formMethods,
    handleApplySubmit: formMethods.handleSubmit(onSubmit),
    isApplying: apply.isPending,
    isSuccessModalOpen,
    closeSuccessModal: () => setIsSuccessModalOpen(false),
  };
};
