import { FastifyInstance } from "fastify";
import {
  aiService,
  generateSuggestionSchema,
} from "../services/ai.service";

export async function aiRoutes(app: FastifyInstance) {
  app.post("/ai/generate-suggestion", async (request, reply) => {
    const parsedBody = generateSuggestionSchema.safeParse(request.body);

    if (!parsedBody.success) {
      return reply.status(400).send({
        message: "Dados inválidos",
        issues: parsedBody.error.flatten().fieldErrors,
      });
    }

    const suggestion = aiService.generateProductSuggestion(
      parsedBody.data.productId
    );

    if (!suggestion) {
      return reply.status(404).send({
        message: "Produto não encontrado para gerar sugestão",
      });
    }

    return suggestion;
  });
}