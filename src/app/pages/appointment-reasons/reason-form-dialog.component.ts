import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { AppointmentStore } from '../../state/appointment.store';
import { AppointmentReason } from '../../api/models/appointment-reason';

@Component({
  selector: 'app-reason-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './reason-form-dialog.component.html',
})
export class ReasonFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ReasonFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(AppointmentStore);

  isEditMode = false;

  reasonForm: FormGroup = this.fb.group({
    id: [null],
    name: ['', [Validators.required]],
    active: [true],
  });

  ngOnInit(): void {
    if (this.data && this.data.reason) {
      this.isEditMode = true;
      this.reasonForm.patchValue(this.data.reason);
    }
  }

  onSubmit(): void {
    if (this.reasonForm.valid) {
      this.dialogRef.close(this.reasonForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
