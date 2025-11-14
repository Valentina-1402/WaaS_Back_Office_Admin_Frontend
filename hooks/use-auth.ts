"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { useAuthStore } from "@/lib/auth";
import { useToast } from "./use-toast";
import routesPath from "@/utils/routes";
import { toast } from "sonner";
import { parseApiError } from "@/utils/helpers";
const {
  OTP_VERIFICATION_ROUTE,
  WELCOME_PAGE,
  DASHBOARD_ROUTE,
  ORGANIZATIONS_ROUTE,
} = routesPath;

export function useAuth() {
  const router = useRouter();
  const { setAccessToken, setRefreshToken, setUser, setTempData } =
    useAuthStore();

  const loginMutation = useMutation({
    mutationFn: apiClient.auth.login,
    onSuccess: (response) => {
      setTempData(response.data);
      router.push(OTP_VERIFICATION_ROUTE);
    },
    onError: (error: any) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  const verifyOtpMutation = useMutation({
    mutationFn: (data: { mfaCode: string }) => {
      return apiClient.auth.verifyOtp(data);
    },

    onSuccess: (data) => {
      setAccessToken(data.data.accessToken);
      setRefreshToken(data.data.refreshToken);
      setUser(data.user);
      setTempData(null);
      router.push(DASHBOARD_ROUTE);
      // router.push(ORGANIZATIONS_ROUTE);
    },
    onError: (error: any) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: (data: { email: string }) => {
      return apiClient.auth.forgotPassowrd(data);
    },

    onSuccess: (data) => {
      data.messages.forEach((data: string) => toast.success(data));
    },
    onError: (error: any) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: (data: { code: string | null; newPassword: string | null }) => {
      return apiClient.auth.resetPassowrd(data);
    },

    onSuccess: (data) => {
      data.messages.forEach((data: string) => toast.success(data));
    },
    onError: (error: any) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  return {
    login: loginMutation.mutate,
    verifyOtp: verifyOtpMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isVerifying: verifyOtpMutation.isPending,
    forgotPassword: forgotPasswordMutation.mutate,
    isSuccessForgot: forgotPasswordMutation.isSuccess,
    isLoadingForgot: forgotPasswordMutation.isPending,
    resetPassword: resetPasswordMutation.mutate,
    isSuccessResetPassword: resetPasswordMutation.isSuccess,
    isLoadingResetPassword: resetPasswordMutation.isPending,
    isErrorLogin: loginMutation.isError,
    isErrorVerifyOtp: verifyOtpMutation.isError,
  };
}

export function useGetLoggedInUser() {
  const {
    data,
    isLoading: isLoadingUser,
    error: userError,
    refetch: refetchUser,
  } = useQuery({
    queryKey: ["users", "me"],
    queryFn: () => apiClient.auth.getLoggedInUser(),
  });

  // Handle errors
  if (userError) {
    toast.error("Failed to fetch organizations.");
  }

  return {
    user: data || [],
    isLoading: isLoadingUser,
    error: userError,
    refetch: () => {
      refetchUser();
    },
  };
}
