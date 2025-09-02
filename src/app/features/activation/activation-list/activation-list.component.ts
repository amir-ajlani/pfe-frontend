import { Component } from '@angular/core';
import {ActivationService} from "../../../api/service/activation.service";
import {AuthControllerService} from "../../../api/service/authController.service";


interface ActivationDisplay {
  id?: string;
  type?: string;
  customerName?: string;
  phoneNumber?: string;
  status?: string;
  activationDate?: Date;
  city?: string;
  governorate?: string;
  iccid?: string;
  pointOfSaleName?: string;
  // Type-specific fields
  boxSerialNumber?: string;
  adslLogin?: string;
  ontSerialNumber?: string;
  fixeActivationType?: string;
}

@Component({
  selector: 'app-activation-list',
  templateUrl: './activation-list.component.html',
  styleUrls: ['./activation-list.component.css']
})
export class ActivationListComponent {
  activations: ActivationDisplay[] = [];
  loading = false;
  error = '';
  showForm = false;

  // Filter options
  selectedActivationType = 'all';
  selectedStatus = 'all';
  searchTerm = '';

  // Pagination
  currentPage = 1;
  itemsPerPage = 10;
  totalItems = 0;

  // User context
  currentUser: any = null;
  pointOfSaleCode = '';

  constructor(
    private activationService: ActivationService,
    private authService: AuthControllerService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUserValue();
    // TODO: Get point of sale code from user context
    this.pointOfSaleCode = 'POS001'; // Temporary - should come from authenticated user
    this.loadActivations();
  }

  loadActivations(): void {
    this.loading = true;
    this.error = '';
    this.activations = [];

    // Load all activation types
    Promise.all([
      this.activationService.getAllBoxActivations().toPromise(),
      this.activationService.getAllFiberActivations().toPromise(),
      this.activationService.getAllFixeActivations().toPromise()
    ]).then(([boxActivations, fiberActivations, fixeActivations]) => {
      const allActivations: ActivationDisplay[] = [];

      // Process box activations
      (boxActivations || []).forEach(activation => {
        allActivations.push({
          id: activation.base!.id,
          type: 'BOX',
          customerName: activation.base!.customerName,
          phoneNumber: activation.base!.phoneNumber,
          status: activation.base!.status,
          activationDate: activation.base!.activationDate,
          city: activation.base!.city,
          governorate: activation.base!.governorate,
          iccid: activation.base!.iccid,
          pointOfSaleName: activation.base!.pointOfSaleName,
          boxSerialNumber: activation.boxSerialNumber,
          adslLogin: activation.adslLogin
        });
      });

      // Process fiber activations
      (fiberActivations || []).forEach(activation => {
        allActivations.push({
          id: activation.base!.id,
          type: 'FIBER',
          customerName: activation.base!.customerName,
          phoneNumber: activation.base!.phoneNumber,
          status: activation.base!.status,
          activationDate: activation.base!.activationDate,
          city: activation.base!.city,
          governorate: activation.base!.governorate,
          iccid: activation.base!.iccid,
          pointOfSaleName: activation.base!.pointOfSaleName,
          ontSerialNumber: activation.ontSerialNumber
        });
      });

      // Process fixe activations
      (fixeActivations || []).forEach(activation => {
        allActivations.push({
          id: activation.base!.id,
          type: 'FIXE',
          customerName: activation.base!.customerName,
          phoneNumber: activation.base!.phoneNumber,
          status: activation.base!.status,
          activationDate: activation.base!.activationDate,
          city: activation.base!.city,
          governorate: activation.base!.governorate,
          iccid: activation.base!.iccid,
          pointOfSaleName: activation.base!.pointOfSaleName,
          fixeActivationType: activation.activationType
        });
      });

      // Sort by activation date (newest first)
      this.activations = allActivations.sort((a, b) =>
        new Date(b.activationDate!).getTime() - new Date(a.activationDate!).getTime()
      );

      this.totalItems = this.activations.length;
      this.loading = false;
    }).catch(error => {
      this.error = 'Failed to load activations. Please try again.';
      this.loading = false;
      console.error('Error loading activations:', error);
    });
  }

  onAddActivation(): void {
    this.showForm = true;
  }

  onActivationCreated(activation: any): void {
    this.showForm = false;
    this.loadActivations(); // Reload to show the new activation
  }

  onFormCancel(): void {
    this.showForm = false;
  }

  // Filter and search methods
  get filteredActivations(): ActivationDisplay[] {
    let filtered = [...this.activations];

    // Filter by activation type
    if (this.selectedActivationType !== 'all') {
      filtered = filtered.filter(activation =>
        activation.type?.toLowerCase() === this.selectedActivationType.toLowerCase()
      );
    }

    // Filter by status
    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(activation =>
        activation.status?.toLowerCase() === this.selectedStatus.toLowerCase()
      );
    }

    // Search filter
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(activation =>
        activation.customerName?.toLowerCase().includes(term) ||
        activation.phoneNumber?.includes(term) ||
        activation.iccid?.toLowerCase().includes(term) ||
        activation.city?.toLowerCase().includes(term)
      );
    }

    return filtered;
  }

  get paginatedActivations(): ActivationDisplay[] {
    const filtered = this.filteredActivations;
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredActivations.length / this.itemsPerPage);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  onFilterChange(): void {
    this.currentPage = 1; // Reset to first page when filters change
  }

  // Utility methods
  getActivationTypeIcon(type: string | undefined): string {
    return this.activationService.getActivationTypeIcon(type);
  }

  getActivationStatusBadgeClass(status: string | undefined): string {
    return this.activationService.getActivationStatusBadgeClass(status);
  }

  getActivationTypeLabel(type: string | undefined): string {
    if (!type) {
      return 'Unknown';
    }
    switch (type.toUpperCase()) {
      case 'BOX': return 'Box';
      case 'FIBER': return 'Fiber';
      case 'FIXE': return 'Fixe';
      default: return type;
    }
  }

  getStatusLabel(status: string | undefined): string {
    if (!status) {
      return 'Unknown';
    }
    switch (status.toUpperCase()) {
      case 'PENDING': return 'Pending';
      case 'ACTIVE': return 'Active';
      case 'SUSPENDED': return 'Suspended';
      case 'CANCELLED': return 'Cancelled';
      default: return status;
    }
  }

  formatDate(date: Date | undefined): string {
    if (!date) {
      return 'N/A';
    }
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  trackByActivationId(index: number, activation: ActivationDisplay): string {
    return <string>activation.id;
  }

  getActivationTypes(): { value: string; label: string }[] {
    return [
      { value: 'all', label: 'All Types' },
      { value: 'box', label: 'Box' },
      { value: 'fiber', label: 'Fiber' },
      { value: 'fixe', label: 'Fixe' }
    ];
  }

  getStatusOptions(): { value: string; label: string }[] {
    return [
      { value: 'all', label: 'All Status' },
      { value: 'pending', label: 'Pending' },
      { value: 'active', label: 'Active' },
      { value: 'suspended', label: 'Suspended' },
      { value: 'cancelled', label: 'Cancelled' }
    ];
  }
}
