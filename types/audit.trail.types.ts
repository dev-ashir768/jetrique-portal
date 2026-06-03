import { AgentStatus, PaymentType } from "@/lib/constants";

export interface ComissionLogsTypes {
  id: number;
  agentId: number;
  oldCommission: number;
  newCommission: number;
  changedBy: number;
  reason: string;
  createdAt: string | null;
  agent: {
    id: number;
    companyName: string;
    fullName: string;
    email: string;
    phone: string;
    cnic: string;
    createdBy: number | null;
    role: {
      id: number;
      name: string;
      slug: string;
    };
  };
}

export interface PaymentTypeLogsTypes {
  id: number;
  agentId: number;
  oldPaymentType: keyof typeof PaymentType | null;
  newPaymentType: keyof typeof PaymentType;
  changedBy: number;
  reason: string;
  createdAt: string | null;
  agent: {
    id: number;
    companyName: string;
    fullName: string;
    email: string;
    phone: string;
    cnic: string;
    createdBy: number | null;
    role: {
      id: number;
      name: string;
      slug: string;
    };
  };
}

export interface AgentStatusLogsTypes {
  id: number;
  agentId: number;
  status: keyof typeof AgentStatus;
  changedBy: number | null;
  reason: string;
  createdAt: string | null;
  agent: {
    id: number;
    companyName: string;
    fullName: string;
    email: string;
    phone: string;
    cnic: string;
    createdBy: number | null;
    role: {
      id: number;
      name: string;
      slug: string;
    };
  };
}
