import { FastifyInstance } from "fastify";

export async function healthRoutes(app: FastifyInstance) {
  app.get("/", async () => {
    return {
      name: "RankSeller API",
      status: "online",
      version: "1.0.0",
      endpoints: {
        health: "/health",
        products: "/products",
        productById: "/products/:id",
        dashboardMetrics: "/dashboard/metrics",
        aiSuggestion: "POST /ai/generate-suggestion",
      },
    };
  });

  app.get("/health", async () => {
    return {
      status: "ok",
      service: "rankseller-api",
      timestamp: new Date().toISOString(),
    };
  });
}