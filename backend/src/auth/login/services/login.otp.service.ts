import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Otp } from '../entity/otp.entity';

@Injectable()
export class OtpService {
  constructor(
    @InjectRepository(Otp)
    private readonly otpRepository: Repository<Otp>,
  ) {}

  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async sendOtp(phoneNumber: string): Promise<Otp> {
    const code = this.generateOtp();
    const otp = this.otpRepository.create({ phoneNumber, code });
    await this.otpRepository.save(otp);

    // TODO: Integrate SMS API here
    console.log(`OTP for ${phoneNumber}: ${code}`);

    return otp;
  }

  async verifyOtp(phoneNumber: string, code: string): Promise<boolean> {
    const otp = await this.otpRepository.findOne({ where: { phoneNumber, code, verified: false } });
    if (!otp) return false;

    otp.verified = true;
    await this.otpRepository.save(otp);
    return true;
  }
}