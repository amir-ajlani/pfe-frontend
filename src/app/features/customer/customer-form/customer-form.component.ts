import {Component, EventEmitter, Input, Output} from '@angular/core';
import {IndividualCustomerRequestDTO} from "../../../api/model/individualCustomerRequestDTO";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Customer} from "../../../api/service/api";
import {CustomerService} from "../../../api/service/customerService";
import {BusinessCustomerRequestDTO} from "../../../api/model/businessCustomerRequestDTO";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-customer-form',
  templateUrl: './customer-form.component.html',
  styleUrls: ['./customer-form.component.css']
})
export class CustomerFormComponent {
  @Input() customer: Customer | null = null;
  @Input() isEditMode = false;
  @Output() submit = new EventEmitter<Customer>();
  @Output() cancel = new EventEmitter<void>();



  customerForm: FormGroup;
  loading = false;
  customerTypes: { value: string; label: string }[] = [];
  selectedCustomerType = 'individual';

  constructor( private formBuilder: FormBuilder, private customerService: CustomerService ) {
    this.customerForm = this.createForm();
  }

  ngOnInit(): void {
    this.customerTypes = this.customerService.getCustomerTypes();
    if (this.customer) {
      this.populateForm();
    }
  }

  private createForm(): FormGroup {
    return this.formBuilder.group({
      customerType: ['individual', [Validators.required]],
      msisdn: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      // Individual customer fields
      firstName: [''],
      lastName: [''],
      dateOfBirth: [''],
      idNumber: [''],
      // Business customer fields
      businessName: [''],
      tradeRegisterNumber: ['']
    });
  }

  private populateForm(): void {
    if (!this.customer) return;

    if (this.customerService.isIndividualCustomer(this.customer)) {
      this.selectedCustomerType = 'individual';
      this.customerForm.patchValue({
        customerType: 'individual',
        msisdn: this.customer.msisdn,
        firstName: this.customer.firstName,
        lastName: this.customer.lastName,
        dateOfBirth: this.customer.dateOfBirth,
        idNumber: this.customer.idNumber
      });
    } else if (this.customerService.isBusinessCustomer(this.customer)) {
      this.selectedCustomerType = 'business';
      this.customerForm.patchValue({
        customerType: 'business',
        msisdn: this.customer.msisdn,
        businessName: this.customer.businessName,
        tradeRegisterNumber: this.customer.tradeRegisterNumber
      });
    }

    this.updateValidators();
  }

  onCustomerTypeChange(): void {
    this.selectedCustomerType = this.customerForm.get('customerType')?.value;
    this.updateValidators();
    this.clearTypeSpecificFields();
  }

  private updateValidators(): void {
    const firstName = this.customerForm.get('firstName');
    const lastName = this.customerForm.get('lastName');
    const dateOfBirth = this.customerForm.get('dateOfBirth');
    const idNumber = this.customerForm.get('idNumber');
    const businessName = this.customerForm.get('businessName');
    const tradeRegisterNumber = this.customerForm.get('tradeRegisterNumber');

    // Clear all validators first
    [firstName, lastName, dateOfBirth, idNumber, businessName, tradeRegisterNumber].forEach(control => {
      control?.clearValidators();
      control?.updateValueAndValidity();
    });

    if (this.selectedCustomerType === 'individual') {
      firstName?.setValidators([Validators.required, Validators.maxLength(50)]);
      lastName?.setValidators([Validators.required, Validators.maxLength(50)]);
      dateOfBirth?.setValidators([Validators.required]);
      idNumber?.setValidators([Validators.required, Validators.maxLength(20)]);
    } else if (this.selectedCustomerType === 'business') {
      businessName?.setValidators([Validators.required, Validators.maxLength(100)]);
      tradeRegisterNumber?.setValidators([Validators.required, Validators.maxLength(20)]);
    }

    // Update validity
    [firstName, lastName, dateOfBirth, idNumber, businessName, tradeRegisterNumber].forEach(control => {
      control?.updateValueAndValidity();
    });
  }

  private clearTypeSpecificFields(): void {
    if (this.selectedCustomerType === 'individual') {
      this.customerForm.patchValue({
        businessName: '',
        tradeRegisterNumber: ''
      });
    } else {
      this.customerForm.patchValue({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        idNumber: ''
      });
    }
  }

  get f() {
    return this.customerForm.controls;
  }

  onSubmit(): void {
    if (this.customerForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.loading = true;
    const formValue = this.customerForm.value;

    if (this.selectedCustomerType === 'individual') {
      const customerData: IndividualCustomerRequestDTO = {
        msisdn: formValue.msisdn,
        firstName: formValue.firstName,
        lastName: formValue.lastName,
        dateOfBirth: formValue.dateOfBirth,
        idNumber: formValue.idNumber
      };

      this.customerService.createIndividualCustomer(customerData).subscribe({
        next: (customer) => {
          this.loading = false;

          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Client ajouté avec succès !'
          });
          this.customerForm.reset();
          this.submit.emit(customer);
        },
        error: (error) => {
          this.loading = false;
          console.error('Error creating individual customer:', error);
        }
      });
    } else {
      const customerData: BusinessCustomerRequestDTO = {
        msisdn: formValue.msisdn,
        businessName: formValue.businessName,
        tradeRegisterNumber: formValue.tradeRegisterNumber
      };

      this.customerService.createBusinessCustomer(customerData).subscribe({
        next: (customer) => {
          this.loading = false;
          this.submit.emit(customer);
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Client ajouté avec succès !'
          });
          this.customerForm.reset()
        },
        error: (error) => {
          this.loading = false;
          console.error('Error creating business customer:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.customerForm.controls).forEach(key => {
      const control = this.customerForm.get(key);
      control?.markAsTouched();
    });
  }

  getFormTitle(): string {
    return this.isEditMode ? 'Edit Customer' : 'Add New Customer';
  }

  getSubmitButtonText(): string {
    return this.isEditMode ? 'Update Customer' : 'Create Customer';
  }

  trackByValue(index: number, item: any): any {
    return item.value;
  }
}
