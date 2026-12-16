import { authClient } from "./auth-client";

const getTokenFormClient = async () => {
  try {
    const { data, error } = await authClient.token();
    if (error) {
      console.error("getTokenFormClient error:", error?.message || error);
      return null;
    }
    return data?.token || null;
  } catch (error) {
    console.error("getTokenFormClient exception:", error?.message || error);
    return null;
  }
};

export default getTokenFormClient;