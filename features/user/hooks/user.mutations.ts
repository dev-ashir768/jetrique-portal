import { MUTATION_KEYS, PROTECTED_ROUTES, PUBLIC_ROUTES } from "@/lib/constants";
import { ChangePasswordFormType, UpdateProfileFormType } from "@/schema/user.schema";
import { UserServices } from "@/services/user.services";
import { APIResponse } from "@/types/common.types";
import { UserProfile } from "@/types/user.types";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Cookies from "js-cookie";


export const UserMutation = {
  useUpdateProfile: () => {
    const router = useRouter();
    return useMutation<
      APIResponse<UserProfile>,
      AxiosError<APIResponse<UserProfile>>,
      UpdateProfileFormType
    >({
      mutationKey: [MUTATION_KEYS.UPDATE_PROFILE],
      mutationFn: (data: UpdateProfileFormType) =>
        UserServices.updateProfile(data),
      onSuccess: (response) => {
        toast.success(response.message);
        router.push(PROTECTED_ROUTES.DASHBOARD.HOME);
      },
      onError: (error) => {
        const errorResponse = error.message;
        toast.error(errorResponse);
        console.log("Update Profile error:", errorResponse);
      },
    });
  },

  useChangePassword: () => {
    const router = useRouter();
     const refresh = Cookies.get("refresh-token");
    
    return useMutation<
      APIResponse<UserProfile>,
      AxiosError<APIResponse<UserProfile>>,
      ChangePasswordFormType
    >({
      mutationKey: [MUTATION_KEYS.CHANGE_PASSWORD],
      mutationFn: (data: ChangePasswordFormType) =>
        UserServices.changePassword(data),
      onSuccess: (response) => {
        toast.success(response.message);
        // router.push(PROTECTED_ROUTES.DASHBOARD.HOME);
        if (refresh) {
          Cookies.remove("refresh-token");
          Cookies.remove("access-token");
          router.push(PUBLIC_ROUTES.AUTH.LOGIN);
        }
      },
      onError: (error) => {
        const errorResponse = error.message;
        toast.error(errorResponse);
        console.log("Change Password error:", errorResponse);
      },
    });
  },
};
