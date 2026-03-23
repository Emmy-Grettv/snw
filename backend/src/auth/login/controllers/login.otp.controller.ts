import { Controller, Post, Body } from '@nestjs/common';
import { OtpService } from '../services/login.otp.service';

@Controller('otp')
export class OtpController {
  constructor(private readonly otpService: OtpService) {}

  @Post('request')
  async requestOtp(@Body('phoneNumber') phoneNumber: string) {
    if (!phoneNumber) return { status: 'error', message: 'Phone number required' };
    await this.otpService.sendOtp(phoneNumber);
    return { status: 'success', message: 'OTP sent' };
  }
  

  @Post('verify')
  async verifyOtp(@Body() body: { phoneNumber: string; code: string }) {
    const { phoneNumber, code } = body;
    const valid = await this.otpService.verifyOtp(phoneNumber, code);
    return valid
      ? { status: 'success', message: 'OTP verified' }
      : { status: 'error', message: 'Invalid OTP' };
  }
}