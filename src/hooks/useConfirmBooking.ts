import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { confirmBooking, UpdateProfileData, UserProfile } from '../api/services/userServices';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useConfirmBooking = (options?: any): UseMutationResult<
  UserProfile,
  Error,
  { spaceId: string; data: UpdateProfileData },
  unknown
> => {
  return useMutation({
    mutationFn: ({ spaceId, data }) => confirmBooking(spaceId, data),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error: Error) => {
      options?.onError?.(error);
    },
  });
}; 