import { Component, OnInit, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentStore } from '../../state/appointment.store';
import { PatientStore } from '../../state/pacientes.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import {
  CalendarModule,
  CalendarView,
  CalendarEvent,
  CalendarDateFormatter,
  CalendarEventAction,
  CalendarEventTimesChangedEvent,
} from 'angular-calendar';
import { startOfDay, endOfDay, subDays, addDays, endOfMonth, isSameDay, isSameMonth, addHours, parseISO } from 'date-fns';
import { Subject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Appointment } from '../../api/models/appointment';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    TablerIconsModule,
    CalendarModule,
  ],
  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CalendarDateFormatter]
})
export class AppointmentsComponent implements OnInit {
  readonly store = inject(AppointmentStore);
  readonly patientStore = inject(PatientStore);

  view = signal<CalendarView>(CalendarView.Month);
  CalendarView = CalendarView;
  viewDate = signal<Date>(new Date());

  events = signal<CalendarEvent[]>([]);

  mappedEvents = computed(() => {
    return this.store.appointments().map(appt => {
      const patient = this.patientStore.patients().find(p => p.id === appt.patient_id);
      const reason = this.store.reasons().find(r => r.id === appt.reason_id);
      
      return {
        start: appt.next_date ? parseISO(appt.next_date) : new Date(),
        title: `${patient?.name || 'Paciente'} - ${reason?.name || 'Consulta'}`,
        color: { primary: '#5d87ff', secondary: '#ecf2ff' },
        actions: this.actions,
        meta: { appointment: appt }
      };
    });
  });

  actions: CalendarEventAction[] = [
    {
      label: '<span class="text-white link ml-1">: Edit</span>',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        console.log('Edit event', event);
      },
    },
  ];

  ngOnInit(): void {
    this.store.loadAppointments();
    this.store.loadReasons();
    this.patientStore.loadPatients();
  }

  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    console.log('Day clicked', date, events);
  }

  setView(view: CalendarView): void {
    this.view.set(view);
  }

  closeOpenMonthViewDay(): void {
    // Logic to handle month view day closing if needed
  }
}
