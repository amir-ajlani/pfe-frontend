import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ActivationType, Customer, ProductControllerService} from "../../../api/service/api";
import {ProductResponse} from "../../../api/model/productResponse";
import {CustomerService} from "../../../api/service/customerService";
import {ActivationService} from "../../../api/service/activation.service";
import {BoxActivationRequest} from "../../../api/model/boxActivationRequest";
import {FiberActivationRequest} from "../../../api/model/fiberActivationRequest";
import {FixeActivationRequest} from "../../../api/model/fixeActivationRequest";

@Component({
  selector: 'app-activation-form',
  templateUrl: './activation-form.component.html',
  styleUrls: ['./activation-form.component.css']
})
export class ActivationFormComponent {
  @Input() pointOfSaleCode: string = '';
  @Output() submit = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  activationForm: FormGroup;
  loading = false;
  error = '';

  // Form data
  activationTypes: { value: ActivationType; label: string; icon: string }[] = [];
  fixeActivationTypes: { value: string; label: string }[] = [];
  customers: Customer[] = [];
  products: ProductResponse[] = [];

  // Form state
  selectedActivationType: ActivationType = 'box';
  showCustomerForm = false;
  loadingCustomers = false;
  loadingProducts = false;

  constructor(
    private formBuilder: FormBuilder,
    private activationService: ActivationService,
    private customerService: CustomerService,
    private productService: ProductControllerService
  ) {
    this.activationForm = this.createForm();
  }

  ngOnInit(): void {
    this.activationTypes = this.activationService.getActivationTypes();
    this.fixeActivationTypes = this.activationService.getFixeActivationTypes();
    this.loadCustomers();
    this.loadProducts();
  }

  private createForm(): FormGroup {
    return this.formBuilder.group({
      // Activation type
      activationType: ['box', [Validators.required]],

      // Base activation fields
      iccid: ['', [Validators.required, Validators.maxLength(20)]],
      customerId: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      city: ['', [Validators.required, Validators.maxLength(50)]],
      governorate: ['', [Validators.required, Validators.maxLength(50)]],
      delegation: ['', [Validators.required, Validators.maxLength(50)]],
      kitCode: ['', [Validators.maxLength(15)]],
      snCodeCpe: [''],
      tmCode: ['', [Validators.required, Validators.maxLength(10)]],
      snCode: ['', [Validators.required, Validators.maxLength(10)]],

      // Box activation specific fields
      boxSerialNumber: [''],
      adslLogin: [''],
      adslPassword: [''],

      // Fiber activation specific fields
      ontSerialNumber: [''],

      // Fixe activation specific fields
      fixeActivationType: ['indoor']
    });
  }

  private loadCustomers(): void {
    this.loadingCustomers = true;

    // Load both individual and business customers
    Promise.all([
      this.customerService.getAllIndividualCustomers().toPromise(),
      this.customerService.getAllBusinessCustomers().toPromise()
    ]).then(([individualCustomers, businessCustomers]) => {
      this.customers = [
        ...(individualCustomers || []),
        ...(businessCustomers || [])
      ];
      this.loadingCustomers = false;
    }).catch(error => {
      console.error('Error loading customers:', error);
      this.loadingCustomers = false;
    });
  }

  private loadProducts(): void {
    this.loadingProducts = true;
    this.productService.getAll2().subscribe({
      next: (products: ProductResponse[]) => {
        this.products = products;
        this.loadingProducts = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loadingProducts = false;
      }
    });
  }

  onActivationTypeChange(): void {
    this.selectedActivationType = this.activationForm.get('activationType')?.value;
    this.updateValidators();
    this.clearTypeSpecificFields();
  }

  private updateValidators(): void {
    const boxSerialNumber = this.activationForm.get('boxSerialNumber');
    const adslLogin = this.activationForm.get('adslLogin');
    const adslPassword = this.activationForm.get('adslPassword');
    const ontSerialNumber = this.activationForm.get('ontSerialNumber');

    // Clear all type-specific validators
    [boxSerialNumber, adslLogin, adslPassword, ontSerialNumber].forEach(control => {
      control?.clearValidators();
      control?.updateValueAndValidity();
    });

    // Set validators based on activation type
    switch (this.selectedActivationType) {
      case 'box':
        boxSerialNumber?.setValidators([Validators.required, Validators.maxLength(20)]);
        adslLogin?.setValidators([Validators.required, Validators.maxLength(50)]);
        adslPassword?.setValidators([Validators.required, Validators.maxLength(50)]);
        break;
      case 'fiber':
        ontSerialNumber?.setValidators([Validators.required, Validators.maxLength(20)]);
        break;
      case 'fixe':
        // Fixe activation doesn't have additional required fields beyond the base
        break;
    }

    // Update validity
    [boxSerialNumber, adslLogin, adslPassword, ontSerialNumber].forEach(control => {
      control?.updateValueAndValidity();
    });
  }

  private clearTypeSpecificFields(): void {
    this.activationForm.patchValue({
      boxSerialNumber: '',
      adslLogin: '',
      adslPassword: '',
      ontSerialNumber: ''
    });
  }

  onAddCustomer(): void {
    this.showCustomerForm = true;
  }

  onCustomerCreated(customer: Customer): void {
    this.customers.push(customer);
    this.activationForm.patchValue({ customerId: customer.id });
    this.showCustomerForm = false;
  }

  onCustomerFormCancel(): void {
    this.showCustomerForm = false;
  }

  get f() {
    return this.activationForm.controls;
  }

  onSubmit(): void {
    if (this.activationForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.loading = true;
    this.error = '';

    const formValue = this.activationForm.value;
    const baseActivation = {
      iccid: formValue.iccid,
      customerId: formValue.customerId,
      pointOfSaleCode: this.pointOfSaleCode,
      phoneNumber: formValue.phoneNumber,
      city: formValue.city,
      governorate: formValue.governorate,
      delegation: formValue.delegation,
      kitCode: formValue.kitCode,
      snCodeCpe: formValue.snCodeCpe ? parseInt(formValue.snCodeCpe) : undefined,
      tmCode: formValue.tmCode,
      snCode: formValue.snCode
    };

    switch (this.selectedActivationType) {
      case 'box':
        const boxRequest: BoxActivationRequest = {
          base: baseActivation,
          boxSerialNumber: formValue.boxSerialNumber,
          adslLogin: formValue.adslLogin,
          adslPassword: formValue.adslPassword
        };
        this.createBoxActivation(boxRequest);
        break;

      case 'fiber':
        const fiberRequest: FiberActivationRequest = {
          base: baseActivation,
          ontSerialNumber: formValue.ontSerialNumber
        };
        this.createFiberActivation(fiberRequest);
        break;

      case 'fixe':
        const fixeRequest: FixeActivationRequest = {
          base: baseActivation,
          activationType: formValue.fixeActivationType
        };
        this.createFixeActivation(fixeRequest);
        break;
    }
  }

  private createBoxActivation(request: BoxActivationRequest): void {
    this.activationService.createBoxActivation(request).subscribe({
      next: (response) => {
        this.loading = false;
        this.submit.emit(response);
      },
      error: (error) => {
        this.loading = false;
        this.error = 'Failed to create box activation. Please try again.';
        console.error('Error creating box activation:', error);
      }
    });
  }

  private createFiberActivation(request: FiberActivationRequest): void {
    this.activationService.createFiberActivation(request).subscribe({
      next: (response) => {
        this.loading = false;
        this.submit.emit(response);
      },
      error: (error) => {
        this.loading = false;
        this.error = 'Failed to create fiber activation. Please try again.';
        console.error('Error creating fiber activation:', error);
      }
    });
  }

  private createFixeActivation(request: FixeActivationRequest): void {
    this.activationService.createFixeActivation(request).subscribe({
      next: (response) => {
        this.loading = false;
        this.submit.emit(response);
      },
      error: (error) => {
        this.loading = false;
        this.error = 'Failed to create fixe activation. Please try again.';
        console.error('Error creating fixe activation:', error);
      }
    });
  }

  onCancel(): void {
    this.cancel.emit();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.activationForm.controls).forEach(key => {
      const control = this.activationForm.get(key);
      control?.markAsTouched();
    });
  }

  getCustomerDisplayName(customer: Customer): string {
    return this.customerService.getCustomerDisplayName(customer);
  }

  trackByCustomerId(index: number, customer: Customer): string {
    return customer.id || index.toString();
  }

  trackByProductCode(index: number, product: ProductResponse): string {
    return <string>product.code;
  }

  trackByValue(index: number, item: any): any {
    return item.value;
  }
}
