import { apiGet } from "@/lib/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import { AgentStatusLogsTypes, ComissionLogsTypes, PaymentTypeLogsTypes } from "@/types/audit.trail.types";
import { APIResponse } from "@/types/common.types";

export const AuditTrailService = {
  getCommissionLogs: async (page: number, limit: number, startDate?: string, endDate?: string) => {
    const response = await apiGet<APIResponse<ComissionLogsTypes[]>>(
      API_ENDPOINTS.AUDIT_TRAIL.GET_COMMISSION_LOGS,
      {
        params: {
          page,
          limit,
          startDate,
          endDate,
        },
      },
    );
    return response;
  },
  getPaymentTypeLogs: async (page: number, limit: number, startDate?: string, endDate?: string) => {
    const response = await apiGet<APIResponse<PaymentTypeLogsTypes[]>>(
      API_ENDPOINTS.AUDIT_TRAIL.GET_PAYMENT_TYPE_LOGS,
      {
        params: {
          page,
          limit,
          startDate,
          endDate,
        },
      },
    );
    return response;
  },
  getAgentStatusLogs: async (page: number, limit: number, startDate?: string, endDate?: string) => {
    const response = await apiGet<APIResponse<AgentStatusLogsTypes[]>>(
      API_ENDPOINTS.AUDIT_TRAIL.GET_AGENT_STATUS_LOGS,
      {
        params: {
          page,
          limit,
          startDate,
          endDate,
        },
      },
    );
    return response;
  },
};
