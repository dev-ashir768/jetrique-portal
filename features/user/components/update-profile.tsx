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

import { profileSchema, UpdateProfileFormType } from "@/schema/user.schema";
import { UserMutation } from "../hooks/user.mutations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { UserQueries } from "../hooks/user.queries";

interface UpdateProfileProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const UpdateProfile = ({ open, onOpenChange }: UpdateProfileProps) => {
  const { data: profile } = UserQueries.useGetProfile();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProfileFormType>({
    resolver: zodResolver(profileSchema.updateProfile),
    values: {
      fullName: profile?.data?.userInfo?.fullName,
      phone: profile?.data?.userInfo?.phone,
      companyName: profile?.data?.userInfo?.agent?.companyName,
    },
  });

  const { mutate, isPending } = UserMutation.useUpdateProfile();

  const onSubmit = (data: UpdateProfileFormType) => {
    mutate(data);
  };

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <ResponsiveDialogContent>
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>Update Profile</ResponsiveDialogTitle>
          <ResponsiveDialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </ResponsiveDialogDescription>
        </ResponsiveDialogHeader>
        <form
          id="update-profile-form"
          className="w-full flex flex-col gap-5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel>Full Name</FieldLabel>

              <div className="">
                <Input
                  {...register("fullName")}
                  placeholder="Enter full name"
                  className="pr-10"
                />
              </div>

              {errors.fullName && <FieldError errors={[errors.fullName]} />}
            </Field>
          </FieldGroup>

          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel>Phone</FieldLabel>
              <div className="relative">
                <Input
                  {...register("phone")}
                  placeholder="Enter phone"
                  className="pr-10"
                />
              </div>
              {errors.phone && <FieldError errors={[errors.phone]} />}
            </Field>
          </FieldGroup>
          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel>Company Name</FieldLabel>
              <div className="relative">
                <Input
                  {...register("companyName")}
                  placeholder="Enter company name"
                  className="pr-10"
                />
              </div>
              {errors.companyName && (
                <FieldError errors={[errors.companyName]} />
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
          <Button type="submit" form="update-profile-form" disabled={isPending}>
            {isPending ? "Saving..." : "Save changes"}
          </Button>
        </ResponsiveDialogFooter>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
};

export default UpdateProfile;
