import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { updateUserProfile, UpdateProfileData, UserProfile } from '../api/services/userServices';

interface UseUpdateProfileOptions {
  onSuccess?: (data: UserProfile) => void;
  onError?: (error: Error) => void;
}

export const useUpdateProfile = (options?: UseUpdateProfileOptions): UseMutationResult<
  UserProfile,
  Error,
  { userId: string; data: UpdateProfileData },
  unknown
> => {
  return useMutation({
    mutationFn: ({ userId, data }) => updateUserProfile(userId, data),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error: Error) => {
      options?.onError?.(error);
    },
  });
}; 