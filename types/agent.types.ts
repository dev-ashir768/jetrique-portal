import { AgentStatus } from "@/lib/constants";

export interface AgentTypes {
  id: number;
  fullName: string;
  email: string;
  companyName: string | null;
  phone: string;
  cnic: string;
  commission: number;
  paymentType: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdBy: number | null;
  updatedBy: number | null;
  deletedBy: number | null;
  approvedBy: number | null;
  approvedAt: string | null;
  isActive: boolean;
  status: keyof typeof AgentStatus;
  roleId: number;
  psaId: number;
  role: {
    id: number;
    name: string;
    slug: string;
  };
  psa: {
    id: number;
    fullName: string;
    email: string;
  };
}

