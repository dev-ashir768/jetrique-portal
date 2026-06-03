"use client";

import {
  MUTATION_KEYS,
  PROTECTED_ROUTES,
  PUBLIC_ROUTES,
  STORAGE_KEYS,
} from "@/lib/constants";
import {
  ForgotPasswordFormValues,
  LoginFormValues,
  RegisterFormValues,
  ResetPasswordFormValues,
} from "@/schema/auth.schema";
import { AuthServices } from "@/services/auth.services";
// import { useAuthStore } from "@/store/auth.store";
import { LoginDataType } from "@/types/auth.types";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { APIResponse } from "@/types/common.types";
import { useAuthStore } from "@/store/auth.store";

export const AuthMutations = {
  useLogin: () => {
    // const setAuth = useAuthStore((state) => state.setAuth);
    const router = useRouter();

    return useMutation<
      APIResponse<LoginDataType>,
      AxiosError<APIResponse<LoginDataType>>,
      LoginFormValues
    >({
      mutationKey: [MUTATION_KEYS.LOGIN],
      mutationFn: (data: LoginFormValues) => AuthServices.login(data),
      onSuccess: (response) => {
        const loginData = response.data;
        // Set cookies for middleware access using js-cookie
        Cookies.set(STORAGE_KEYS.TOKEN, loginData.accessToken, {
          expires: 1 / 24, // 60 minutes (1 hour)
          path: "/",
          sameSite: "lax",
        });
        Cookies.set(STORAGE_KEYS.REFRESH_TOKEN, loginData.refreshToken, {
          expires: 7, // 7 days
          path: "/",
          sameSite: "lax",
        });

        toast.success(response.message);
        router.push(PROTECTED_ROUTES.DASHBOARD.HOME);
      },
      onError: (error) => {
        const errorResponse = error.response?.data?.message;
        toast.error(errorResponse);
      },
    });
  },

  useRegister: () => {
    const router = useRouter();
    return useMutation<
      APIResponse<LoginDataType>,
      AxiosError<APIResponse<LoginDataType>>,
      RegisterFormValues
    >({
      mutationKey: [MUTATION_KEYS.REGISTER],
      mutationFn: (data: RegisterFormValues) => AuthServices.register(data),
      onSuccess: (response) => {
        toast.success(response.message);
        router.push(PUBLIC_ROUTES.AUTH.LOGIN);
      },
      onError: (error) => {
       const errorResponse = error.response?.data?.message;
        toast.error(errorResponse);
        console.log("register error:", errorResponse);
      },
    });
  },

  useLogout: () => {
    const router = useRouter();
    return useMutation({
      mutationKey: [MUTATION_KEYS.LOGOUT],
      mutationFn: (refreshToken: string) => AuthServices.logout(refreshToken),
      onSuccess: () => {
        useAuthStore.getState().logout();
        if (typeof window !== "undefined") {
          localStorage.clear();
        }
        toast.success("Logged out successfully");
        router.push(PUBLIC_ROUTES.AUTH.LOGIN);
      },
      onError: (error) => {
        const errorResponse = error.message;
        toast.error(errorResponse);
        console.log("logout error:", errorResponse);
      },
    });
  },

  useForgotPassword: () => {
    return useMutation<
      APIResponse<null>,
      AxiosError<APIResponse<null>>,
      ForgotPasswordFormValues
    >({
      mutationKey: [MUTATION_KEYS.FORGOT_PASSWORD],
      mutationFn: (data: ForgotPasswordFormValues) =>
        AuthServices.forgotPassword(data),
      onSuccess: (response) => {
        toast.success(response.message);
      },
      onError: (error) => {
        const errorResponse = error.response?.data?.message;
        toast.error(errorResponse);
        console.log("forgot password error:", errorResponse);
      },
    });
  },

  useResetPassword: () => {
    const router = useRouter();
    return useMutation<
      APIResponse<null>,
      AxiosError<APIResponse<null>>,
      ResetPasswordFormValues
    >({
      mutationKey: [MUTATION_KEYS.RESET_PASSWORD],
      mutationFn: (data: ResetPasswordFormValues) =>
        AuthServices.resetPassword(data),
      onSuccess: (response) => {
        toast.success(response.message);
        router.push(PUBLIC_ROUTES.AUTH.LOGIN);
      },
      onError: (error) => {
        const errorResponse = error.response?.data?.message;
        toast.error(errorResponse);
        console.log("reset password error:", errorResponse);
      },
    });
  },
};
