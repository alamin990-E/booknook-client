import { authClient } from "./auth-client";

const getTokenFormClient = async () => {
  const { data } = await authClient.token();
  const token = data?.token;

  return token;
};

export default getTokenFormClient;
