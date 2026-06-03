"use client";
import { AgentMutations } from "../hooks/agent.mutations";
import { AgentFormValues, agentSchema } from "@/schema/agent.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Select from "react-select";
import { Button } from "@/components/ui/button";
import { paymentTypeOptions } from "@/lib/select-options";
import { singleSelectStyle } from "@/components/shared/react-select-style";

const SubAgentForm = () => {
  const subAgentMutation = AgentMutations.useAddSubAgents();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<AgentFormValues>({
    resolver: zodResolver(agentSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      cnic: "",
      commission: undefined,
      paymentType: undefined,
    },
  });

  const onSubmit = (data: AgentFormValues) => {
    const { companyName, ...rest } = data;

    const payload = {
      ...rest,
      ...(companyName?.trim() && { companyName }),
    };

    subAgentMutation.mutate(payload);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} id="sub-agent-form">
      <div className="lg:w-1/2 w-full flex flex-col gap-5">
        {/* Full Name */}
        <FieldGroup className="gap-2">
          <Field>
            <Input
              {...register("fullName")}
              placeholder="Full Name"
              autoComplete="off"
              type="text"
              disabled={subAgentMutation.isPending}
            />
          </Field>

          {errors.fullName && <FieldError errors={[errors.fullName]} />}
        </FieldGroup>

        {/* Email */}
        <FieldGroup className="gap-2">
          <Field>
            <Input
              {...register("email")}
              placeholder="Email"
              autoComplete="off"
              type="email"
              disabled={subAgentMutation.isPending}
            />
          </Field>

          {errors.email && <FieldError errors={[errors.email]} />}
        </FieldGroup>

        {/* CNIC */}
        <FieldGroup className="gap-2">
          <Field>
            <Input
              {...register("cnic")}
              placeholder="CNIC"
              autoComplete="off"
              type="text"
              disabled={subAgentMutation.isPending}
            />
          </Field>

          {errors.cnic && <FieldError errors={[errors.cnic]} />}
        </FieldGroup>

        {/* Commission */}
        <FieldGroup className="gap-2">
          <Field>
            <Input
              {...register("commission", {
                valueAsNumber: true,
              })}
              placeholder="Commission"
              autoComplete="off"
              type="text"
              disabled={subAgentMutation.isPending}
            />
          </Field>

          {errors.commission && <FieldError errors={[errors.commission]} />}
        </FieldGroup>

        {/* Payment Type */}
        <FieldGroup className="gap-2">
          <Field>
            <Controller
              name="paymentType"
              control={control}
              render={({ field }) => (
                // <Select
                //   onValueChange={(value) => field.onChange(Number(value))}
                //   value={field.value?.toString()}
                //   disabled={subAgentMutation.isPending}
                // >
                //   <SelectTrigger className="w-full h-10!">
                //     <SelectValue placeholder="Select a Payment Type" />
                //   </SelectTrigger>
                //   <SelectContent>
                //     {Object.values(PaymentType).map((paymentType) => (
                //       <SelectItem
                //         key={paymentType}
                //         value={paymentType}
                //       >
                //         {paymentType}
                //       </SelectItem>
                //     ))}
                //   </SelectContent>
                // </Select>
                <Select
                  options={paymentTypeOptions}
                  value={{
                    value: field.value || "",
                    label: field.value ? field.value : "Select Payment Type",
                  }}
                  onChange={(option) =>
                    field.onChange(option ? option.value : undefined)
                  }
                  styles={singleSelectStyle}
                  placeholder="Select Payment Type"
                  isClearable
                />
              )}
            />
          </Field>

          {errors.paymentType && <FieldError errors={[errors.paymentType]} />}
        </FieldGroup>

        {/* Phone */}
        <FieldGroup className="gap-2">
          <Field>
            <Input
              {...register("phone")}
              placeholder="Phone"
              autoComplete="off"
              type="text"
              disabled={subAgentMutation.isPending}
            />
          </Field>

          {errors.phone && <FieldError errors={[errors.phone]} />}
        </FieldGroup>

        {/* Company Name */}
        <FieldGroup className="gap-2">
          <Field>
            <Input
              {...register("companyName")}
              placeholder="Company Name"
              autoComplete="off"
              type="text"
              disabled={subAgentMutation.isPending}
            />
          </Field>

          {errors.companyName && <FieldError errors={[errors.companyName]} />}
        </FieldGroup>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={subAgentMutation.isPending}
          className="w-full gap-2"
          size="lg"
        >
          {subAgentMutation.isPending ? <>Adding...</> : <>Add</>}
        </Button>
      </div>
    </form>
  );
};

export default SubAgentForm;
