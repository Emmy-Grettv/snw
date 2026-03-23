import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { ApplicationService, ApplicationData } from '../../shared/data-access/application.service';
import { TranslationService } from '../../shared/data-access/translation.service';

@Component({
  selector: 'app-group-medical',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './group-medical.html',
})
export class GroupMedical {
  currentStep = signal(1);
  activeTab = signal(1);
  showVerifyModal = signal(false);
  totalSteps = 5;
  get steps() {
    return [
      { number: 1, title: this.ts.translate('form.personal_details') },
      { number: 2, title: this.ts.translate('form.employment') },
      { number: 3, title: this.ts.translate('form.medical') },
      { number: 4, title: this.ts.translate('form.beneficiaries') },
      { number: 5, title: this.ts.translate('form.declaration') },
    ];
  }

  personalDetailsForm: FormGroup;
  employmentForm: FormGroup;
  medicalForm: FormGroup;
  beneficiariesForm: FormGroup;
  declarationForm: FormGroup;

  genders = ['Male', 'Female', 'Other'];
  maritalStatuses = ['Single', 'Married', 'Divorced', 'Widowed'];
  relationships = ['Spouse', 'Child', 'Parent', 'Sibling', 'Other'];
  yesNoOptions = ['Yes', 'No'];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private applicationService: ApplicationService,
    protected ts: TranslationService
  ) {
    this.personalDetailsForm = this.fb.group({
      nationalId: ['', [Validators.required, Validators.maxLength(16)]],
      fullName: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      maritalStatus: ['', Validators.required],
      height: ['', Validators.required],
      weight: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      emailAddress: [''],
      residentialAddress: ['', Validators.required],
    });

    this.employmentForm = this.fb.group({
      employer: ['', Validators.required],
      employeeNumber: [''],
      jobOccupation: ['', Validators.required],
      dateOfJoining: ['', Validators.required],
    });

    this.medicalForm = this.fb.group({
      goodHealth: ['', Validators.required],
      recentHospitalization: ['', Validators.required],
      heartCondition: ['', Validators.required],
      diabetes: ['', Validators.required],
      cancer: ['', Validators.required],
      chronicDisease: ['', Validators.required],
      hiv: ['', Validators.required],
      regularMedication: ['', Validators.required],
      medicalDetails: [''],
      chronicDiseaseDetails: [''],
    });

    this.beneficiariesForm = this.fb.group({
      beneficiaries: this.fb.array([]),
      sharingOption: [false],
      spouseName: [''],
      spouseDob: [''],
    });

    this.declarationForm = this.fb.group({
      signature: ['', Validators.required],
      isAgreed: [false, Validators.requiredTrue],
    });

    this.verifyForm = this.fb.group({
      verificationDob: ['', Validators.required]
    });

    this.personalDetailsForm.get('nationalId')?.valueChanges.subscribe(value => {
      if (value?.length === 16 && !this.showVerifyModal()) {
        // Only show verification if date of birth is already filled
        const dob = this.personalDetailsForm.get('dateOfBirth')?.value;
        if (dob) {
          this.showVerifyModal.set(true);
          // Pre-fill the verification form with the existing DOB
          this.verifyForm.get('verificationDob')?.setValue(dob);
        }
      }
    });
  }

  verifyForm: FormGroup;

  nextStep() {
    if (this.canProceed() && this.currentStep() < this.totalSteps) {
      this.currentStep.update(v => v + 1);
      this.activeTab.set(this.currentStep());
    }
  }

  confirmVerify() {
    this.verifyForm.markAllAsTouched();
    if (this.verifyForm.valid) {
      const verificationDob = this.verifyForm.get('verificationDob')?.value;
      const formDob = this.personalDetailsForm.get('dateOfBirth')?.value;
      
      // Check if verification DOB matches the form DOB
      if (verificationDob === formDob) {
        this.showVerifyModal.set(false);
        // Continue to next step after verification
        this.nextStep();
      } else {
        alert('Date of birth does not match. Please verify your information.');
      }
    }
  }

  closeVerifyModal() {
    this.showVerifyModal.set(false);
  }

  prevStep() {
    if (this.currentStep() > 1) {
      this.currentStep.update(v => v - 1);
      this.activeTab.set(this.currentStep());
    }
  }

  canProceed(): boolean {
    return this.isStepValid(this.currentStep());
  }

  isStepValid(stepNumber: number): boolean {
    switch (stepNumber) {
      case 1: return this.personalDetailsForm.valid;
      case 2: return this.employmentForm.valid;
      case 3: return this.medicalForm.valid;
      case 4: return this.beneficiariesForm.valid;
      case 5: return this.declarationForm.valid;
      default: return false;
    }
  }

  isStepClickable(stepNumber: number): boolean {
    return true; // All steps are clickable for focus per user request
  }

  goToStep(stepNumber: number) {
    this.activeTab.set(stepNumber);
    // Navigation is ONLY handled by nextStep() per user request
  }

  onSubmit() {
    if (this.declarationForm.valid) {
      const applicationData = this.applicationService.transformFormData(
        this.personalDetailsForm.value,
        this.employmentForm.value,
        this.medicalForm.value,
        this.beneficiaries.controls.map(control => control.value),
        this.declarationForm.value
      );

      this.applicationService.submitApplication(applicationData).subscribe({
        next: (response) => {
          console.log('Application submitted successfully:', response);
          alert(`Declaration successful! Application ID: ${response.applicationId}`);
          this.router.navigate(['/home']);
        },
        error: (error) => {
          console.error('Error submitting application:', error);
          alert(`Error submitting application: ${error.error?.message || error.message || 'Unknown error'}`);
        }
      });
    } else {
      this.declarationForm.markAllAsTouched();
    }
  }

  get beneficiaries(): FormArray {
    return this.beneficiariesForm.get('beneficiaries') as FormArray;
  }

  addBeneficiary() {
    const beneficiaryGroup = this.fb.group({
      name: ['', Validators.required],
      relationship: ['', Validators.required],
      percentage: [null, [Validators.required, Validators.min(1), Validators.max(100)]],
      nationalId: ['', Validators.required],
      contact: ['', Validators.required],
    });
    this.beneficiaries.push(beneficiaryGroup);
  }

  removeBeneficiary(index: number) {
    this.beneficiaries.removeAt(index);
  }

  hasAnyMedicalYes(): boolean {
    const controls = this.medicalForm.controls;
    return Object.keys(controls).some(key => {
      if (key === 'medicalDetails' || key === 'chronicDiseaseDetails') return false;
      return controls[key].value === 'Yes';
    });
  }

  get totalAllocation(): number {
    return this.beneficiaries.controls.reduce((sum, control) => {
      const val = control.get('percentage')?.value;
      return sum + (val ? Number(val) : 0);
    }, 0);
  }

  isAllocationValid(): boolean {
    if (this.beneficiaries.length === 0) return true;
    return this.totalAllocation === 100;
  }

  hasError(form: any, field: string, error: string): boolean {
    const control = form.get(field);
    return control ? control.hasError(error) && control.touched : false;
  }

  formatDate(value: any): string {
    if (!value || typeof value !== 'string') return '';
    const parts = value.split('-');
    if (parts.length !== 3) return value;
    const year = parts[0];
    const month = parseInt(parts[1], 10);
    const day = parseInt(parts[2], 10);
    return `${month}/${day}/${year}`;
  }
}
