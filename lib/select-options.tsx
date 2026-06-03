import { AgentStatus, PaymentType } from "./constants";

export const paymentTypeOptions = Object.entries(PaymentType).map(
  ([key, value]) => ({
    label: key.replaceAll("_", " "),
    value: value,
  }),
);

  export const agentStatusOptions = Object.entries(AgentStatus).map(
    ([key, value]) => ({
      label: key.replaceAll("_", " "),
      value: value,
    }),
  );
