import { IsString, IsDate, IsDateString, IsNumber, IsEnum, IsNotEmpty, IsOptional, Min, Max, IsArray, ValidateNested, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other'
}

export enum MaritalStatus {
  SINGLE = 'single',
  MARRIED = 'married',
  DIVORCED = 'divorced',
  WIDOWED = 'widowed'
}

export class BeneficiaryDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  relationship: string;

  @IsNumber()
  @Min(1)
  @Max(100)
  @IsNotEmpty()
  percentage: number;

  @IsString()
  @IsOptional()
  nationalId?: string;

  @IsString()
  @IsOptional()
  contact?: string;
}

export class EmploymentDto {
  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsString()
  @IsOptional()
  employeeNumber?: string;

  @IsString()
  @IsNotEmpty()
  jobOccupation: string;

  @IsDateString()
  @IsOptional()
  dateOfJoining?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  salary?: number;
}

export class MedicalDto {
  @IsString()
  @IsOptional()
  conditions: string;

  @IsString()
  @IsOptional()
  allergies: string;
}

export class DeclarationDto {
  @IsBoolean()
  @IsNotEmpty()
  agreed: boolean;

  @IsString()
  @IsOptional()
  signedAt?: string;
}

export class SubmitApplicationDto {
  // Applicant Information
  @IsString()
  @IsNotEmpty()
  nationalId: string;

  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsString()
  @IsNotEmpty()
  dateOfBirth: string;

  @IsEnum(Gender)
  @IsNotEmpty()
  gender: Gender;

  @IsEnum(MaritalStatus)
  @IsNotEmpty()
  maritalStatus: MaritalStatus;

  @IsNumber()
  @Min(50)
  @Max(300)
  @IsNotEmpty()
  height: number;

  @IsNumber()
  @Min(20)
  @Max(500)
  @IsNotEmpty()
  weight: number;

  @IsString()
  @IsOptional()
  mobileNumber?: string;

  @IsString()
  @IsOptional()
  emailAddress?: string;

  @IsString()
  @IsOptional()
  residentialAddress?: string;

  // Employment Information
  @ValidateNested()
  @Type(() => EmploymentDto)
  @IsNotEmpty()
  employment: EmploymentDto;

  // Medical Information
  @ValidateNested()
  @Type(() => MedicalDto)
  @IsNotEmpty()
  medical: MedicalDto;

  // Beneficiaries
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BeneficiaryDto)
  beneficiaries: BeneficiaryDto[];

  // Declaration
  @ValidateNested()
  @Type(() => DeclarationDto)
  @IsNotEmpty()
  declaration: DeclarationDto;
}
