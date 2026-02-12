import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Serve files from /public so http://localhost:3000/login.html works
  app.useStaticAssets(join(__dirname, '..', 'public'));

  // If your frontend fetches to http://localhost:3000, this is fine;
  // if using cross-origin requests, enable CORS:
  // app.enableCors();

  // Use dynamic port from environment variable or fallback to 3000
  const port = process.env.PORT ? Number(process.env.PORT) : 3000;

  await app.listen(port);

  // Log the URL for convenience
  console.log(`Application is running on: http://localhost:${port}`);
  console.log(`You can access login.html at: http://localhost:${port}/login.html`);
}
bootstrap();
