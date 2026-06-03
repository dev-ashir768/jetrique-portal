import { AgentStatus, PaymentType } from "@/lib/constants";
import { PermissionDataType } from "./auth.types";

export interface UserRoleType {
  id: number;
  name: string;
  slug: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdBy: number | null;
  updatedBy: number | null;
  deletedBy: number | null;
  isActive: boolean;
}

export interface UserProfile {
  userInfo: {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    roleId: number;
    role: {
      id: number;
      slug: string;
      name: string;
    };
    agent: {
      id: number;
      fullName: string;
      companyName: string;
      phone: string;
      cnic: string;
      commission: number;
      paymentType: keyof typeof PaymentType;
      status: keyof typeof AgentStatus;
      agentStatusLogs: {
        status: keyof typeof AgentStatus;
        createdAt: string;
        changedBy: number;
        reason: string;
        agentId: number;
      }[];
    };
    status: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
    createdBy: number | null;
    updatedBy: number | null;
    deletedBy: number | null;
    isActive: boolean;
  };
  permissions: PermissionDataType[];
}
