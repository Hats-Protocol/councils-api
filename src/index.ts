import express from "express";
import { readFileSync } from "fs";
import { join } from "path";
import { createYoga, createSchema } from "graphql-yoga";

import { resolvers } from "./resolvers";
import { getAuthenticatedUserWallet } from "./authMiddleware";

const app = express();
const port = process.env.PORT || 4000;

const typeDefs = readFileSync(join(__dirname, "schema.graphql"), "utf8");

const INTERNAL_API_KEY = process.env.INTERNAL_API_KEY;
if (!INTERNAL_API_KEY) throw new Error("INTERNAL_API_KEY is not set");

// Create a Yoga server instance
const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers,
  }),
  context: async ({ request }) => {
    const token = request.headers.get("authorization");
    // console.log("token", token);
    if (token) {
      const userWallet = await getAuthenticatedUserWallet(token);
      const internalToken = token.split("Bearer ")[1];
      if (internalToken === INTERNAL_API_KEY) {
        return { user: userWallet, token: internalToken };
      }
      //console.log("userWallet", userWallet);
      return { user: userWallet };
    }
  },
  plugins: [],
});

app.use("/graphql", yoga);

app.listen(port, () => {
  console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
});
