import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";

import { healthRoutes } from "./routes/health.routes";
import { productsRoutes } from "./routes/products.routes";
import { aiRoutes } from "./routes/ai.routes";

export async function buildApp() {
  const app = Fastify({
    logger: true,
  });

  await app.register(helmet);

  await app.register(cors, {
    origin: process.env.WEB_ORIGIN ?? "http://localhost:3000",
  });

  await app.register(healthRoutes);
  await app.register(productsRoutes);
  await app.register(aiRoutes);

  return app;
}