import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { ToothSurfaceStore } from '../../state/tooth-surface.store';
import { ToothSurface } from '../../api/models/tooth-surface';

@Component({
  selector: 'app-tooth-surface-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './tooth-surface-form-dialog.component.html',
})
export class ToothSurfaceFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ToothSurfaceFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(ToothSurfaceStore);

  isEditMode = false;

  surfaceForm: FormGroup = this.fb.group({
    id: [null],
    code: ['', [Validators.required, Validators.maxLength(2)]],
    name: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit(): void {
    if (this.data && this.data.surface) {
      this.isEditMode = true;
      this.surfaceForm.patchValue(this.data.surface);
    }
  }

  onSubmit(): void {
    if (this.surfaceForm.valid) {
      this.dialogRef.close(this.surfaceForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
