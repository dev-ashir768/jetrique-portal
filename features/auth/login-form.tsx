"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormValues } from "@/schema/auth.schema";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthMutations } from "./hooks/auth.mutations";
import { PUBLIC_ROUTES } from "@/lib/constants";
import Link from "next/link";

const LoginForm = () => {
  // ============ Hooks ============ \\
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = AuthMutations.useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = useCallback(
    (data: LoginFormValues) => {
      loginMutation.mutate(data);
      console.log(data);
    },
    [loginMutation],
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
      id="signin-form"
    >
      <FieldGroup className="gap-2">
        <Field>
          <Input
            {...register("email")}
            placeholder="Email"
            autoComplete="off"
            type="text"
            disabled={loginMutation.isPending}
          />
        </Field>

        {errors.email && <FieldError errors={[errors.email]} />}
      </FieldGroup>

      <FieldGroup className="gap-2">
        <Field className="relative!">
          <Input
            {...register("password")}
            placeholder="Password"
            autoComplete="current-password"
            type={showPassword ? "text" : "password"}
            className="pr-10"
            disabled={loginMutation.isPending}
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors w-max!"
            tabIndex={-1}
            disabled={loginMutation.isPending}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </Field>

        {errors.password?.message && <FieldError errors={[errors.password]} />}
      </FieldGroup>

      {/* Forgot */}
      <div className="flex justify-end mb-[10px]">
        <Link
          href={PUBLIC_ROUTES.AUTH.FORGOT_PASSWORD}
          className="text-sm font-medium hover:underline underline-offset-4"
        >
          Forgot your password?
        </Link>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={loginMutation.isPending}
        className="w-full gap-2 mb-[10px]"
        size="lg"
      >
        {loginMutation.isPending ? (
          <>Signing in...</>
        ) : (
          <>
            Sign in
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
      
      {/* Register */}
      <div className="flex justify-center">
        <Link
          href={PUBLIC_ROUTES.AUTH.REGISTER}
          className="text-sm font-medium hover:underline underline-offset-4"
        >
          Don&apos;t have an account? Register here.
        </Link>
      </div>
    </form>
  );
};

export default LoginForm;
