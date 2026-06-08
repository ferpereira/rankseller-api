import { z } from "zod";
import { productService } from "./product.service.js";

export const generateSuggestionSchema = z.object({
  productId: z.string().min(1, "productId é obrigatório"),
});

export const aiService = {
  generateProductSuggestion(productId: string) {
    const product = productService.findById(productId);

    if (!product) {
      return null;
    }

    return {
      productId: product.id,
      currentTitle: product.currentTitle,
      suggestedTitle: product.suggestedTitle,
      currentDescription: product.currentDescription,
      suggestedDescription: product.suggestedDescription,
      organicScoreBefore: product.organicScore,
      organicScoreAfter: Math.min(product.organicScore + 18, 100),
      recommendations: [
        "Melhorar o título com termos de intenção de compra",
        "Adicionar atributos técnicos obrigatórios",
        "Expandir a descrição com benefícios e dúvidas frequentes",
        "Revisar a imagem principal para melhorar taxa de clique",
      ],
      confidence: 0.87,
    };
  },
};