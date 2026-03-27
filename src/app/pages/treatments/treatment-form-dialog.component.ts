import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { TreatmentStore } from '../../state/treatment.store';
import { Treatment } from '../../api/models/treatment';

@Component({
  selector: 'app-treatment-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './treatment-form-dialog.component.html',
})
export class TreatmentFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<TreatmentFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(TreatmentStore);

  isEditMode = false;

  treatmentForm: FormGroup = this.fb.group({
    id: [null],
    name: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
    estimated_duration_minutes: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
    active: [true],
  });

  ngOnInit(): void {
    if (this.data && this.data.treatment) {
      this.isEditMode = true;
      this.treatmentForm.patchValue(this.data.treatment);
    }
  }

  onSubmit(): void {
    if (this.treatmentForm.valid) {
      this.dialogRef.close(this.treatmentForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
