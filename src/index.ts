import express from "express";
import { readFileSync } from "fs";
import { join } from "path";
import { resolvers } from "./resolvers";
import { createYoga, createSchema } from "graphql-yoga";
import { getAuthenticatedUserWallet } from "./authMiddleware";

const app = express();
const port = process.env.PORT || 4000;

const typeDefs = readFileSync(join(__dirname, "schema.graphql"), "utf8");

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
      //console.log("userWallet", userWallet);
      return { user: userWallet };
    }
  },
});

app.use("/graphql", yoga);

app.listen(port, () => {
  console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
});
