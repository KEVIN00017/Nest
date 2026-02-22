import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import dotenv from 'dotenv'

dotenv.config()


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT:number=Number(process.env.PORT);
  console.log(PORT)
  await app.listen(PORT,()=>{
    console.log(`Server Rodando na Porta ${PORT}`)
  });
}
bootstrap();