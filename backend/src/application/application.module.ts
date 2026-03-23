import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationService } from './application.service';
import { ApplicationController } from './application.controller';
import { Applicant } from '../entities/applicant.entity';
import { Employment } from '../entities/employment.entity';
import { Medical } from '../entities/medical.entity';
import { Beneficiary } from '../entities/beneficiary.entity';
import { Declaration } from '../entities/declaration.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Applicant,
      Employment,
      Medical,
      Beneficiary,
      Declaration,
    ]),
  ],
  controllers: [ApplicationController],
  providers: [ApplicationService],
})
export class ApplicationModule {}
