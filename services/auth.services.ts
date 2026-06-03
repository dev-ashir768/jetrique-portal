import { apiGet, apiPost } from "@/lib/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import { ForgotPasswordFormValues, LoginFormValues, RegisterFormValues, ResetPasswordFormValues } from "@/schema/auth.schema";
import { LoginDataType, MeDataType } from "@/types/auth.types";
import { APIResponse } from "@/types/common.types";

export const AuthServices = {
  login: async (data: LoginFormValues) => {
    const response = await apiPost<APIResponse<LoginDataType>>(
      API_ENDPOINTS.AUTH.LOGIN,
      data,
    );
    console.log("login response", response);
    return response;
  },

  register: async (data: RegisterFormValues) => {
    const response = await apiPost<APIResponse<LoginDataType>>(
      API_ENDPOINTS.AUTH.REGISTER,
      data,
    );
    return response;
  },

  logout: async (refreshToken: string) => {
    const response = await apiPost<APIResponse<null>>(
      API_ENDPOINTS.AUTH.LOGOUT,
      {refreshToken},
    );
    return response;
  },

  forgotPassword: async (data: ForgotPasswordFormValues) => {
    const response = await apiPost<APIResponse<null>>(
      API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      data,
    );
    return response;
  },

  resetPassword: async (data: ResetPasswordFormValues) => {
    const response = await apiPost<APIResponse<null>>(
      API_ENDPOINTS.AUTH.RESET_PASSWORD,
      data,
    );
    return response;
  },

  me: async () => {
    const response = await apiGet<APIResponse<MeDataType>>(
      API_ENDPOINTS.AUTH.ME,
    );
    return response;
  },
};
