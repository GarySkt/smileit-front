import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatIconModule } from '@angular/material/icon';

interface Month {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-good',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule, MatIconModule],
  templateUrl: './good.component.html',
})
export class AppGoodComponent implements OnInit {
  greeting: string = '';
  greetingIcon: string = '';
  iconClass: string = '';

  months: Month[] = [
    { value: 'mar', viewValue: '2026' },
    { value: 'apr', viewValue: '2025' },
    { value: 'may', viewValue: '2024' },
  ];

  ngOnInit(): void {
    this.setGreetingByTime();
  }

  // ✅ Must be public for template to call it
  public setGreetingByTime(): void {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      this.greeting = 'Good Morning';
      this.greetingIcon = 'line-md:sunny-filled-loop';
      this.iconClass = 'text-warning';
    } else if (hour >= 12 && hour < 17) {
      this.greeting = 'Good Afternoon';
      this.greetingIcon = 'line-md:sunny-filled-loop';
      this.iconClass = 'text-warning';
    } else if (hour >= 17 && hour < 21) {
      this.greeting = 'Good Evening';
      this.greetingIcon = 'line-md:moon-filled-alt-loop';
      this.iconClass = 'text-dark';
    } else {
      this.greeting = 'Good Night';
      this.greetingIcon = 'line-md:moon-filled-alt-loop';
      this.iconClass = 'text-dark';
    }
  }
}
