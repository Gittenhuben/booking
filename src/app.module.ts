import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PostgresModule } from './common/postgres.module';

@Module({
  imports: [
    ConfigModule,
    PostgresModule
  ]
})
export class AppModule {}
