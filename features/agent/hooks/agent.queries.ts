import { QUERY_KEYS } from "@/lib/constants";
import { AgentServices } from "@/services/agent.services";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

export const AgentQueries = {
  GetAgentsInfiniteQuery: () => {
    return useInfiniteQuery({
      queryKey: [QUERY_KEYS.GET_AGENTS],
      queryFn: ({ pageParam = 1 }) =>
        AgentServices.getAgents(pageParam as number, 10),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => {
        if (lastPage?.meta?.total) {
          return lastPage.meta.page + 1;
        }
        return undefined;
      },
    });
  },

  GetAgentByIdQuery: (agentId: number) => {
    return useQuery({
      queryKey: [QUERY_KEYS.GET_AGENT_BY_ID, agentId],
      queryFn: () => AgentServices.getAgentById(agentId),
      enabled: !!agentId,
    });
  },
};
