"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, ForgotPasswordFormValues } from "@/schema/auth.schema";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthMutations } from "./hooks/auth.mutations";
import Link from "next/link";
import { PUBLIC_ROUTES } from "@/lib/constants";

const ForgotPasswordForm = () => {
  const forgotPasswordMutation = AuthMutations.useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (data: ForgotPasswordFormValues) => {
    forgotPasswordMutation.mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
      id="forgot-password-form"
    >
      <FieldGroup className="gap-2">
        <Field>
          <Input
            {...register("email")}
            placeholder="Email Address"
            autoComplete="email"
            type="email"
            disabled={forgotPasswordMutation.isPending}
          />
        </Field>
        {errors.email && <FieldError errors={[errors.email]} />}
      </FieldGroup>

      <Button
        type="submit"
        disabled={forgotPasswordMutation.isPending}
        className="w-full gap-2"
        size="lg"
      >
        {forgotPasswordMutation.isPending ? (
          <>Sending reset link...</>
        ) : (
          <>
            Send reset link
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <div className="flex justify-center">
        <Link
          href={PUBLIC_ROUTES.AUTH.LOGIN}
          className="text-sm font-medium hover:underline underline-offset-4"
        >
          Back to login
        </Link>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
