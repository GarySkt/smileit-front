import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-total-assets-card',
  imports: [MaterialModule, TablerIconsModule, MatIconModule],
  templateUrl: './total-assets-card.component.html',
})
export class AppTotalAssetsCardComponent {
  
}
