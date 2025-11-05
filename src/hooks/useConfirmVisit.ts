import { useMutation, UseMutationResult } from '@tanstack/react-query';
import {  confirmVisit,  UserProfile } from '../api/services/userServices';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useConfirmVisit = (options?: any): UseMutationResult<
  UserProfile,
  Error,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  { spaceId: string; data: any },
  unknown
> => {
  return useMutation({
    mutationFn: ({ spaceId, data }) => confirmVisit(spaceId, data),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error: Error) => {
      options?.onError?.(error);
    },
  });
}; 