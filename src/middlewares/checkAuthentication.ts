import logger from "@/config/logger";
import Token from "../utils/token";

const checkAuthentication = async (
  request: any,
  silent = false,
) => {
  try {
    const token = request.headers["authorization"];

    if (!token) {
      throw new Error("UNAUTHORIZED");
    }

    const tokenWithoutBearer = token.startsWith("Bearer")
      ? token.replace(/^Bearer\s+/i, "")
      : token;

    const decoded = await Token.verify(tokenWithoutBearer);

    if (!decoded) {
      throw new Error("UNAUTHORIZED");
    }

    request.user = decoded;
    logger.info("Authenticated user:");
    return;
  } catch (err: any) {
    if (!silent) {
      logger.error(err);
    }
    throw new Error(err.message || "Unauthorized");
  }
};
export default checkAuthentication;