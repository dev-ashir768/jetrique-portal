import { apiGet, apiPatch, apiPost } from "@/lib/axios";
import { APIResponse } from "@/types/common.types";
import { AgentTypes } from "@/types/agent.types";
import { API_ENDPOINTS } from "@/lib/constants";
import {
  AgentFormValues,
  UpdateAgentFinanceFormValues,
  UpdateAgentStatusFormValues,
} from "@/schema/agent.schema";

export const AgentServices = {
  getAgents: async (page: number, limit: number) => {
    const response = await apiGet<APIResponse<AgentTypes[]>>(
      API_ENDPOINTS.AGENTS.GET_AGENTS,
      {
        params: {
          page,
          limit,
        },
      },
    );
    return response;
  },

  getAgentById: async (agentId: number) => {
    const response = await apiGet<APIResponse<AgentTypes[]>>(
      API_ENDPOINTS.AGENTS.GET_AGENT_BY_ID.replace(":agentId", agentId.toString()),
    );
    return response;
  },

  addSubAgents: async (data: AgentFormValues) => {
    const response = await apiPost<APIResponse<AgentTypes[]>>(
      API_ENDPOINTS.AGENTS.ADD_SUB_AGENTS,
      data,
    );
    return response;
  },

  updateStatus: async (agentId: number, data: UpdateAgentStatusFormValues) => {
    const response = await apiPatch<APIResponse<AgentTypes[]>>(
      API_ENDPOINTS.AGENTS.UPDATE_STATUS.replace(":agentId", agentId.toString()),
      data,
    );
    return response;
  },

  updateAgentFinance: async (agentId: number, data: UpdateAgentFinanceFormValues) => {
    const response = await apiPatch<APIResponse<AgentTypes[]>>(
      API_ENDPOINTS.AGENTS.UPDATE_AGENT_FINANCE.replace(":agentId", agentId.toString()),
      data,
    );
    return response;
  },
};
