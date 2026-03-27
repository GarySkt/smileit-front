import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { PaymentStore } from '../../state/payment.store';
import { PatientStore } from '../../state/pacientes.store';
import { Payment } from '../../api/models/payment';
import { Patient } from '../../api/models/patient';
import { map, startWith } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-payment-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, TablerIconsModule],
  templateUrl: './payment-form-dialog.component.html',
})
export class PaymentFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<PaymentFormDialogComponent>);
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  
  readonly store = inject(PaymentStore);
  readonly patientStore = inject(PatientStore);

  isEditMode = false;
  filteredPatients!: Observable<Patient[]>;

  paymentMethods = [
    { value: 'Cash', label: 'Efectivo' },
    { value: 'Credit Card', label: 'Tarjeta de Crédito' },
    { value: 'Debit Card', label: 'Tarjeta de Débito' },
    { value: 'Transfer', label: 'Transferencia' },
    { value: 'Other', label: 'Otro' }
  ];

  paymentForm: FormGroup = this.fb.group({
    id: [null],
    patient_id: ['', [Validators.required]],
    paid_amount: [null, [Validators.required, Validators.min(0.01)]],
    total: [null, [Validators.min(0)]],
    balance: [null],
    payment_date: [new Date().toISOString().split('T')[0], [Validators.required]],
    payment_method: ['Cash', [Validators.required]],
    treatment_id: [null],
    unit_price: [null]
  });

  ngOnInit(): void {
    this.patientStore.loadPatients();

    if (this.data && this.data.payment) {
      this.isEditMode = true;
      const paymentDate = this.data.payment.payment_date 
        ? new Date(this.data.payment.payment_date).toISOString().split('T')[0] 
        : new Date().toISOString().split('T')[0];
        
      this.paymentForm.patchValue({
        ...this.data.payment,
        payment_date: paymentDate
      });
    }

    this.filteredPatients = this.paymentForm.get('patient_id')!.valueChanges.pipe(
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
    if (this.paymentForm.valid) {
      const formValue = this.paymentForm.value;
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
