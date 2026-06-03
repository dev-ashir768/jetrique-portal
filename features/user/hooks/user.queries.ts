import { QUERY_KEYS } from "@/lib/constants";
import { UserServices } from "@/services/user.services";
import { useQuery } from "@tanstack/react-query";


export const UserQueries = {
    useGetUserRole: () => {
        return useQuery({
            queryKey: [QUERY_KEYS.USER_ROLES],
            queryFn: () => UserServices.userRoles(),
        })
    },

    useGetProfile: () => {
        return useQuery({
            queryKey: [QUERY_KEYS.GET_PROFILE],
            queryFn: () => UserServices.getProfile(),
        })
    }
};


