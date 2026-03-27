import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { HabitStore } from '../../state/habit.store';
import { PatientStore } from '../../state/pacientes.store';
import { Habit } from '../../api/models/habit';
import { Patient } from '../../api/models/patient';
import { map, startWith } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-habit-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './habit-form-dialog.component.html',
})
export class HabitFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<HabitFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(HabitStore);
  readonly patientStore = inject(PatientStore);

  isEditMode = false;
  filteredPatients!: Observable<Patient[]>;

  habitForm: FormGroup = this.fb.group({
    id: [null],
    patient_id: ['', [Validators.required]],
    brushings_per_day: [null, [Validators.min(0), Validators.max(20)]],
    uses_dental_floss: [false],
    floss_frequency: [''],
    uses_mouthwash: [false],
    mouthwash_frequency: [''],
    smoking: [false],
    alcohol_consumption: [''],
    bruxism: [false],
    mouth_breathing: [false],
    lip_biting: [false],
    nail_biting: [false],
  });

  ngOnInit(): void {
    this.patientStore.loadPatients();

    if (this.data && this.data.habit) {
      this.isEditMode = true;
      this.habitForm.patchValue(this.data.habit);
    }

    this.filteredPatients = this.habitForm.get('patient_id')!.valueChanges.pipe(
      startWith(''),
      map(value => typeof value === 'string' ? value : value?.name),
      map(name => name ? this._filterPatients(name) : this.patientStore.patients().slice())
    );
  }

  displayPatient(patient: Patient): string {
    return patient ? `${patient.name} ${patient.last_name}` : '';
  }

  private _filterPatients(name: string): Patient[] {
    const filterValue = name.toLowerCase();
    return this.patientStore.patients().filter(p => 
      `${p.name} ${p.last_name}`.toLowerCase().includes(filterValue)
    );
  }

  onSubmit(): void {
    if (this.habitForm.valid) {
      const formValue = this.habitForm.value;
      if (typeof formValue.patient_id === 'object') {
        formValue.patient_id = formValue.patient_id.id;
      }
      this.dialogRef.close(formValue);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
