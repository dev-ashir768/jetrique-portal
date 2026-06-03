import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
  ResponsiveDialog,
  ResponsiveDialogClose,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogFooter,
  ResponsiveDialogHeader,
  ResponsiveDialogTitle,
} from "@/components/ui/responsive-dialog";

import {
  ChangePasswordFormType,
  changePasswordSchema,
} from "@/schema/user.schema";
import { UserMutation } from "../hooks/user.mutations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";

interface ChangePasswordProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ChangePassword = ({ open, onOpenChange }: ChangePasswordProps) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isNewPassword, setIsNewPassoword] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordFormType>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
    },
  });

  const { mutate, isPending } = UserMutation.useChangePassword();

  const onSubmit = (data: ChangePasswordFormType) => {
    mutate(data);
  };

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <ResponsiveDialogContent>
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>Change Password</ResponsiveDialogTitle>
          <ResponsiveDialogDescription>
            Make changes to your password here. Click save when you&apos;re
            done.
          </ResponsiveDialogDescription>
        </ResponsiveDialogHeader>
        <form
          id="change-password-form"
          className="w-full flex flex-col gap-5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel>
                Old Password <span className="text-red-500">*</span>
              </FieldLabel>

              <div className="relative">
                <Input
                  {...register("oldPassword")}
                  placeholder="Enter old password"
                  type={isVisible ? "text" : "password"}
                  className="pr-10"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  type="button"
                  onClick={() => setIsVisible((prev) => !prev)}
                  className="absolute top-1/2 right-0 -translate-y-1/2 hover:bg-transparent"
                >
                  {isVisible ? <EyeIcon /> : <EyeOffIcon />}
                  <span className="sr-only">
                    {isVisible ? "Hide password" : "Show password"}
                  </span>
                </Button>
              </div>

              {errors.oldPassword && (
                <FieldError errors={[errors.oldPassword]} />
              )}
            </Field>
          </FieldGroup>

          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel>
                New Password <span className="text-red-500">*</span>
              </FieldLabel>
              <div className="relative">
                <Input
                  {...register("newPassword")}
                  placeholder="Enter new password"
                  type={isNewPassword ? "text" : "password"}
                  className="pr-10"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  type="button"
                  onClick={() => setIsNewPassoword((prev) => !prev)}
                  className="absolute top-1/2 right-0 -translate-y-1/2 hover:bg-transparent"
                >
                  {isNewPassword ? <EyeIcon /> : <EyeOffIcon />}
                  <span className="sr-only">
                    {isNewPassword ? "Hide new password" : "Show new password"}
                  </span>
                </Button>
              </div>

              {errors.newPassword && (
                <FieldError errors={[errors.newPassword]} />
              )}
            </Field>
          </FieldGroup>
        </form>
        <ResponsiveDialogFooter className="mt-2">
          <ResponsiveDialogClose asChild>
            <Button type="submit" variant="secondary">
              Cancel
            </Button>
          </ResponsiveDialogClose>
          <Button
            type="submit"
            form="change-password-form"
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save changes"}
          </Button>
        </ResponsiveDialogFooter>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
};

export default ChangePassword;
