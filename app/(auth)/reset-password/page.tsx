import ResetPasswordForm from "@/features/auth/reset-password-form";
import Image from "next/image";

const ResetPasswordPage = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        {/* Mobile logo */}
        <div className="mb-6 lg:hidden">
          <Image
            src="/logos/Jetrique-Final-Logo.png"
            alt="/logo.png"
            width={180}
            height={50}
            priority
          />
        </div>

        <h1 className="text-2xl font-bold tracking-wider font-primary">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your new password to continue.
        </p>
      </div>

      {/* Form */}
      <ResetPasswordForm />
    </div>
  );
};

export default ResetPasswordPage;
