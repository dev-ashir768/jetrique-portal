
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/lib/constants";
import { AuthServices } from "@/services/auth.services";
import { useAuthStore } from "@/store/auth.store";
import Cookies from "js-cookie";
import { STORAGE_KEYS } from "@/lib/constants";

export const useMeQueries = {
  MeListQuery: () => {
    const { setMe } = useAuthStore();
    const token = Cookies.get(STORAGE_KEYS.TOKEN);

    return useQuery({
      queryKey: [QUERY_KEYS.ME],
      enabled: !!token,
      queryFn: async () => {
        const response = await AuthServices.me();
        if (response?.data) {
          setMe(
            response.data.userInfo,
            response.data.permissions || [],
          );
        }
        return response;
      },
    });
  },
};