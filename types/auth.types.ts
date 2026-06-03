import { AgentStatus } from "@/lib/constants";

export interface LoginDataType {
  userInfo: {
    id: number;
    fullName: string;
    email: string;
    role: {
      id: number;
      slug: string;
      name: string;
    };
    agent: null;
    status: keyof typeof AgentStatus;
  };
  accessToken: string;
  refreshToken: string;
  createdAt: string | null;
  updatedAt: string | null;
  deletedAt: string | null;
  createdBy: number | null;
  updatedBy: number | null;
  deletedBy: number | null;
  isActive: boolean;
}

export interface RefreshTokenResponse {
  status: number;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
  }[];
}

export interface PermissionDataType {
  id: number;
  name: string;
  slug: string;
  url: string;
  description: string;
  icon: string;
  type: string;
  parentId: number ;
  createdAt: string | null;
  updatedAt: string | null;
  deletedAt: string | null;
  createdBy: number | null;
  updatedBy: number | null;
  deletedBy: number | null;
  isActive: boolean;
  roleId: number;
};


export interface MeDataType {
  userInfo: {
    id: number;
    fullName: string;
    email: string;
    role: {
      id: number;
      slug: string;
      name: string;
    };
    agent: null;
    status: keyof typeof AgentStatus;
  };
  permissions?: PermissionDataType[];
  createdAt: string | null;
  updatedAt: string | null;
  deletedAt: string | null;
  createdBy: number | null;
  updatedBy: number | null;
  deletedBy: number | null;
  isActive: boolean;
}

// APIResponse<LoginDataType>
