import { apiGet, apiPut } from "@/lib/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import { ChangePasswordFormType, UpdateProfileFormType } from "@/schema/user.schema";
import { APIResponse } from "@/types/common.types";
import { UserProfile, UserRoleType } from "@/types/user.types";

export const UserServices = {
  userRoles: async () => {
    const response = await apiGet<APIResponse<UserRoleType[]>>(
      API_ENDPOINTS.USER_ROLES,
    );
    return response;
  },

  getProfile: async () => {
    const response = await apiGet<APIResponse<UserProfile>>(
      API_ENDPOINTS.USER.GET_PROFILE,
    );
    return response;
  },

  updateProfile: async (data: UpdateProfileFormType) => {
    const response = await apiPut<APIResponse<UserProfile>>(
      API_ENDPOINTS.USER.UPDATE_PROFILE,
      data,
    );
    return response;
  },

  changePassword: async (data: ChangePasswordFormType) => {
    const response = await apiPut<APIResponse<UserProfile>>(
      API_ENDPOINTS.USER.CHANGE_PASSWORD,
      data,
    );
    return response;
  },
};
