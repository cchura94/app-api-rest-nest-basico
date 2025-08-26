import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  console.log("INICIANDO APP...")

  // swagger

  const config = new DocumentBuilder()
      .setTitle("Api Documentación Productos")
      .setDescription("Esta api es un ejemplo de Nest")
      .build();
  
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);
  // http://127.0.0.1:3000/docs
  // end swagger

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
