import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { ToothConditionStore } from '../../state/tooth-condition.store';
import { ToothCondition } from '../../api/models/tooth-condition';

@Component({
  selector: 'app-tooth-condition-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './tooth-condition-form-dialog.component.html',
})
export class ToothConditionFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ToothConditionFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(ToothConditionStore);

  isEditMode = false;

  conditionForm: FormGroup = this.fb.group({
    id: [null],
    name: ['', [Validators.required, Validators.minLength(2)]],
  });

  ngOnInit(): void {
    if (this.data && this.data.condition) {
      this.isEditMode = true;
      this.conditionForm.patchValue(this.data.condition);
    }
  }

  onSubmit(): void {
    if (this.conditionForm.valid) {
      this.dialogRef.close(this.conditionForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
