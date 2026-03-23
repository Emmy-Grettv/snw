import { Component, inject } from '@angular/core';
import { TranslationService } from '../../shared/data-access/translation.service';

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [],
  templateUrl: './benefits.html',
  styleUrl: './benefits.css',
})
export class Benefits {
  protected ts = inject(TranslationService);
}
