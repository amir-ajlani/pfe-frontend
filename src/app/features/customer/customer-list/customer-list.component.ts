import { Component } from '@angular/core';
import {CustomerService} from "../../../api/service/customerService";


export interface Customer {
  id?: string;
  msisdn: string;
  firstName?: string;
  lastName?: string;
  businessName?: string;
  dateOfBirth?: string;
  idNumber?: string;
  tradeRegisterNumber?: string;
  blacklisted?: boolean;
  createdAt?: Date;
  type: 'individual' | 'business';
}

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent {
  customers: Customer[] = [];
  loading = false;
  error = '';
  showForm = false;
  selectedCustomer: Customer | null = null;
  isEditMode = false;

  // Filter and search
  searchTerm = '';
  selectedType = 'all';

  // Pagination
  currentPage = 1;
  itemsPerPage = 10;
  totalItems = 0;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.error = '';

    // Load both individual and business customers
    Promise.all([
      this.customerService.getAllIndividualCustomers().toPromise(),
      this.customerService.getAllBusinessCustomers().toPromise()
    ]).then(([individualCustomers, businessCustomers]) => {
      const individual = (individualCustomers || []).map(c => ({ ...c, type: 'individual' as const }));
      const business = (businessCustomers || []).map(c => ({ ...c, type: 'business' as const }));

      this.customers = [...individual, ...business] as Customer[];
      this.totalItems = this.customers.length;
      this.loading = false;
    }).catch(error => {
      this.error = 'Failed to load customers. Please try again.';
      this.loading = false;
      console.error('Error loading customers:', error);
    });
  }

  get filteredCustomers(): Customer[] {
    let filtered = [...this.customers];

    // Filter by type
    if (this.selectedType !== 'all') {
      filtered = filtered.filter(customer => customer.type === this.selectedType);
    }

    // Search filter
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(customer =>
        customer.msisdn?.includes(term) ||
        customer.firstName?.toLowerCase().includes(term) ||
        customer.lastName?.toLowerCase().includes(term) ||
        customer.businessName?.toLowerCase().includes(term) ||
        customer.idNumber?.includes(term) ||
        customer.tradeRegisterNumber?.includes(term)
      );
    }

    return filtered;
  }

  get paginatedCustomers(): Customer[] {
    const filtered = this.filteredCustomers;
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredCustomers.length / this.itemsPerPage);
  }

  onAddCustomer(): void {
    this.selectedCustomer = null;
    this.isEditMode = false;
    this.showForm = true;
  }

  onEditCustomer(customer: Customer): void {
    this.selectedCustomer = { ...customer };
    this.isEditMode = true;
    this.showForm = true;
  }

  onDeleteCustomer(customer: Customer): void {
    if (confirm(`Are you sure you want to delete customer ${this.getCustomerDisplayName(customer)}?`)) {
      this.loading = true;

      if (customer.type === 'individual') {
        this.customerService.deleteIndividualCustomer(customer.id!).subscribe({
          next: () => {
            this.loadCustomers();
          },
          error: (error: any) => {
            this.error = 'Failed to delete customer. Please try again.';
            this.loading = false;
            console.error('Error deleting customer:', error);
          }
        });
      } else {
        this.customerService.deleteBusinessCustomer(customer.id!).subscribe({
          next: () => {
            this.loadCustomers();
          },
          error: (error: any) => {
            this.error = 'Failed to delete customer. Please try again.';
            this.loading = false;
            console.error('Error deleting customer:', error);
          }
        });
      }
    }
  }

  onFormSubmitted(): void {
    this.showForm = false;
    this.selectedCustomer = null;
    this.loadCustomers();
  }

  onFormCancelled(): void {
    this.showForm = false;
    this.selectedCustomer = null;
  }

  getCustomerDisplayName(customer: Customer): string {
    if (customer.type === 'individual') {
      return `${customer.firstName} ${customer.lastName}`;
    } else {
      return customer.businessName || 'Unknown Business';
    }
  }

  getCustomerTypeLabel(type: string): string {
    return type === 'individual' ? 'Individual' : 'Business';
  }

  getCustomerTypeBadgeClass(type: string): string {
    return type === 'individual' ? 'badge-primary' : 'badge-info';
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  onFilterChange(): void {
    this.currentPage = 1; // Reset to first page when filters change
  }

  trackByCustomerId(index: number, customer: Customer): string {
    return customer.id || index.toString();
  }
}
