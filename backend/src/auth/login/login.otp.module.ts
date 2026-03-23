import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OtpController } from './controllers/login.otp.controller';
import { OtpService } from './services/login.otp.service';
import { Otp } from './entity/otp.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Otp])],
  controllers: [OtpController],
  providers: [OtpService],
})
export class UsersModule {}