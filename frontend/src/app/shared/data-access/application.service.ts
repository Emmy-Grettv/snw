import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BeneficiaryData {
  name: string;
  relationship: string;
  percentage: number;
  nationalId?: string;
  contact?: string;
}

export interface EmploymentData {
  employer: string;
  employeeNumber?: string;
  jobOccupation: string;
  dateOfJoining: string;
}

export interface MedicalData {
  goodHealth: string;
  recentHospitalization: string;
  heartCondition: string;
  diabetes: string;
  cancer: string;
  chronicDisease: string;
  hiv: string;
  regularMedication?: string;
  medicalDetails?: string;
  chronicDiseaseDetails?: string;
}

export interface DeclarationData {
  agreed: boolean;
  signedAt?: string;
}

export interface ApplicationData {
  // Personal Details
  nationalId: string;
  fullName: string;
  dateOfBirth: string;
  gender: string;
  maritalStatus: string;
  height: number;
  weight: number;
  mobileNumber?: string;
  emailAddress?: string;
  residentialAddress?: string;
  
  // Employment
  employment: {
    companyName: string;
    employeeNumber?: string;
    jobOccupation: string;
    dateOfJoining?: string;
    salary?: number;
  };
  
  // Medical
  medical: {
    conditions?: string;
    allergies?: string;
  };
  
  // Beneficiaries
  beneficiaries: BeneficiaryData[];
  
  // Declaration
  declaration: DeclarationData;
}

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private readonly API_URL = 'http://localhost:3001/application';

  constructor(private http: HttpClient) {}

  submitApplication(applicationData: ApplicationData): Observable<{ message: string; applicationId: string }> {
    return this.http.post<{ message: string; applicationId: string }>(
      `${this.API_URL}/submit`,
      applicationData
    );
  }

  transformFormData(
    personalDetails: any,
    employment: EmploymentData,
    medical: MedicalData,
    beneficiaries: BeneficiaryData[],
    declarationFormValue: any
  ): ApplicationData {
    // Transform medical data to conditions string
    const conditions: string[] = [];
    if (medical.goodHealth === 'No') conditions.push('Not in good health');
    if (medical.recentHospitalization === 'Yes') conditions.push('Recent hospitalization');
    if (medical.heartCondition === 'Yes') conditions.push('Heart condition');
    if (medical.diabetes === 'Yes') conditions.push('Diabetes');
    if (medical.cancer === 'Yes') conditions.push('Cancer');
    if (medical.chronicDisease === 'Yes') {
      conditions.push('Chronic disease');
      if (medical.chronicDiseaseDetails) {
        conditions.push(`Chronic disease details: ${medical.chronicDiseaseDetails}`);
      }
    }
    if (medical.hiv === 'Yes') conditions.push('HIV/AIDS');
    if (medical.regularMedication === 'Yes') {
      conditions.push('Regular medication');
      if (medical.medicalDetails) {
        conditions.push(`Medication details: ${medical.medicalDetails}`);
      }
    }

    return {
      // Personal details
      nationalId: personalDetails.nationalId,
      fullName: personalDetails.fullName,
      dateOfBirth: personalDetails.dateOfBirth,
      gender: personalDetails.gender.toLowerCase(),
      maritalStatus: personalDetails.maritalStatus.toLowerCase(),
      height: parseFloat(personalDetails.height),
      weight: parseFloat(personalDetails.weight),
      mobileNumber: personalDetails.mobileNumber,
      emailAddress: personalDetails.emailAddress,
      residentialAddress: personalDetails.residentialAddress,
      
      // Employment - transform to match backend DTO
      employment: {
        companyName: employment.employer,
        employeeNumber: employment.employeeNumber,
        jobOccupation: employment.jobOccupation,
        dateOfJoining: employment.dateOfJoining,
        salary: 0 // Default salary since frontend doesn't collect this
      },
      
      // Medical - transform to match backend DTO
      medical: {
        conditions: conditions.join('; '),
        allergies: '' // Frontend doesn't collect allergies
      },
      
      // Beneficiaries - include all fields
      beneficiaries: beneficiaries.map(b => ({
        name: b.name,
        relationship: b.relationship,
        percentage: b.percentage,
        nationalId: b.nationalId,
        contact: b.contact
      })),
      
      // Declaration
      declaration: {
        agreed: declarationFormValue.isAgreed,
        signedAt: new Date().toISOString()
      }
    };
  }
}
