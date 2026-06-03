"use client";

import React, { useCallback, useState } from "react";
import { AuthMutations } from "./hooks/auth.mutations";
import { useForm, Controller } from "react-hook-form";
import { RegisterFormValues, registerUserSchema } from "@/schema/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { UserQueries } from "@/features/user/hooks/user.queries";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const RegisterForm = () => {
  // ============ Hooks ============ \\
  const [showPassword, setShowPassword] = useState(false);
  const registerMutation = AuthMutations.useRegister();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerUserSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      roleId: undefined,
      cnic: "",
      phone: "",
      companyName: "",
    },
  });

  const { data: rolesResponse, isLoading: isRolesLoading } =
    UserQueries.useGetUserRole();

  const roles =
    rolesResponse?.data?.filter((role) => role.id === 2 || role.id === 3) || [];

  // ============ Functions ============ \
  const onSubmit = useCallback(
    (data: RegisterFormValues) => {
      registerMutation.mutate(data);
    },
    [registerMutation],
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Full Name */}
       <FieldGroup className="gap-2">
        <Field>
          <Input
            {...register("fullName")}
            placeholder="Full Name"
            autoComplete="off"
            type="text"
            disabled={registerMutation.isPending}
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
            type="text"
            disabled={registerMutation.isPending}
          />
        </Field>

        {errors.email && <FieldError errors={[errors.email]} />}
      </FieldGroup>

      {/* Password */}
       <FieldGroup className="gap-2">
        <Field className="relative!">
          <Input
            {...register("password")}
            placeholder="Password"
            autoComplete="off"
            type={showPassword ? "text" : "password"}
            disabled={registerMutation.isPending}
          />

          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors w-max!"
            tabIndex={-1}
            disabled={registerMutation.isPending}
          >
            {showPassword ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
          </button>
        </Field>

        {errors.password && <FieldError errors={[errors.password]} />}
      </FieldGroup>

      {/* Role Selection */}
      <FieldGroup className="gap-2">
        <Field>
          <Controller
            name="roleId"
            control={control}
            render={({ field }) => (
              <Select
                onValueChange={(value) => field.onChange(Number(value))}
                value={field.value?.toString()}
                disabled={isRolesLoading || registerMutation.isPending}
              >
                <SelectTrigger className="w-full h-10!">
                  <SelectValue
                    placeholder="Select a Role"
                  />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.id} value={role.id.toString()}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>

        {errors.roleId && <FieldError errors={[errors.roleId]} />}
      </FieldGroup>

      {/* CNIC */}
      <FieldGroup className="gap-2">
        <Field>
          <Input
            {...register("cnic")}
            placeholder="CNIC"
            autoComplete="off"
            type="text"
            disabled={registerMutation.isPending}
          />
        </Field>

        {errors.cnic && <FieldError errors={[errors.cnic]} />}
      </FieldGroup>

      {/* Phone */}
       <FieldGroup className="gap-2">
        <Field>
          <Input
            {...register("phone")}
            placeholder="Phone"
            autoComplete="off"
            type="text"
            disabled={registerMutation.isPending}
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
            disabled={registerMutation.isPending}
          />
        </Field>

        {errors.companyName && <FieldError errors={[errors.companyName]} />}
      </FieldGroup>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={registerMutation.isPending}
        className="w-full gap-2"
        size="lg"
      >
        {registerMutation.isPending ? (
          <>
            Registering...  
          </>
        ) : (
          <>
            Register
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
};

export default RegisterForm;
