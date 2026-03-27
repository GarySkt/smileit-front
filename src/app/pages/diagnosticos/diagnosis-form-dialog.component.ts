import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { DiagnosisStore } from '../../state/diagnosis.store';
import { PatientStore } from '../../state/pacientes.store';
import { Diagnosis } from '../../api/models/diagnosis';
import { Patient } from '../../api/models/patient';
import { map, startWith } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-diagnosis-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './diagnosis-form-dialog.component.html',
})
export class DiagnosisFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<DiagnosisFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(DiagnosisStore);
  readonly patientStore = inject(PatientStore);

  isEditMode = false;
  filteredPatients!: Observable<Patient[]>;

  diagnosisForm: FormGroup = this.fb.group({
    id: [null],
    clinical_diagnosis: ['', [Validators.required]],
    patient_id: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.patientStore.loadPatients();

    if (this.data && this.data.diagnosis) {
      this.isEditMode = true;
      this.diagnosisForm.patchValue(this.data.diagnosis);
    }

    this.filteredPatients = this.diagnosisForm.get('patient_id')!.valueChanges.pipe(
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
    if (this.diagnosisForm.valid) {
      const formValue = this.diagnosisForm.value;
      // Ensure patient_id is the UUID if an object was selected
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
