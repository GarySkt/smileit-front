import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CoreService } from 'src/app/services/core.service';
import { ViewportScroller } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { RouterLink } from '@angular/router';
import { BrandingComponent } from 'src/app/layouts/full/vertical/sidebar/branding.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';


interface demos {
  id: number;
  name: string;
  url: string;
  imgSrc: string;
}

interface features {
  id: number;
  icon: string;
  title: string;
  subtext: string;
}

@Component({
  selector: 'app-landingpage',
  standalone: true,
  imports: [MaterialModule, TablerIconsModule, RouterLink, BrandingComponent, CarouselModule],
  templateUrl: './landingpage.component.html',
})
export class AppLandingpageComponent {
  @Input() showToggle = true;
  @Output() toggleMobileNav = new EventEmitter<void>();
  @Output() toggleMobileFilterNav = new EventEmitter<void>();
  @Output() toggleCollapsed = new EventEmitter<void>();

  options = this.settings.getOptions();

  constructor(
    private settings: CoreService,
    private scroller: ViewportScroller
  ) { }

  // scroll to demos
  gotoDemos() {
    this.scroller.scrollToAnchor('demos');
  }

  customOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    dots: true,
    nav: false,
    margin: 24,
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      1000: { items: 3 }
    }
  };

  // Example slides (could come from API)
  slides = [
    {
      id: 1,
      title: 'Eminson Mendoza',
      subtitle: 'Features avaibility',
      text: 'This template is great, UI-rich and up-to-date. Although it is pretty much complete, I suggest to improve a bit of documentation. Thanks & Highly recomended!',
      img: 'assets/images/profile/user-2.webp'
    },
    {
      id: 2,
      title: 'Jenny Wilson',
      subtitle: 'Features avaibility',
      text: 'The dashboard template from adminmart has helped me provide a clean and sleek look to my dashboard and made it look exactly the way I wanted it to, mainly without having.',
      img: 'assets/images/profile/user-3.webp'
    },
    {
      id: 3,
      title: 'Minshan Cui',
      subtitle: 'Features avaibility',
      text: 'The quality of design is excellent, customizability and flexibility much better than the other products available in the market.I strongly recommend the AdminMart to other.',
      img: 'assets/images/profile/user-4.webp'
    },
  ];

  demos: demos[] = [
    {
      id: 1,
      imgSrc: '/assets/images/landingpage/demos/demo-main.webp',
      name: 'Main',
      url: 'https://niceadmin-angular-main.netlify.app/dashboards/dashboard1',
    },
    {
      id: 2,
      imgSrc: '/assets/images/landingpage/demos/demo-dark.webp',
      name: 'Dark',
      url: 'https://niceadmin-angular-dark.netlify.app/dashboards/dashboard2',
    },
    {
      id: 3,
      imgSrc: '/assets/images/landingpage/demos/demo-horizontal.webp',
      name: 'Horizontal',
      url: 'https://niceadmin-angular-horizontal.netlify.app/dashboards/dashboard2',
    },
    {
      id: 4,
      imgSrc: '/assets/images/landingpage/demos/demo-minisidebar.webp',
      name: 'Minisidebar',
      url: 'https://niceadmin-angular-minisidebar.netlify.app/dashboards/dashboard1',
    },
    {
      id: 5,
      imgSrc: '/assets/images/landingpage/demos/demo-rtl.webp',
      name: 'RTL',
      url: 'https://niceadmin-angular-rtl.netlify.app/dashboards/dashboard1',
    },
  ];

  appsdemos: demos[] = [
    {
      id: 1,
      imgSrc: '/assets/images/landingpage/apps/app-calendar.webp',
      name: 'Calendar',
      url: 'https://niceadmin-angular-main.netlify.app/apps/calendar',
    },
    {
      id: 2,
      imgSrc: '/assets/images/landingpage/apps/app-chat.webp',
      name: 'Chat',
      url: 'https://niceadmin-angular-main.netlify.app/apps/chat',
    },
    {
      id: 3,
      imgSrc: '/assets/images/landingpage/apps/app-contact.webp',
      name: 'Contact',
      url: 'https://niceadmin-angular-main.netlify.app/apps/contacts',
    },
    {
      id: 4,
      imgSrc: '/assets/images/landingpage/apps/app-email.webp',
      name: 'Email',
      url: 'https://niceadmin-angular-main.netlify.app/apps/email/inbox',
    },
    {
      id: 5,
      imgSrc: '/assets/images/landingpage/apps/app-courses.webp',
      name: 'Courses',
      url: 'https://niceadmin-angular-main.netlify.app/apps/courses',
    },
  ];

  appdemos: demos[] = [
    {
      id: 1,
      imgSrc: '/assets/images/landingpage/apps/app-calendar.webp',
      name: 'Calendar',
      url: 'https://niceadmin-angular-main.netlify.app/apps/calendar',
    },
    {
      id: 2,
      imgSrc: '/assets/images/landingpage/apps/app-chat.webp',
      name: 'Chat',
      url: 'https://niceadmin-angular-main.netlify.app/apps/chat',
    },
    {
      id: 3,
      imgSrc: '/assets/images/landingpage/apps/app-contact.webp',
      name: 'Contact',
      url: 'https://niceadmin-angular-main.netlify.app/apps/contacts',
    },
    {
      id: 4,
      imgSrc: '/assets/images/landingpage/apps/app-email.webp',
      name: 'Email',
      url: 'https://niceadmin-angular-main.netlify.app/apps/email/inbox',
    },
    {
      id: 5,
      imgSrc: '/assets/images/landingpage/apps/app-courses.webp',
      name: 'Courses',
      url: 'https://niceadmin-angular-main.netlify.app/apps/courses',
    },
    {
      id: 6,
      imgSrc: '/assets/images/landingpage/apps/app-employee.webp',
      name: 'Employee',
      url: 'https://niceadmin-angular-main.netlify.app/apps/employee',
    },
    {
      id: 7,
      imgSrc: '/assets/images/landingpage/apps/app-note.webp',
      name: 'Notes',
      url: 'https://niceadmin-angular-main.netlify.app/apps/notes',
    },
    {
      id: 8,
      imgSrc: '/assets/images/landingpage/apps/app-ticket.webp',
      name: 'Tickets',
      url: 'https://niceadmin-angular-main.netlify.app/apps/tickets',
    },
    {
      id: 9,
      imgSrc: '/assets/images/landingpage/apps/app-invoice.webp',
      name: 'Invoice',
      url: 'https://niceadmin-angular-main.netlify.app/apps/invoice',
    },
    {
      id: 10,
      imgSrc: '/assets/images/landingpage/apps/app-todo.webp',
      name: 'Todo',
      url: 'https://niceadmin-angular-main.netlify.app/apps/todo',
    },
    {
      id: 11,
      imgSrc: '/assets/images/landingpage/apps/app-taskboard.webp',
      name: 'Taskboard',
      url: 'https://niceadmin-angular-main.netlify.app/apps/taskboard',
    },
    {
      id: 12,
      imgSrc: '/assets/images/landingpage/apps/app-blog.webp',
      name: 'Blog List',
      url: 'https://niceadmin-angular-main.netlify.app/apps/blog/post',
    },
  ];

  features: features[] = [
    {
      id: 1,
      icon: 'solar:filters-bold-duotone',
      title: '6 Theme Colors',
      subtext:
        'niceadmin Admin comes with 6 pre-defined theme colors.',
    },
    {
      id: 2,
      icon: 'solar:shield-check-bold-duotone',
      title: 'Authguard',
      subtext:
        'AuthGuard is utilized in Angular to prevent unauthorized access to specific routes.',
    },
    {
      id: 3,
      icon: 'solar:widget-4-bold-duotone',
      title: '80+ Page Templates',
      subtext: 'Yes, we have 6 demos & 80+ Pages per demo to make it easier.',
    },
    {
      id: 4,
      icon: 'solar:widget-6-bold-duotone',
      title: '50+ UI Components',
      subtext:
        'The niceadmin Admin Pack includes nearly 50 UI components.',
    },
    {
      id: 5,
      icon: 'solar:tag-bold-duotone',
      title: 'Material Angular',
      subtext: 'It is built with Material angular and features a fully responsive layout.',
    },
    {
      id: 6,
      icon: 'solar:text-field-bold-duotone',
      title: '3400+ Font Icons',
      subtext:
        'The niceadmin Admin package includes a wide variety of icon fonts.',
    },
    {
      id: 7,
      icon: 'solar:soundwave-circle-bold-duotone',
      title: 'i18 Angular',
      subtext: 'i18 is a robust framework for internationalization in Angular.',
    },
    {
      id: 8,
      icon: 'solar:settings-minimalistic-bold-duotone',
      title: 'Easy to Customize',
      subtext: 'We understand your challenges, so we have made customization easy.',
    },
    {
      id: 9,
      icon: 'solar:chart-square-bold-duotone',
      title: 'Lots of Chart Options',
      subtext: 'Whatever you need, we have it—there are numerous chart variations available.',
    },
    {
      id: 10,
      icon: 'solar:layers-bold-duotone',
      title: 'Lots of Table Examples',
      subtext: 'Data tables are a fundamental requirement, and we have included them.',
    },
    {
      id: 11,
      icon: 'solar:refresh-circle-bold-duotone',
      title: 'Regular Updates',
      subtext: 'We continuously enhance our pack with new features.',
    },
    {
      id: 12,
      icon: 'solar:notes-minimalistic-bold-duotone',
      title: 'Detailed Documentation',
      subtext: 'We have created comprehensive documentation to ensure ease of use.',
    },
    {
      id: 13,
      icon: 'solar:calendar-mark-bold-duotone',
      title: 'Calendar Design',
      subtext: 'Our package includes a well-designed calendar.',
    },
    {
      id: 14,
      icon: 'solar:help-bold-duotone',
      title: 'Dedicated Support',
      subtext: 'We believe that top-notch support is crucial, and we provide just that.',
    },
  ];

}
