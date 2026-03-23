import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Globe, LogIn, Package, ShieldCheck, Clock, Phone, Zap, Mail, MapPin, Calendar, ChevronDown } from 'lucide-angular';
import { TranslationService } from '../../shared/data-access/translation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, FormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected ts = inject(TranslationService);
  readonly globeIcon = Globe;
  readonly loginIcon = LogIn;
  readonly package = Package;
  readonly shieldIcon = ShieldCheck;
  readonly clockIcon = Clock;
  readonly zapIcon = Zap;
  readonly mailIcon = Mail;
  readonly phoneIcon = Phone;
  readonly mapPinIcon = MapPin;
  readonly calendarIcon = Calendar;
  readonly chevronDownIcon = ChevronDown;

  // Country list
  countries: string[] = ['Rwanda', 'Kenya', 'Uganda', 'Tanzania', 'Ghana', 'Nigeria', 'South Africa', 'United States', 'United Kingdom'];
  filteredCountries: string[] = [...this.countries];

  // Handle "Not sure" checkbox change
  onNotSureChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      // Uncheck all product checkboxes when "Not sure" is selected
      const checkboxes = document.querySelectorAll('.product-checkbox') as NodeListOf<HTMLInputElement>;
      checkboxes.forEach((cb) => {
        cb.checked = false;
      });
    }
  }

  // Handle product checkbox change - uncheck "Not sure" when any product is selected
  onProductCheckboxChange(): void {
    const notSureCheckboxes = document.querySelectorAll('.not-sure-checkbox') as NodeListOf<HTMLInputElement>;
    notSureCheckboxes.forEach((checkbox) => {
      checkbox.checked = false;
    });
  }

  // Handle form submission
  onSubmit(form: any): void {
    if (form.valid) {
      console.log('Form submitted:', form.value);
      // Add your form submission logic here
    }
  }

  // Filter countries based on input
  filterCountries(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.toLowerCase();
    this.filteredCountries = this.countries.filter(country => 
      country.toLowerCase().includes(value)
    );
  }

  // Open date picker
  openDatePicker(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.showPicker?.();
  }

  // Handle date change
  onDateChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const dateInput = document.querySelector('input[name="dateOfBirth"]') as HTMLInputElement;
    if (dateInput && input.value) {
      dateInput.value = input.value;
    }
  }
}
