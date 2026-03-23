import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Applicant } from '../entities/applicant.entity';
import { Employment } from '../entities/employment.entity';
import { Medical } from '../entities/medical.entity';
import { Beneficiary } from '../entities/beneficiary.entity';
import { Declaration } from '../entities/declaration.entity';
import { SubmitApplicationDto } from './dto/submit-application.dto';

@Injectable()
export class ApplicationService {
  constructor(
    @InjectRepository(Applicant)
    private readonly applicantRepository: Repository<Applicant>,
    @InjectRepository(Employment)
    private readonly employmentRepository: Repository<Employment>,
    @InjectRepository(Medical)
    private readonly medicalRepository: Repository<Medical>,
    @InjectRepository(Beneficiary)
    private readonly beneficiaryRepository: Repository<Beneficiary>,
    @InjectRepository(Declaration)
    private readonly declarationRepository: Repository<Declaration>,
  ) {}

  async submitApplication(submitApplicationDto: SubmitApplicationDto): Promise<{ message: string; applicationId: string }> {
    // Validate beneficiary percentages don't exceed 100%
    const totalPercentage = submitApplicationDto.beneficiaries.reduce((sum, b) => sum + b.percentage, 0);
    if (totalPercentage > 100) {
      throw new BadRequestException('Total beneficiary percentage cannot exceed 100%');
    }

    // Check if applicant with this national ID already exists
    const existingApplicant = await this.applicantRepository.findOne({
      where: { nationalId: submitApplicationDto.nationalId },
    });

    if (existingApplicant) {
      throw new BadRequestException('An application with this national ID already exists');
    }

    try {
      // Create applicant
      const applicant = this.applicantRepository.create({
        nationalId: submitApplicationDto.nationalId,
        fullName: submitApplicationDto.fullName,
        dateOfBirth: new Date(submitApplicationDto.dateOfBirth),
        gender: submitApplicationDto.gender,
        maritalStatus: submitApplicationDto.maritalStatus,
        height: submitApplicationDto.height,
        weight: submitApplicationDto.weight,
        mobileNumber: submitApplicationDto.mobileNumber,
        emailAddress: submitApplicationDto.emailAddress,
        residentialAddress: submitApplicationDto.residentialAddress,
      });
      
      const savedApplicant = await this.applicantRepository.save(applicant);

      // Create employment record
      const employment = this.employmentRepository.create({
        companyName: submitApplicationDto.employment.companyName,
        employeeNumber: submitApplicationDto.employment.employeeNumber,
        jobOccupation: submitApplicationDto.employment.jobOccupation,
        dateOfJoining: submitApplicationDto.employment.dateOfJoining ? new Date(submitApplicationDto.employment.dateOfJoining) : new Date(),
        salary: submitApplicationDto.employment.salary,
        applicantId: savedApplicant.id,
      });
      await this.employmentRepository.save(employment);

      // Create medical record
      const medical = this.medicalRepository.create({
        conditions: submitApplicationDto.medical.conditions || '',
        allergies: submitApplicationDto.medical.allergies || '',
        applicantId: savedApplicant.id,
      });
      await this.medicalRepository.save(medical);

      // Create beneficiaries
      const beneficiaries = submitApplicationDto.beneficiaries.map(beneficiary =>
        this.beneficiaryRepository.create({
          name: beneficiary.name,
          relationship: beneficiary.relationship,
          percentage: beneficiary.percentage,
          nationalId: beneficiary.nationalId,
          contact: beneficiary.contact,
          applicantId: savedApplicant.id,
        })
      );
      await this.beneficiaryRepository.save(beneficiaries);

      // Create declaration
      const declaration = this.declarationRepository.create({
        agreed: submitApplicationDto.declaration.agreed,
        signedAt: submitApplicationDto.declaration.signedAt ? new Date(submitApplicationDto.declaration.signedAt) : new Date(),
        applicantId: savedApplicant.id,
      });
      await this.declarationRepository.save(declaration);

      return {
        message: 'Application submitted successfully',
        applicationId: savedApplicant.id,
      };
    } catch (error) {
      // In case of any error, you might want to implement rollback logic
      throw new BadRequestException(`Failed to submit application: ${error.message}`);
    }
  }
}
