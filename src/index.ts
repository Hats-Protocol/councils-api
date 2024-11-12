import express from "express";
import { createHandler } from "graphql-http/lib/use/express";
import { buildSchema } from "graphql";
import { readFileSync } from "fs";
import { join } from "path";
import { resolvers } from "./resolvers";

const app = express();
const port = 4000;

const typeDefs = readFileSync(join(__dirname, "schema.graphql"), "utf8");
const schema = buildSchema(typeDefs);

app.use(
  "/graphql",
  createHandler({
    schema,
    rootValue: resolvers,
  })
);

app.listen(port, () => {
  console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
});
