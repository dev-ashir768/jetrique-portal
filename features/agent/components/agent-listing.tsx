"use client";
import { AgentQueries } from "../hooks/agent.queries";
import { ColumnDef } from "@tanstack/react-table";
import { AgentTypes } from "@/types/agent.types";
import TableSkeleton from "@/components/shared/table-skeleton";
import { DataTable } from "@/features/dashboard/datatable";
import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { PROTECTED_ROUTES } from "@/lib/constants";
import { useState } from "react";
import UpdateAgentStatusDialog from "./update-agent-status";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { useMeQueries } from "@/hooks/useMeQuery";
import { UserRole } from "@/lib/constants";
import UpdateAgentFinance from "./update-agent-finance";

const AgentListing = () => {
  const [selectedAgent, setSelectedAgent] = useState<AgentTypes["id"] | null>(
    null,
  );
  const [selectedAgentFinance, setSelectedAgentFinance] = useState<
    AgentTypes["id"] | null
  >(null);
  const [isUpdateStatusOpen, setIsUpdateStatusOpen] = useState(false);
  const [isUpdateFinanceOpen, setIsUpdateFinanceOpen] = useState(false);

  const { data: meData } = useMeQueries.MeListQuery();
  const currentUser = meData?.data?.userInfo;

  // ============ Data Fetching (Queries) ============ \\
  const {
    data: agentData,
    isLoading: agentIsLoading,
    isError: agentIsError,
  } = AgentQueries.GetAgentsInfiniteQuery();

  const currentAgentData =
    agentData?.pages
      .flatMap((page) => page.data)
      .find((agent) => agent.id === selectedAgent) || null;

      const currentAgentFinanceData =
        agentData?.pages
          .flatMap((page) => page.data)
          .find((agent) => agent.id === selectedAgentFinance) || null;

  // ============ Agents List Loading and Error States ============
  const agentListIsLoading = agentIsLoading;
  const agentListIsError = agentIsError;

  const columns: ColumnDef<AgentTypes>[] = [
    {
      accessorKey: "fullName",
      header: "Full Name",
      cell: ({ row }) => {
        return <span>{row.original.fullName}</span>;
      },
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => {
        return <span>{row.original.email}</span>;
      },
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }) => {
        return <span>{row.original.phone}</span>;
      },
    },
    {
      accessorKey: "cnic",
      header: "CNIC",
      cell: ({ row }) => {
        return <span>{row.original.cnic}</span>;
      },
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => {
        return <span>{row.original.role?.name}</span>;
      },
    },
    {
      accessorKey: "commission",
      header: "Commission",
      cell: ({ row }) => {
        return <span>{row.original.commission || "-"}</span>;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const currentStatus = row.original.status?.toLowerCase();
        const isEditable =
          currentStatus !== "approved" && currentStatus !== "rejected";
        return (
          <button
            title={isEditable ? "Update Status" : ""}
            className={`bg-transparent border-0 p-0 text-left ${
              isEditable ? "cursor-pointer" : "cursor-default"
            }`}
            onClick={() => {
              if (isEditable) {
                setSelectedAgent(row.original.id);
                setIsUpdateStatusOpen(true);
              }
            }}
          >
            <Badge
              variant={
                currentStatus === "approved"
                  ? "approved"
                  : currentStatus === "pending"
                    ? "pending"
                    : "rejected"
              }
              className={`capitalize ${
                isEditable ? "cursor-pointer" : "cursor-default"
              }`}
            >
              {row.original.status}
            </Badge>
          </button>
        );
      },
    },
    {
      accessorKey: "action",
      header: "Action",
      cell: ({ row }) => {
        const agentRole = row.original.role?.slug;
        const currentUserRole = currentUser?.role?.slug;

        let canPerformAction = false;

        if (currentUserRole === UserRole.SUPER_ADMIN) {
          canPerformAction =
            agentRole === UserRole.PSA ||
            agentRole === UserRole.INDIVIDUAL_AGENT;
        } else if (currentUserRole === UserRole.PSA) {
          canPerformAction = agentRole === UserRole.SUB_AGENT;
        }

        if (!canPerformAction) return null;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
              className="cursor-pointer"
                onClick={() => {
                  setSelectedAgentFinance(row.original.id);
                  setIsUpdateFinanceOpen(true);
                }}
              >
                Update Details
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const renderAgentList = () => {
    if (agentListIsLoading) {
      return <TableSkeleton />;
    }

    if (agentListIsError) {
      return (
        <div className="text-red-500">
          Failed to load agents list. Please try again.
        </div>
      );
    }

    return (
      <DataTable
        columns={columns}
        data={agentData?.pages.flatMap((page) => page.data) || []}
      />
    );
  };

  // ============ Agents List Page ============ \\
  return (
    <>
      <PageHeader
        title="Agents List"
        description="Manage the agents and stories on your website."
        breadcrumbs={[{ label: "Agents" }, { label: "List" }]}
        actions={
          <Button asChild>
            <Link href={PROTECTED_ROUTES.DASHBOARD.ADD_SUB_AGENT}>
              Add Sub Agent
            </Link>
          </Button>
        }
      />
      <div className="p-4">
        <Card className="shadow-none border-0">
          <CardContent>{renderAgentList()}</CardContent>
        </Card>
      </div>

      <UpdateAgentStatusDialog
        open={isUpdateStatusOpen}
        onOpenChange={setIsUpdateStatusOpen}
        agentData={currentAgentData}
      />

      <UpdateAgentFinance
        open={isUpdateFinanceOpen}
        onOpenChange={setIsUpdateFinanceOpen}
        agentData={currentAgentFinanceData}
      />
    </>
  );
};

export default AgentListing;
