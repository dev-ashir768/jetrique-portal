"use client";

import { useEffect, useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, ResetPasswordFormValues } from "@/schema/auth.schema";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthMutations } from "./hooks/auth.mutations";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PUBLIC_ROUTES } from "@/lib/constants";

const ResetPasswordFormContent = () => {
  const [showPassword, setShowPassword] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  
  const resetPasswordMutation = AuthMutations.useResetPassword();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token: token || "", newPassword: "" },
  });

  useEffect(() => {
    if (token) {
      setValue("token", token);
    }
  }, [token, setValue]);

  const onSubmit = (data: ResetPasswordFormValues) => {
    resetPasswordMutation.mutate(data);
  };

  if (!token) {
    return (
      <div className="text-center space-y-4">
        <p className="text-red-500 font-medium">Invalid or missing reset token.</p>
        <Link
          href={PUBLIC_ROUTES.AUTH.FORGOT_PASSWORD}
          className="text-sm font-medium hover:underline underline-offset-4"
        >
          Request a new reset link
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
      id="reset-password-form"
    >
      {/* Token is hidden but part of the form */}
      <input type="hidden" {...register("token")} />

      <FieldGroup className="gap-2">
        <Field className="relative!">
          <Input
            {...register("newPassword")}
            placeholder="New Password"
            autoComplete="new-password"
            type={showPassword ? "text" : "password"}
            className="pr-10"
            disabled={resetPasswordMutation.isPending}
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors w-max!"
            tabIndex={-1}
            disabled={resetPasswordMutation.isPending}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </Field>
        {errors.newPassword && <FieldError errors={[errors.newPassword]} />}
      </FieldGroup>

      <Button
        type="submit"
        disabled={resetPasswordMutation.isPending}
        className="w-full gap-2"
        size="lg"
      >
        {resetPasswordMutation.isPending ? (
          <>Resetting password...</>
        ) : (
          <>
            Reset password
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
};

const ResetPasswordForm = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPasswordFormContent />
    </Suspense>
  );
};

export default ResetPasswordForm;
