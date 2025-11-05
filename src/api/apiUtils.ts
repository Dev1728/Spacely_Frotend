import { AxiosError } from 'axios';

export interface ApiResponse<T = unknown> {
  data: T;
  message: string;
  success: boolean;
}

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
  status?: number;
}

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    const response = error.response?.data as ApiErrorResponse | undefined;
    
    if (response?.message) {
      return response.message;
    }
    
    if (response?.errors) {
      const firstErrorKey = Object.keys(response.errors)[0];
      if (firstErrorKey && response.errors[firstErrorKey]?.length) {
        return response.errors[firstErrorKey][0];
      }
    }
    
    if (error.message === 'Network Error') {
      return 'Unable to connect to the server. Please check your internet connection.';
    }
    
    if (error.code === 'ECONNABORTED') {
      return 'Request timed out. Please try again.';
    }

    return error.message || 'An unexpected error occurred';
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred';
};
export const handleApiRequest = async <T>(
  requestFn: () => Promise<T>,
  options: {
    onSuccess?: (data: T) => void;
    onError?: (error: Error) => void;
  } = {}
): Promise<{ data: T | null; error: Error | null }> => {
  try {
    const data = await requestFn();
    if (options.onSuccess) {
      options.onSuccess(data);
    }
    return { data, error: null };
  } catch (err) {
    const error = err instanceof Error ? err : new Error(getErrorMessage(err));
    if (options.onError) {
      options.onError(error);
    }
    return { data: null, error };
  }
}; 