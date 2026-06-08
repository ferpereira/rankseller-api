import { mockProducts } from "../data/mockProducts.js";

export const productService = {
  list() {
    return mockProducts;
  },

  findById(id: string) {
    return mockProducts.find((product) => product.id === id);
  },

  getDashboardMetrics() {
    const totalProducts = mockProducts.length;

    const criticalProducts = mockProducts.filter(
      (product) => product.status === "critical"
    ).length;

    const weakProducts = mockProducts.filter(
      (product) => product.status === "weak"
    ).length;

    const optimizedProducts = mockProducts.filter(
      (product) => product.status === "optimized"
    ).length;

    const averageScore =
      mockProducts.reduce((total, product) => total + product.organicScore, 0) /
      totalProducts;

    const totalVisits = mockProducts.reduce(
      (total, product) => total + product.visits,
      0
    );

    const totalSales = mockProducts.reduce(
      (total, product) => total + product.sales,
      0
    );

    const opportunities = [...mockProducts].sort(
      (a, b) => a.organicScore - b.organicScore
    );

    return {
      totalProducts,
      criticalProducts,
      weakProducts,
      optimizedProducts,
      averageScore: Number(averageScore.toFixed(0)),
      totalVisits,
      totalSales,
      opportunities,
      estimatedAdsSavings: 780,
      suggestedOptimizations: 12,
      estimatedImpact: "Alto",
    };
  },
};