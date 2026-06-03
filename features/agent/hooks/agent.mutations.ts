import { MUTATION_KEYS, PROTECTED_ROUTES, QUERY_KEYS } from "@/lib/constants";
import { AgentFormValues, UpdateAgentFinanceFormValues, UpdateAgentStatusFormValues } from "@/schema/agent.schema";
import { AgentServices } from "@/services/agent.services";
import { AgentTypes } from "@/types/agent.types";
import { APIResponse } from "@/types/common.types";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const AgentMutations = {
  useAddSubAgents: () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    return useMutation<
      APIResponse<AgentTypes[]>,
      AxiosError<APIResponse<AgentTypes[]>>,
      AgentFormValues
    >({
      mutationKey: [MUTATION_KEYS.CREATE_SUB_AGENT],
      mutationFn: (data: AgentFormValues) => AgentServices.addSubAgents(data),
      onSuccess: (response) => {
        toast.success(response.message);
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_AGENTS] });
        router.push(PROTECTED_ROUTES.DASHBOARD.AGENTS);
      },
      onError: (error) => {
        const errorResponse = error.response?.data.message;
        toast.error(errorResponse);
        console.log("Add Sub Agent error:", errorResponse);
      },
    });
  },

  useUpdateAgentStatus: (agentId: number) => {
    const queryClient = useQueryClient();
    return useMutation<
      APIResponse<AgentTypes[]>, 
      AxiosError<APIResponse<AgentTypes[]>>, 
      UpdateAgentStatusFormValues
    >({
      mutationKey: [MUTATION_KEYS.UPDATE_AGENT_STATUS, agentId],
      mutationFn: (data: UpdateAgentStatusFormValues) => AgentServices.updateStatus(agentId, data),
      onSuccess: (response) => {
        toast.success(response.message);
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_AGENTS] });
      },
      onError: (error) => {
        const errorResponse = error.response?.data.message;
        toast.error(errorResponse);
        console.log("Update Agent Status error:", errorResponse);
      },
    });
  },

  useUpdateAgentFinance: (agentId: number) => {
    const queryClient = useQueryClient();
    return useMutation<
      APIResponse<AgentTypes[]>, 
      AxiosError<APIResponse<AgentTypes[]>>, 
      UpdateAgentFinanceFormValues
    >({
      mutationKey: [MUTATION_KEYS.UPDATE_AGENT_FINANCE, agentId],
      mutationFn: (data: UpdateAgentFinanceFormValues) => AgentServices.updateAgentFinance(agentId, data),
      onSuccess: (response) => {
        toast.success(response.message);
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_AGENTS] });
      },
      onError: (error) => {
        const errorResponse = error.message;
        toast.error(errorResponse);
        console.log("Update Agent Finance Status error:", errorResponse);
      },
    });
  },
};
