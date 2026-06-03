"use client";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  UpdateAgentStatusFormValues,
  updateAgentStatusSchema,
} from "@/schema/agent.schema";
import { AgentMutations } from "../hooks/agent.mutations";
import {
  ResponsiveDialog,
  ResponsiveDialogClose,
  ResponsiveDialogContent,
  ResponsiveDialogFooter,
  ResponsiveDialogHeader,
  ResponsiveDialogTitle,
} from "@/components/ui/responsive-dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import Select from "react-select";
import { singleSelectStyle } from "@/components/shared/react-select-style";
import { AgentTypes } from "@/types/agent.types";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { agentStatusOptions, paymentTypeOptions } from "@/lib/select-options";
import { AgentStatus, UserRole } from "@/lib/constants";

interface UpdateAgentStatusDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  agentData: AgentTypes | null;
}

const UpdateAgentStatusDialog = ({
  open,
  onOpenChange,
  agentData,
}: UpdateAgentStatusDialogProps) => {
  // ============ Hooks ============ \\
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateAgentStatusFormValues>({
    resolver: zodResolver(updateAgentStatusSchema),
    defaultValues: {
      status: undefined,
      reason: "",
      commission: undefined,
      paymentType: undefined,
    },
  });

  // const selectedStatus = watch("status");
  const selectedStatus = useWatch({
    control,
    name: "status",
    defaultValue: undefined,
  });

  const isApproved = selectedStatus === AgentStatus.APPROVED;
  const isRejected = selectedStatus === AgentStatus.REJECTED;
  const isSubAgent = agentData?.role?.slug === UserRole.SUB_AGENT;

  useEffect(() => {
    if (open && agentData) {
      reset({
        status:
          agentData.status === "PENDING"
            ? undefined
            : (agentData.status as UpdateAgentStatusFormValues["status"]),
        reason: "",
        commission: isSubAgent && isApproved ? agentData.commission : undefined,
        paymentType:
          isSubAgent && isApproved ? (agentData.paymentType as UpdateAgentStatusFormValues["paymentType"]) : undefined,
      });
    }
  }, [agentData, isApproved, isSubAgent, open, reset]);

  // ============ Mutations ============ \\
  const updateStatusMutation = AgentMutations.useUpdateAgentStatus(
    agentData?.id as number,
  );

  console.log(errors);

  // ============ Form Submit ============ \\
  const onSubmit = (data: UpdateAgentStatusFormValues) => {
    const { commission, paymentType, ...restData } = data;
    const payload = {
      ...restData,
      ...(!isSubAgent && isApproved
        ? {
            commission: commission,
            paymentType: paymentType,
          }
        : {}),
    };
    updateStatusMutation.mutate(payload, {
      onSuccess: () => {
        onOpenChange(false);
        reset();
      },
    });
  };

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <ResponsiveDialogContent className="sm:max-w-[425px]">
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>Update Agent Status</ResponsiveDialogTitle>
        </ResponsiveDialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex flex-col gap-5"
          id="agent-status-form"
        >
          {/* Status */}
          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel>Status</FieldLabel>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select
                    options={agentStatusOptions.filter(
                      (opt) => opt.value !== AgentStatus.PENDING,
                    )}
                    value={
                      agentStatusOptions?.find(
                        (item) => item.value === field.value,
                      ) || undefined
                    }
                    onChange={(option) => {
                       console.log("Selected:", option);
                      field.onChange(option ? option.value : undefined)
                    }}
                    placeholder="Select Status"
                    styles={singleSelectStyle}
                    isClearable
                  />
                )}
              />
              {errors.status && <FieldError errors={[errors.status]} />}
            </Field>
          </FieldGroup>

          {/* Commission - Open if Approved, Disable if Rejected */}
          {!isSubAgent && (
            <FieldGroup className="gap-2">
              <Field>
                <FieldLabel>Commission (%)</FieldLabel>
                <Controller
                  name="commission"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      type="number"
                      placeholder="Enter commission"
                      onChange={(e) =>
                        field.onChange(
                          e.target.value ? Number(e.target.value) : undefined,
                        )
                      }
                      disabled={isRejected || !selectedStatus}
                      value={field.value ?? ""}
                    />
                  )}
                />
                {errors.commission && (
                  <FieldError errors={[errors.commission]} />
                )}
              </Field>
            </FieldGroup>
          )}

          {/* Payment Type - Open if Approved, Disable if Rejected */}
          {!isSubAgent && (
            <FieldGroup className="gap-2">
              <Field>
                <FieldLabel>Payment Type</FieldLabel>
                <Controller
                  name="paymentType"
                  control={control}
                  render={({ field }) => (
                    <Select
                      options={paymentTypeOptions}
                      value={
                        paymentTypeOptions?.find(
                          (item) => item.value === field.value,
                        ) || null
                      }
                      onChange={(option) =>
                        field.onChange(option ? option.value : null)
                      }
                      placeholder="Select Payment Type"
                      styles={singleSelectStyle}
                      isClearable
                      isDisabled={isRejected || !selectedStatus}
                    />
                  )}
                />
                {errors.paymentType && (
                  <FieldError errors={[errors.paymentType]} />
                )}
              </Field>
            </FieldGroup>
          )}

          {/* Reason */}
          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel>Reason / Remarks</FieldLabel>
              <Controller
                name="reason"
                control={control}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    placeholder="Enter reason (min 10 characters)"
                    className="resize-none"
                  />
                )}
              />
              {errors.reason && <FieldError errors={[errors.reason]} />}
            </Field>
          </FieldGroup>
        </form>
        <ResponsiveDialogFooter className="mt-2">
          <ResponsiveDialogClose asChild>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                onOpenChange(false);
                reset();
              }}
            >
              Cancel
            </Button>
          </ResponsiveDialogClose>
          <Button
            type="submit"
            form="agent-status-form"
            disabled={updateStatusMutation.isPending}
          >
            {updateStatusMutation.isPending ? "Updating..." : "Update Status"}
          </Button>
        </ResponsiveDialogFooter>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
};

export default UpdateAgentStatusDialog;
