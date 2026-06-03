import Image from "next/image";
import ForgotPasswordForm from "@/features/auth/forgot-password-form";

const ForgotPasswordPage = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        {/* Mobile logo */}
        <div className="mb-6 lg:hidden">
          <Image
            src="/logos/Jetrique%20Final%20Logo.png"
            alt="jetrique"
            width={180}
            height={50}
            priority
          />
        </div>

        <h1 className="text-2xl font-bold tracking-wider font-primary">
          Forgot your password?
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email address and we&apos;ll send you a link to reset it.
        </p>
      </div>

      {/* Form */}
      <ForgotPasswordForm />
    </div>
  );
};

export default ForgotPasswordPage;
