import { FastifyInstance } from "fastify";
import { productService } from "../services/product.service";

export async function productsRoutes(app: FastifyInstance) {
  app.get("/products", async () => {
    return productService.list();
  });

  app.get("/products/:id", async (request, reply) => {
    const { id } = request.params as { id: string };

    const product = productService.findById(id);

    if (!product) {
      return reply.status(404).send({
        message: "Produto não encontrado",
      });
    }

    return product;
  });

  app.get("/dashboard/metrics", async () => {
    return productService.getDashboardMetrics();
  });
}