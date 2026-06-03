import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  ResponsiveDialog,
  ResponsiveDialogClose,
  ResponsiveDialogContent,
  ResponsiveDialogFooter,
  ResponsiveDialogHeader,
  ResponsiveDialogTitle,
} from "@/components/ui/responsive-dialog";
import {
  updateAgentFinance,
  UpdateAgentFinanceFormValues,
} from "@/schema/agent.schema";
import { AgentTypes } from "@/types/agent.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";

import { Input } from "@/components/ui/input";
import { paymentTypeOptions } from "@/lib/select-options";
import { singleSelectStyle } from "@/components/shared/react-select-style";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AgentMutations } from "../hooks/agent.mutations";
import { useEffect } from "react";

interface UpdateAgentFinanceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  agentData: AgentTypes | null;
}

const UpdateAgentFinance = ({
  open,
  onOpenChange,
  agentData,
}: UpdateAgentFinanceDialogProps) => {
  // ============ Hooks ============ \\

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<UpdateAgentFinanceFormValues>({
    resolver: zodResolver(updateAgentFinance),
    defaultValues: {
      commission: undefined,
      paymentType: undefined,
      reason: "",
    },
  });

  useEffect(() => {
    const displayData = agentData;

    if (open && displayData) {
      reset({
        commission: displayData.commission,
        paymentType: displayData.paymentType as UpdateAgentFinanceFormValues["paymentType"],
        reason: "",
      });
    }
  }, [open, agentData, reset]);

  // ============ Mutations ============ \\
  const updateAgentFinanceMutation = AgentMutations.useUpdateAgentFinance(
    agentData?.id as number,
  );



  // ============ Form Submit ============ \\
  const onSubmit = (data: UpdateAgentFinanceFormValues) => {
    updateAgentFinanceMutation.mutate(data, {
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
          <ResponsiveDialogTitle>
            Update Agent Finance Details
          </ResponsiveDialogTitle>
        </ResponsiveDialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex flex-col gap-5"
          id="agent-finance-form"
        >
          {/* Commission */}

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
                    value={field.value ?? ""}
                  />
                )}
              />
              {errors.commission && <FieldError errors={[errors.commission]} />}
            </Field>
          </FieldGroup>

          {/* Payment Type */}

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
                  />
                )}
              />
              {errors.paymentType && (
                <FieldError errors={[errors.paymentType]} />
              )}
            </Field>
          </FieldGroup>

          {/* Reason */}
          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel>Reason</FieldLabel>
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
            form="agent-finance-form"
            disabled={updateAgentFinanceMutation.isPending}
          >
            {updateAgentFinanceMutation.isPending ? "Updating..." : "Update"}
          </Button>
        </ResponsiveDialogFooter>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
};

export default UpdateAgentFinance;
