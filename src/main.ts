import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false,
  });

  app.setGlobalPrefix('/api');

  app.enableCors({
    origin: ['http://localhost:3001'], // Frontend URL
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  await app.listen(process.env.PORT!);
}
bootstrap()
  .then(() => console.log(process.env.BETTER_AUTH_URL))
  .catch((err) => console.log(err));
