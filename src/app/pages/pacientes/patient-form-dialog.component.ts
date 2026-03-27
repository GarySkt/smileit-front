import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';

@Component({
  selector: 'app-patient-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './patient-form-dialog.component.html',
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
export class PatientFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<PatientFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });

  isEditMode = false;

  patientForm: FormGroup = this.fb.group({
    id: [null],
    name: ['', [Validators.required]],
    last_name: ['', [Validators.required]],
    dni: ['', [Validators.required]],
    phone: [''],
    age: [null, [Validators.min(0)]],
    address: [''],
    doctor_phone: ['', [Validators.required]],
    emergency_contact: [''],
    emergency_phone: [''],
    user_id: ['019cd63a-9019-70a6-b1b6-30f070ca6735'],
  });

  ngOnInit(): void {
    if (this.data && this.data.patient) {
      this.isEditMode = true;
      this.patientForm.patchValue(this.data.patient);
    }
  }

  onSubmit(): void {
    if (this.patientForm.valid) {
      const payload = {
        ...this.patientForm.value,
        age: this.patientForm.value.age ? String(this.patientForm.value.age) : null
      };
      this.dialogRef.close(payload);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
