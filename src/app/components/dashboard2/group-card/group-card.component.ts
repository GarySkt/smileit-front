import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-group-card',
  imports: [MaterialModule, RouterModule],
  templateUrl: './group-card.component.html',
})
export class AppGroupCardComponent {
  constructor() {}
}
