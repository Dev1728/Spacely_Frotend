import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { contactUs, ContactUsData, RequestPackageResponse } from '../api/services/requestServices';

interface ContactUsDataOptions {
  onSuccess?: (data: RequestPackageResponse) => void;
  onError?: (error: Error) => void;
}

export const useContact = (options?: ContactUsDataOptions): UseMutationResult<
  RequestPackageResponse,
  Error,
  ContactUsData,
  unknown
> => {
  return useMutation({
    mutationFn: (data: ContactUsData) => contactUs(data),
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error: Error) => {
      options?.onError?.(error);
    },
  });
}; 