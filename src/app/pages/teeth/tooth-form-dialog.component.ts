import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { ToothStore } from '../../state/tooth.store';
import { Tooth } from '../../api/models/tooth';

@Component({
  selector: 'app-tooth-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './tooth-form-dialog.component.html',
})
export class ToothFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ToothFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(ToothStore);

  isEditMode = false;

  toothForm: FormGroup = this.fb.group({
    id: [null],
    number: ['', [Validators.required]],
    name: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit(): void {
    if (this.data && this.data.tooth) {
      this.isEditMode = true;
      this.toothForm.patchValue(this.data.tooth);
    }
  }

  onSubmit(): void {
    if (this.toothForm.valid) {
      this.dialogRef.close(this.toothForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
