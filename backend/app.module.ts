import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';

import { ApplicationModule } from './src/application/application.module';

import { Applicant } from './src/entities/applicant.entity';
import { Employment } from './src/entities/employment.entity';
import { Medical } from './src/entities/medical.entity';
import { Beneficiary } from './src/entities/beneficiary.entity';
import { Declaration } from './src/entities/declaration.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || '123',
      database: process.env.DB_DATABASE || 'medical_insurance',
      entities: [Applicant, Employment, Medical, Beneficiary, Declaration],
      synchronize: process.env.NODE_ENV !== 'production',
      logging: false,
      retryAttempts: 0, // Disable retry for faster startup
    }),
    ApplicationModule,
  ],
  providers: [
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    },
  ],
})
export class AppModule {}