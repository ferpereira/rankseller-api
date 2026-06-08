import "dotenv/config";
import { buildApp } from "./app";

async function bootstrap() {
  const app = await buildApp();

  const port = Number(process.env.PORT ?? 3333);

  try {
    await app.listen({
      port,
      host: "0.0.0.0",
    });

    console.log(`RankSeller API rodando na porta ${port}`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

bootstrap();