import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentStore } from '../../state/payment.store';
import { PatientStore } from '../../state/pacientes.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaymentFormDialogComponent } from './payment-form-dialog.component';
import { Payment } from '../../api/models/payment';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-payments-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './payments-list.component.html',
})
export class PaymentsListComponent implements OnInit {
  readonly store = inject(PaymentStore);
  readonly patientStore = inject(PatientStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  readonly mappedPayments = computed(() => {
    const payments = this.store.payments();
    const patients = this.patientStore.patients();
    
    return payments.map(p => {
      const patient = patients.find(pat => pat.id === p.patient_id);
      return {
        ...p,
        patientName: patient ? `${patient.name} ${patient.last_name}` : 'Paciente desconocido',
        balance: (p.total || 0) - (p.paid_amount || 0)
      };
    });
  });

  ngOnInit(): void {
    this.store.loadPayments();
    this.patientStore.loadPatients();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(PaymentFormDialogComponent, {
      width: '600px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: Payment) => {
      if (result) {
        this.store.createPayment(result).subscribe({
          next: () => {
            this.snackBar.open('Pago registrado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al registrar pago', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(payment: Payment): void {
    const dialogRef = this.dialog.open(PaymentFormDialogComponent, {
      width: '600px',
      disableClose: true,
      data: { payment }
    });

    dialogRef.afterClosed().subscribe((result: Payment) => {
      if (result) {
        this.store.updatePayment(payment.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Pago actualizado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar pago', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(payment: Payment): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Registro de Pago',
        message: `¿Estás seguro de que deseas eliminar este registro de pago?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deletePayment(payment.id!).subscribe({
          next: () => {
            this.snackBar.open('Registro eliminado', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }

  getPaymentMethodLabel(method: string | null | undefined): string {
    const methods: { [key: string]: string } = {
      'Cash': 'Efectivo',
      'Credit Card': 'T. Crédito',
      'Debit Card': 'T. Débito',
      'Transfer': 'Transferencia',
      'Other': 'Otro'
    };
    return method ? (methods[method] || method) : 'No especificado';
  }
}
