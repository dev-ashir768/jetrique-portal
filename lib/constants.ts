export const REGEX = {
  FORBIDDEN_CODE:
    /(<\?php|<script|function\s*\(|SELECT\s+|INSERT\s+|UPDATE\s+|DELETE\s+|DROP\s+|CREATE\s+|EXEC\s+|system\(|eval\(|require\(|import\s+|export\s+)/i,
  PHONE:
    /^(?:(?:\+|00)44|0)7(?:[45789]\d{2}|624)\d{6}$|^(?:\+1|1)?\s?\(?([2-9][0-8][0-9])\)?[-. ]?([2-9][0-9]{2})[-. ]?([0-9]{4})$|^(\+92|92|0|0092)?(3\d{2}|\d{3})?\d{7}$/,
} as const;

export const STORAGE_KEYS = {
  AUTH_STATE: "auth-storage",
  TOKEN: "access-token",
  REFRESH_TOKEN: "refresh-token",
} as const;

export const PUBLIC_ROUTES = {
  AUTH: {
    LOGIN: "/login",
    REGISTER: "/register",
    FORGOT_PASSWORD: "/forgot-password",
    RESET_PASSWORD: "/reset-password",
  },
} as const;

export const PROTECTED_ROUTES = {
  DASHBOARD: {
    HOME: "/",
    USERS: "/users",
    ROLES: "/roles",
    PERMISSIONS: "/permissions",
    MENUS: "/menus",
    AGENTS: "/agents",
    ADD_SUB_AGENT: "/agents/add",
  },
  
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh-access-token",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
    ME: "/auth/me",
  },
  USER_ROLES: "/role/lookup",
  MENUS: "/menus",
  ALL_MENUS: "/menus/all",
  USERS: "/users",
  PERMISSIONS: "/permissions",
  USER: {
    GET_PROFILE: "/profile",
    UPDATE_PROFILE: "/profile",
    CHANGE_PASSWORD: "/auth/change-password",
  },
  AGENTS: {
    GET_AGENTS: "/agent", 
    GET_AGENT_BY_ID: "/agent/:agentId",
    ADD_SUB_AGENTS: "/agent/sub-agent",
    UPDATE_STATUS: "/agent/status/:agentId",
    UPDATE_AGENT_FINANCE: "/agent/finance/:agentId",
  },
  AUDIT_TRAIL : {
    GET_COMMISSION_LOGS: "/audit-trail/get-commission-logs",
    GET_PAYMENT_TYPE_LOGS: "/audit-trail/get-payment-type-logs",
    GET_AGENT_STATUS_LOGS: "/audit-trail/get-agent-status-logs",
  }
};

export const QUERY_KEYS = {
  ME: "/auth/me",
  USER_ROLES: "user/role",
  GET_PROFILE: "/user/profile",
  GET_AGENTS: "/dashboard/agents",
  GET_AGENT_BY_ID: "/dashboard/agents/Id",
  COMMISSION_LOGS: "/audit-trail/commission-logs",
  PAYMENT_TYPE_LOGS: "/audit-trail/payment-type-logs",
  AGENT_STATUS_LOGS: "/audit-trail/agent-status-logs",
};

export const MUTATION_KEYS = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  LOGOUT: "/auth/logout",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  CREATE_MENU: "/menus",
  UPDATE_PROFILE: "/user/profile",
  CHANGE_PASSWORD: "/user/change-password",
  CREATE_SUB_AGENT: "/agent/sub-agent",
  UPDATE_AGENT_STATUS: "/dashboard/agent/status",
  UPDATE_AGENT_FINANCE: "/dashboard/agent/finance",
  
  
};

export const AgentStatus = {
  REJECTED: "REJECTED",
  APPROVED: "APPROVED",
  PENDING: "PENDING",
} as const;

export const MenuType = {
  MENU: "MENU",
  ACTION: "ACTION",
} as const;

export const PaymentType = {
  ONLINE: "ONLINE",
  // WALLET: "WALLET",
  // CREDIT: "CREDIT",
  // CASH: "CASH",
} as const;

export const UserRole = {
  SUPER_ADMIN: "super_admin",
  PSA: "psa",
  INDIVIDUAL_AGENT: "individual_agent",
  SUB_AGENT: "sub_agent",
} as const;
