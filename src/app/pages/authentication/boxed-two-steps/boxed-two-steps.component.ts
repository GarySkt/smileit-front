import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CoreService } from 'src/app/services/core.service';
import { MaterialModule } from '../../../material.module';
import { BrandingComponent } from 'src/app/layouts/full/vertical/sidebar/branding.component';
import { AppFooterComponent } from 'src/app/layouts/full/shared/footer/footer.component';

@Component({
  selector: 'app-boxed-two-steps',
  standalone: true,
  imports: [RouterModule, MaterialModule, BrandingComponent, AppFooterComponent],
  templateUrl: './boxed-two-steps.component.html',
})
export class AppBoxedTwoStepsComponent {
  options = this.settings.getOptions();

  constructor(private settings: CoreService) { }
}
