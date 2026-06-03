import { QUERY_KEYS } from "@/lib/constants";
import { AuditTrailService } from "@/services/audit.trail.services";
import { useInfiniteQuery } from "@tanstack/react-query";


export const AuditQueries = {

    GetCommissionLogsInfiniteQuery: (startDate?: string, endDate?: string) => {
        return useInfiniteQuery({
            queryKey: [QUERY_KEYS.COMMISSION_LOGS, startDate, endDate],
            queryFn: ({ pageParam = 1 }) =>
                AuditTrailService.getCommissionLogs(pageParam as number, 10, startDate, endDate),
            initialPageParam: 1,
            getNextPageParam: (lastPage) => {
                if (lastPage?.meta?.total) {
                    return lastPage.meta.page + 1;
                }
                return undefined;
            },
        });
    },

    GetPaymentTypeLogsInfiniteQuery: (startDate?: string, endDate?: string) => {
        return useInfiniteQuery({
            queryKey: [QUERY_KEYS.PAYMENT_TYPE_LOGS, startDate, endDate],
            queryFn: ({ pageParam = 1 }) =>
                AuditTrailService.getPaymentTypeLogs(pageParam as number, 10, startDate, endDate),
            initialPageParam: 1,
            getNextPageParam: (lastPage) => {
                if (lastPage?.meta?.total) {
                    return lastPage.meta.page + 1;
                }
                return undefined;
            },
        });
    },

    GetAgentStatusLogsInfiniteQuery: (startDate?: string, endDate?: string) => {
        return useInfiniteQuery({
            queryKey: [QUERY_KEYS.AGENT_STATUS_LOGS, startDate, endDate],
            queryFn: ({ pageParam = 1 }) =>
                AuditTrailService.getAgentStatusLogs(pageParam as number, 10, startDate, endDate),
            initialPageParam: 1,
            getNextPageParam: (lastPage) => {
                if (lastPage?.meta?.total) {
                    return lastPage.meta.page + 1;
                }
                return undefined;
            },
        });
    },

}
