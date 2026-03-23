import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApplicationService } from './application.service';
import { SubmitApplicationDto } from './dto/submit-application.dto';

@Controller('application')
export class ApplicationController {
  constructor(private readonly applicationService: ApplicationService) {}

  @Post('submit')
  @HttpCode(HttpStatus.CREATED)
  async submitApplication(@Body() submitApplicationDto: SubmitApplicationDto) {
    return this.applicationService.submitApplication(submitApplicationDto);
  }
}
