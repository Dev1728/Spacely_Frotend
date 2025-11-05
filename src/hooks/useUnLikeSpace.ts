import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { UserProfile } from "../api/services/userServices";
import {  unLikeSpace } from "../api/services/eventSpaceService";

export const useUnLikeSpace = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any
): UseMutationResult<UserProfile, Error, { spaceId: string }, unknown> => {
  return useMutation({
    mutationFn: ({ spaceId }) => unLikeSpace(spaceId),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error: Error) => {
      options?.onError?.(error);
    }
  });
};
