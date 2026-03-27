import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-update',
  imports: [MaterialModule, TablerIconsModule, MatIconModule],
  templateUrl: './update.component.html',
})
export class AppUpdateComponent {
  
}
