import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { UserProfile } from "../api/services/userServices";
import { LikeSpace } from "../api/services/eventSpaceService";

export const useLikeSpace = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any
  
// eslint-disable-next-line @typescript-eslint/no-explicit-any
): UseMutationResult<UserProfile, Error, { spaceId: string, data: any }, unknown> => {
  return useMutation({
    mutationFn: ({ spaceId, data }) => LikeSpace(spaceId, data),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error: Error) => {
      options?.onError?.(error);
    }
  });
};
