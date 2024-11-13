import express from "express";
import { readFileSync } from "fs";
import { join } from "path";
import { resolvers } from "./resolvers";
import { createYoga, createSchema } from "graphql-yoga";

const app = express();
const port = 4000;

const typeDefs = readFileSync(join(__dirname, "schema.graphql"), "utf8");

// Create a Yoga server instance
const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers,
  }),
});

// Use Yoga as a middleware in Express
app.use("/graphql", yoga);

app.listen(port, () => {
  console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
});
