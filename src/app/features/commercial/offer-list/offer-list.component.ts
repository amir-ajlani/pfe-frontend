import {AfterContentChecked, Component, OnInit} from '@angular/core';
import {ParamServiceResponseDTO} from "../../../api/model/paramServiceResponseDTO";
import {ParamServiceControllerService} from "../../../api/service/paramServiceController.service";

@Component({
  selector: 'app-offer-list',
  templateUrl: './offer-list.component.html',
  styleUrls: ['./offer-list.component.css']
})
export class OfferListComponent implements AfterContentChecked, OnInit {

  offers: ParamServiceResponseDTO[] = [];

  constructor(private offerSercice: ParamServiceControllerService) { }
  ngAfterContentChecked(): void {

  }
  ngOnInit(): void {
    this.getAllOffers()
  }


  getAllOffers(){
    this.offerSercice.getAll5().subscribe(data => {
      this.offers = data;
      console.log("data data", this.offers);
    });

  }
}
