import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const getTokenFromServer = async () => {
  try {
    const jwtToken = await auth.api.getToken({
      headers: await headers(),
    });
    return jwtToken?.token || null;
  } catch (error) {
    console.error("getTokenFromServer error:", error?.message || error);
    return null;
  }
};

export default getTokenFromServer;