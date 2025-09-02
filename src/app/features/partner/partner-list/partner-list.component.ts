import { Component, OnInit } from '@angular/core';
import { PartnerControllerService} from "../../../api/service/partnerController.service";
import { PartnerResponseDTO} from "../../../api/model/partnerResponseDTO";

@Component({
  selector: 'app-partner-list',
  templateUrl: './partner-list.component.html',
  styleUrls: ['./partner-list.component.css']
})
export class PartnerListComponent implements OnInit {
  partners: PartnerResponseDTO[] = [];

  constructor(private partnerService:PartnerControllerService) {}

  ngOnInit(): void {
    this.loadPartners();
  }

  loadPartners(): void {
    this.partnerService.getAll4().subscribe({
      next: data => this.partners = data,
      error: err => console.error(err)
    });
  }

  deletePartner(id: string): void {
    if(confirm('Are you sure you want to delete this partner?')) {
      this.partnerService.delete4(Number(id)).subscribe({
        next: () => {
          this.partners = this.partners.filter(p => p.id !== Number(id));
        },
        error: (err) => console.error('Error deleting partner', err),
        complete: () => console.log(`Partner ${id} deleted`)
      });
    }
  }
}
