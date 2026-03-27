import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { AppointmentStore } from '../../state/appointment.store';
import { PatientStore } from '../../state/pacientes.store';
import { Appointment } from '../../api/models/appointment';
import { format, parseISO } from 'date-fns';

@Component({
  selector: 'app-appointment-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './appointment-form-dialog.component.html',
  styles: [`
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    @media (max-width: 600px) {
      .form-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AppointmentFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<AppointmentFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(AppointmentStore);
  readonly patientStore = inject(PatientStore);

  isEditMode = false;

  appointmentForm: FormGroup = this.fb.group({
    id: [null],
    patient_id: ['', [Validators.required]],
    reason_id: ['', [Validators.required]],
    next_date: [new Date(), [Validators.required]],
    time: ['09:00', [Validators.required]],
    status: ['pending'],
    observations: [''],
    user_id: ['019cd63a-9019-70a6-b1b6-30f070ca6735'],
  });

  ngOnInit(): void {
    if (this.data && this.data.appointment) {
      this.isEditMode = true;
      const appt = this.data.appointment;
      const date = appt.next_date ? parseISO(appt.next_date) : new Date();
      
      this.appointmentForm.patchValue({
        ...appt,
        next_date: date,
        time: format(date, 'HH:mm')
      });
    } else if (this.data && this.data.date) {
      this.appointmentForm.patchValue({
        next_date: this.data.date
      });
    }
  }

  onSubmit(): void {
    if (this.appointmentForm.valid) {
      const val = this.appointmentForm.value;
      const date = new Date(val.next_date);
      const [hours, minutes] = val.time.split(':');
      date.setHours(parseInt(hours), parseInt(minutes));

      const payload: Appointment = {
        ...val,
        next_date: date.toISOString()
      };
      
      // Remove time field as it's not in the model
      delete (payload as any).time;
      
      this.dialogRef.close(payload);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
