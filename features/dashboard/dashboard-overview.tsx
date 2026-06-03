"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Users,
  Menu,
  FileText,
  Briefcase,
  MessageSquare,
  HelpCircle,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  description?: string;
  loading?: boolean;
}

const StatCard = ({
  title,
  value,
  icon,
  description,
  loading,
}: StatCardProps) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        {title}
      </CardTitle>
      <div className="text-muted-foreground">{icon}</div>
    </CardHeader>
    <CardContent>
      {loading ? (
        <Skeleton className="h-8 w-16" />
      ) : (
        <div className="text-2xl font-bold">{value}</div>
      )}
      {description && (
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      )}
    </CardContent>
  </Card>
);

// const CMS_SECTIONS = [
//   { label: "Hero", icon: <Sparkles className="h-4 w-4" />, href: "/cms/hero" },
//   { label: "Blog", icon: <FileText className="h-4 w-4" />, href: "/cms/blog" },
//   {
//     label: "Services",
//     icon: <Briefcase className="h-4 w-4" />,
//     href: "/cms/services",
//   },
//   {
//     label: "Features",
//     icon: <Star className="h-4 w-4" />,
//     href: "/cms/features",
//   },
//   {
//     label: "Stats",
//     icon: <BarChart2 className="h-4 w-4" />,
//     href: "/cms/stats",
//   },
//   {
//     label: "Testimonials",
//     icon: <MessageSquare className="h-4 w-4" />,
//     href: "/cms/testimonials",
//   },
//   {
//     label: "Pricing",
//     icon: <DollarSign className="h-4 w-4" />,
//     href: "/cms/pricing",
//   },
//   { label: "FAQ", icon: <HelpCircle className="h-4 w-4" />, href: "/cms/faq" },
//   { label: "CTA", icon: <Megaphone className="h-4 w-4" />, href: "/cms/cta" },
//   {
//     label: "Contact",
//     icon: <Phone className="h-4 w-4" />,
//     href: "/cms/contact",
//   },
//   {
//     label: "Social Media",
//     icon: <Link2 className="h-4 w-4" />,
//     href: "/cms/social-media",
//   },
//   {
//     label: "Working Hours",
//     icon: <Clock className="h-4 w-4" />,
//     href: "/cms/working-hours",
//   },
//   {
//     label: "Inquiry Form",
//     icon: <ClipboardList className="h-4 w-4" />,
//     href: "/cms/inquiry-form",
//   },
//   { label: "Footer", icon: <Menu className="h-4 w-4" />, href: "/cms/footer" },
//   {
//     label: "Client Logos",
//     icon: <Image className="h-4 w-4" />,
//     href: "/cms/client-logos",
//   },
// ];

const DashboardOverview = () => {
 
  

  return (
    <div className="p-4 space-y-6">
      {/* Stats Row — 6 requests total */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard
          title="Total Users"
          value={0}
          icon={<Users className="h-4 w-4" />}
          loading={true}
          description="Registered accounts"
        />
        <StatCard
          title="Menus"
          value={0}
          icon={<Menu className="h-4 w-4" />}
          loading={true}
          description="Navigation items"
        />
        <StatCard
          title="Blog Posts"
          value={0}
          icon={<FileText className="h-4 w-4" />}
          loading={true}
          description="Published posts"
        />
        <StatCard
          title="Services"
          value={0}
          icon={<Briefcase className="h-4 w-4" />}
          loading={true}
          description="Listed services"
        />
        <StatCard
          title="Testimonials"
          value={0}
          icon={<MessageSquare className="h-4 w-4" />}
          loading={true}
          description="Customer reviews"
        />
        <StatCard
          title="FAQs"
          value={0}
          icon={<HelpCircle className="h-4 w-4" />}
          loading={true}
          description="Question & answers"
        />
      </div>

      {/* CMS Quick Links — static, no extra requests */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            CMS Sections
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            Welcome to dashboard
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;
