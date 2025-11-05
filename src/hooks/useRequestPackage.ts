import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { createRequestPackage, RequestPackageData, RequestPackageResponse } from '../api/services/requestServices';

interface UseRequestPackageOptions {
  onSuccess?: (data: RequestPackageResponse) => void;
  onError?: (error: Error) => void;
}

export const useRequestPackage = (options?: UseRequestPackageOptions): UseMutationResult<
  RequestPackageResponse,
  Error,
  RequestPackageData,
  unknown
> => {
  return useMutation({
    mutationFn: (data: RequestPackageData) => createRequestPackage(data),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error: Error) => {
      options?.onError?.(error);
    },
  });
}; 