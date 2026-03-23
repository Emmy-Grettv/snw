import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../shared/data-access/translation.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
})
export class Login {
  protected ts = inject(TranslationService);
  phoneNumber: string = '';

  get isValid(): boolean {
    return this.phoneNumber.length === 10 && /^\d+$/.test(this.phoneNumber);
  }

  requestOtp() {
    if (this.isValid) {
      console.log('Requesting OTP for:', this.phoneNumber);
    }
  }

  cancel() {
    history.back();
  }
}
