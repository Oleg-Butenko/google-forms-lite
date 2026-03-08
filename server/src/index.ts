import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";

const PORT = Number(process.env.PORT) || 4000;

async function main() {
	const app = express();

	const server = new ApolloServer({ typeDefs, resolvers });

	await server.start();

	app.use(cors({ origin: "http://localhost:3000" }));
	app.use(express.json());

	app.get("/health", (_req, res) => {
		res.json({ status: "ok", timestamp: new Date().toISOString() });
	});

	app.use("/graphql", expressMiddleware(server));

	app.listen(PORT, () => {
		console.log(`🚀 Server ready at: http://localhost:${PORT}`);
		console.log(`   GraphQL endpoint: http://localhost:${PORT}/graphql`);
		console.log(`   Health check:     http://localhost:${PORT}/health`);
	});
}

main().catch((err) => {
	console.error("Failed to start server:", err);
	process.exit(1);
});
