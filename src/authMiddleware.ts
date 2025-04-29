import { Request, Response, NextFunction } from "express";
import { PrivyClient } from "@privy-io/server-auth";

// TODO handle role based access

export const authenticateJWT = async (req: Request, res: Response, next: NextFunction) => {
  const privyClient = new PrivyClient(process.env.PRIVY_APP_ID as string, process.env.PRIVY_APP_SECRET as string);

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

export const getAuthenticatedUserWallet = async (token: string) => {
  try {
    const privyClient = new PrivyClient(process.env.PRIVY_APP_ID as string, process.env.PRIVY_APP_SECRET as string);

    const verifiedClaims = await privyClient.verifyAuthToken(token);
    const user = await privyClient.getUser(verifiedClaims.userId);
    return user.wallet?.address;
  } catch (error) {
    console.log(`Token verification failed with error ${error}.`);
    return null;
  }
};
