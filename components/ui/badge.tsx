import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        present:
          "border-transparent bg-[#d1fae5] text-[#065f46] hover:bg-[#a7f3d0]",
        on_time:
          "border-transparent bg-[#d1fae5] text-[#065f46] hover:bg-[#a7f3d0]",
        active:
          "border-transparent bg-[#d1fae5] text-[#065f46] hover:bg-[#a7f3d0]",
        approved:
          "border-transparent bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]",
        resolved:
          "border-transparent bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]",
        leave:
          "border-transparent bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]",
        physical:
          "border-transparent bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]",

        absent:
          "border-transparent bg-[#ffe4e6] text-[#9f1239] hover:bg-[#fecdd3]",
        sick: "border-transparent bg-[#ffe4e6] text-[#9f1239] hover:bg-[#fecdd3]",
        missed_check_in:
          "border-transparent bg-[#ffe4e6] text-[#9f1239] hover:bg-[#fecdd3]",
        missed_check_out:
          "border-transparent bg-[#ffe4e6] text-[#9f1239] hover:bg-[#fecdd3]",
        both: "border-transparent bg-[#ffe4e6] text-[#9f1239] hover:bg-[#fecdd3]",
        inactive:
          "border-transparent bg-[#ffe4e6] text-[#9f1239] hover:bg-[#fecdd3]",
        rejected:
          "border-transparent bg-[#fee2e2] text-[#991b1b] hover:bg-[#fecaca]",
        replacement:
          "border-transparent bg-[#fee2e2] text-[#991b1b] hover:bg-[#fecaca]",
        pending:
          "border-transparent bg-[#fcedd7] text-[#eea439] hover:bg-[#fcedd7]",
        late: "border-transparent bg-[#ffedd5] text-[#9a3412] hover:bg-[#fed7aa]",
        early_leave:
          "border-transparent bg-[#ffedd5] text-[#9a3412] hover:bg-[#fed7aa]",
        early_go:
          "border-transparent bg-[#ffedd5] text-[#9a3412] hover:bg-[#fed7aa]",
        wrong_time:
          "border-transparent bg-[#ffedd5] text-[#9a3412] hover:bg-[#fed7aa]",
        half_day:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        overtime:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        scheduled:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        manual:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        repair:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        power_issue:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        ac: "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        light:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",

        new: "border-transparent bg-[#dbeafe] text-[#1e40af] hover:bg-[#bfdbfe]",
        in_progress:
          "border-transparent bg-[#dbeafe] text-[#1e40af] hover:bg-[#bfdbfe]",
        issue:
          "border-transparent bg-[#dbeafe] text-[#1e40af] hover:bg-[#bfdbfe]",
        complaint:
          "border-transparent bg-[#dbeafe] text-[#1e40af] hover:bg-[#bfdbfe]",
        online:
          "border-transparent bg-[#dbeafe] text-[#1e40af] hover:bg-[#bfdbfe]",
        work_from_home:
          "border-transparent bg-[#e0f2fe] text-[#075985] hover:bg-[#bae6fd]",
        network:
          "border-transparent bg-[#ecfeff] text-[#155e75] hover:bg-[#cffafe]",
        internet_issue:
          "border-transparent bg-[#ecfeff] text-[#155e75] hover:bg-[#cffafe]",
        vpn_issue:
          "border-transparent bg-[#ecfeff] text-[#155e75] hover:bg-[#cffafe]",
        email_issue:
          "border-transparent bg-[#ecfeff] text-[#155e75] hover:bg-[#cffafe]",
        software:
          "border-transparent bg-[#ccfbf1] text-[#115e59] hover:bg-[#99f6e4]",
        software_installation:
          "border-transparent bg-[#ccfbf1] text-[#115e59] hover:bg-[#99f6e4]",
        software_error:
          "border-transparent bg-[#ccfbf1] text-[#115e59] hover:bg-[#99f6e4]",

        assets:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        hardware:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        laptop:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        desktop:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        monitor:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        hard_drive:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        charger:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        office_facility:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        return:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        mouse:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        keyboard:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        printer:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        scanner:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        projector:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        annual:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        casual:
          "border-transparent bg-[#ede9fe] text-[#5b21b6] hover:bg-[#ddd6fe]",

        desk: "border-transparent bg-[#e2e8f0] text-[#1e293b] hover:bg-[#cbd5e1]",
        chair:
          "border-transparent bg-[#e2e8f0] text-[#1e293b] hover:bg-[#cbd5e1]",
        other:
          "border-transparent bg-[#f1f5f9] text-[#334155] hover:bg-[#e2e8f0]",
        weekend:
          "border-transparent bg-[#f1f5f9] text-[#334155] hover:bg-[#e2e8f0]",
        holiday:
          "border-transparent bg-[#fce7f3] text-[#9d174d] hover:bg-[#fbcfe8]",

        read: "border-transparent bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]",
        unread:
          "border-transparent bg-[#eff6ff] text-[#1e40af] font-semibold hover:bg-[#dbeafe]",

        low: "border-transparent bg-[#f0fdf4] text-[#166534] hover:bg-[#dcfce7]",
        medium:
          "border-transparent bg-[#fffbeb] text-[#92400e] hover:bg-[#fef3c7]",
        high: "border-transparent bg-[#fff1f1] text-[#991b1b] hover:bg-[#fee2e2]",
        alert:
          "border-transparent bg-[#7f1d1d] text-[#ffffff] hover:bg-[#991b1b]",
        teamlist:
          "border-transparent bg-[#fff7ed] text-[#9a3412] hover:bg-[#ffedd5]",
        hrm: "border-transparent bg-[#faf5ff] text-[#6b21a8] font-bold hover:bg-[#f3e8ff]",

        on_hold:
          "border-transparent bg-[#fffbeb] text-[#92400e] hover:bg-[#fef3c7]",
        completed:
          "border-transparent bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]",
        archived:
          "border-transparent bg-[#f3f4f6] text-[#374151] hover:bg-[#e5e7eb]",
        hour: "border-transparent bg-[#eef2ff] text-[#3730a3] hover:bg-[#e0e7ff]",
        day: "border-transparent bg-[#ecfeff] text-[#155e75] hover:bg-[#cffafe]",
        minute:
          "border-transparent bg-[#f0fdf4] text-[#166534] hover:bg-[#dcfce7]",

        in_process:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        to_do:
          "border-transparent bg-[#f3f4f6] text-[#374151] hover:bg-[#e5e7eb]",
        issues:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",
        contacted:
          "border-transparent bg-[#e0f2fe] text-[#075985] hover:bg-[#bae6fd]",

        qualified:
          "border-transparent bg-[#ede9fe] text-[#5b21b6] hover:bg-[#ddd6fe]",

        converted:
          "border-transparent bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]",

        lost: "border-transparent bg-[#fee2e2] text-[#991b1b] hover:bg-[#fecaca]",
        assigned:
          "border-transparent bg-[#e0e7ff] text-[#3730a3] hover:bg-[#c7d2fe]",
        open: "border-transparent bg-[#dbeafe] text-[#1e40af] hover:bg-[#bfdbfe]",
        closed:
          "border-transparent bg-[#f3f4f6] text-[#374151] hover:bg-[#e5e7eb]",
        reopened:
          "border-transparent bg-[#fff7ed] text-[#9a3412] hover:bg-[#ffedd5]",
        incident:
          "border-transparent bg-[#fff1f1] text-[#991b1b] hover:bg-[#fee2e2]",
        bug: "border-transparent bg-[#fff1f1] text-[#991b1b] hover:bg-[#fee2e2]",

        change_request:
          "border-transparent bg-[#fef9c3] text-[#854d0e] hover:bg-[#fef08a]",

        feature:
          "border-transparent bg-[#f0fdf4] text-[#166534] hover:bg-[#dcfce7]",

        support:
          "border-transparent bg-[#eff6ff] text-[#1e40af] hover:bg-[#dbeafe]",
      },
      size: {
        "badge-lg":
          "h-7 min-w-[76px] rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "badge-lg",
    },
  },
);

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
