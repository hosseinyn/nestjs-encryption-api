import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Sha256Controller } from './sha256/sha256.controller';
import { AesController } from './aes/aes.controller';

@Module({
  imports: [],
  controllers: [AppController, Sha256Controller, AesController],
  providers: [AppService],
})
export class AppModule {}
