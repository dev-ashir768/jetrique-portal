"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { format, startOfMonth, endOfMonth } from "date-fns";
import { DateRange } from "react-day-picker";
import { Card, CardContent } from "@/components/ui/card";
import { DataTable } from "@/features/dashboard/datatable";
import TableSkeleton from "@/components/shared/table-skeleton";
import PageHeader from "@/components/layout/page-header";
import { CalendarDatePicker } from "@/components/shared/calendar-date-picker";
import { AuditQueries } from "../hooks/audit.queries";
import { AgentStatusLogsTypes } from "@/types/audit.trail.types";
import { Badge } from "@/components/ui/badge";

const AgentStatusLogsListing = () => {
  const [dateRange, setDateRange] = useState<DateRange>({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  });

  const {
    data: logsData,
    isLoading,
    isError,
  } = AuditQueries.GetAgentStatusLogsInfiniteQuery(
    dateRange.from ? format(dateRange.from, "yyyy-MM-dd") : undefined,
    dateRange.to ? format(dateRange.to, "yyyy-MM-dd") : undefined,
  );

  const columns: ColumnDef<AgentStatusLogsTypes>[] = [
    {
      accessorKey: "agent.fullName",
      header: "Agent Name",
      cell: ({ row }) => row.original.agent.fullName,
    },
    {
      accessorKey: "agent.email",
      header: "Agent Email",
      cell: ({ row }) => row.original.agent.email,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.status.toLowerCase();
        return (
          <Badge
            variant={
              status === "approved"
                ? "approved"
                : status === "pending"
                  ? "pending"
                  : "rejected"
            }
            className="capitalize"
          >
            {row.original.status}
          </Badge>
        );
      },
    },
    {
      accessorKey: "reason",
      header: "Reason",
      cell: ({ row }) => row.original.reason || "-",
    },
    {
      accessorKey: "createdAt",
      header: "Changed Date",
      cell: ({ row }) =>
        row.original.createdAt
          ? format(new Date(row.original.createdAt), "PPP")
          : "-",
    },
  ];

  const renderContent = () => {
    if (isLoading) return <TableSkeleton />;
    if (isError) return <div className="text-red-500">Failed to load logs.</div>;

    return (
      <DataTable
        columns={columns}
        data={logsData?.pages.flatMap((page) => page.data) || []}
      />
    );
  };

  return (
    <>
      <PageHeader
        title="Agent Status Logs"
        description="View and track changes in agent approval statuses."
        breadcrumbs={[{ label: "Audit Trail" }, { label: "Agent Status Logs" }]}
        actions={
          <CalendarDatePicker
            date={dateRange}
            onDateSelect={({ from, to }) => setDateRange({ from, to })}
           variant="secondary"
            size="lg"
            align="end"
          />
        }
      />
      <div className="p-4">
        <Card className="shadow-none border-0">
          <CardContent>{renderContent()}</CardContent>
        </Card>
      </div>
    </>
  );
};

export default AgentStatusLogsListing;
