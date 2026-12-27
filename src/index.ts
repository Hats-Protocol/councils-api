import express from "express";
import { readFileSync } from "fs";
import { join } from "path";
import { createYoga, createSchema } from "graphql-yoga";

import { Context } from "./authorization";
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
  context: async ({ request }): Promise<Context> => {
    const token = request.headers.get("authorization")?.replace(/^Bearer /, "");
    if (!token) return { viewer: { kind: "anonymous" } };
    if (token === INTERNAL_API_KEY) return { viewer: { kind: "internal" } };

    const address = await getAuthenticatedUserWallet(token);
    return { viewer: address ? { kind: "wallet", address } : { kind: "anonymous" } };
  },
  plugins: [],
});

app.use("/graphql", yoga);

app.listen(port, () => {
  console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
});
