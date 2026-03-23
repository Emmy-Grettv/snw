import { Component, inject } from '@angular/core';
import { TranslationService } from '../../shared/data-access/translation.service';

@Component({
  selector: 'app-get-insurance',
  standalone: true,
  imports: [],
  templateUrl: './get-insurance.html',
  styleUrl: './get-insurance.css',
})
export class GetInsurance {
  protected ts = inject(TranslationService);
}
