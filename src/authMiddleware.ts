import { Request, Response, NextFunction } from "express";
import { PrivyClient } from "@privy-io/server-auth";

export const authenticateJWT = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const privyClient = new PrivyClient(
    process.env.PRIVY_APP_ID as string,
    process.env.PRIVY_APP_SECRET as string
  );

  try {
    const authHeader = req.headers.authorization;
    if (authHeader !== undefined) {
      const token = authHeader.split(" ")[1];

      const verifiedClaims = await privyClient.verifyAuthToken(token);
      res.locals.user = verifiedClaims.userId;
    }
    next();
  } catch (error) {
    console.log(`Token verification failed with error ${error}.`);
    next();
  }
};

export const getAuthenticatedUserId = async (token: string) => {
  try {
    const privyClient = new PrivyClient(
      process.env.PRIVY_APP_ID as string,
      process.env.PRIVY_APP_SECRET as string
    );

    const verifiedClaims = await privyClient.verifyAuthToken(token);
    return verifiedClaims.userId;
  } catch (error) {
    console.log(`Token verification failed with error ${error}.`);
    return null;
  }
};
