import Image from "next/image";
import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="min-h-svh grid lg:grid-cols-2">
      {/* ── Left Panel — Branding ── */}
      <div
        className="relative hidden lg:flex flex-col justify-between p-10 overflow-hidden"
        style={{ background: "#1a1a19" }}
      >
        {/* Background orbs */}
        <div
          className="absolute -top-32 -left-32 h-96 w-96 rounded-full blur-3xl opacity-20"
          style={{ background: "#bae900" }}
        />
        <div
          className="absolute -bottom-40 -right-20 h-80 w-80 rounded-full blur-3xl opacity-10"
          style={{ background: "#bae900" }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <Image
            src="/logos/Jetrique-Final-Logo.png"
            alt="/logo.png"
            width={180}
            height={50}
            priority
            className="brightness-0 invert"
          />
        </div>

        {/* Quote */}
        <div className="relative z-10 space-y-4">
          <blockquote>
            <p
              className="text-4xl font-bold leading-snug font-primary"
              style={{ color: "#FCFBF7" }}
            >
              Track your bookings.
              <br />
              <span style={{ color: "#bae900" }}>Manage your flights.</span>
            </p>
          </blockquote>
          <p className="text-base" style={{ color: "#bae900" }}>
            Bridge the gap from data to growth with real-time marketing
            insights.
          </p>
        </div>

        {/* Stats footer */}
        <div className="relative z-10 flex gap-8">
          {[
            { label: "Active Users", value: "48K+" },
            { label: "Avg. Rank Score", value: "88/100" },
            { label: "Uptime", value: "99.9%" },
          ].map((s) => (
            <div key={s.label}>
              <p
                className="text-xl font-bold font-primary"
                style={{ color: "#bae900" }}
              >
                {s.value}
              </p>
              <p className="text-xs" style={{ color: "#A8A89E" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Panel — Form ── */}
      <div className="flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </section>
  );
};

export default AuthLayout;
