import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {PartnerControllerService} from "../../../api/service/partnerController.service";
import Swal from "sweetalert2";
import {PointOfSaleControllerService} from "../../../api/service/pointOfSaleController.service";
import {PartnerRequestDTO} from "../../../api/model/partnerRequestDTO";
import {PointOfSaleRequestDTO} from "../../../api/model/pointOfSaleRequestDTO";
import {Governorate} from "../../../api/model/governorate";
import {GovernorateControllerService} from "../../../api/service/governorateController.service";

@Component({
  selector: 'app-partner-form',
  templateUrl: './partner-form.component.html',
  styleUrls: ['./partner-form.component.css']
})
export class PartnerFormComponent {
  partnerForm!: FormGroup;
  loading = false;
  governorates:Governorate[]=[];
  constructor(private formBuilder: FormBuilder,private partnerService:PartnerControllerService,private posService:PointOfSaleControllerService,
              private governorateService:GovernorateControllerService){}

  ngOnInit() {
    this.governorateService.getAllGovernorate().subscribe({
      next: (data) => {
        this.governorates=data;
      },
      error: (err) => {

      }
    })
    this.partnerForm = this.formBuilder.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', Validators.required],
      userUsername: ['', Validators.required],
      password: ['default123456'],

      pointOfSaleCode: [''],
      pointOfSaleName: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      telephone: [''],
      saleType: [''],
      status: ['A', Validators.required],
      governorateCode: ['', Validators.required]


    })
  }

  addPartner() {

    if (this.partnerForm.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'Formulaire incomplet',
        text: 'Merci de remplir tous les champs obligatoires.'
      });
      return;
    }
    const partnerDto:PartnerRequestDTO={
      name:this.partnerForm.get('name')?.value,
      email:this.partnerForm.get('email')?.value,
      phone:this.partnerForm.get('phone')?.value,
      userUsername:this.partnerForm.get('userUsername')?.value,
      password:'default123456'
    }
    this.loading = true;
    this.partnerService.create4(partnerDto).subscribe({
      next: (data) => {
        const posDto:PointOfSaleRequestDTO={
          responsableId:data.id,
          address:this.partnerForm.get('address')?.value,
          city:this.partnerForm.get('city')?.value,
          governorateCode:this.partnerForm.get('governorateCode')?.value,
          saleType:this.partnerForm.get('saleType')?.value,
          status:this.partnerForm.get('status')?.value,
          pointOfSaleCode:this.partnerForm.get('pointOfSaleCode')?.value,
          pointOfSaleName:this.partnerForm.get('pointOfSaleName')?.value,
           telephone :this.partnerForm.get('telephone')?.value
        }

        this.loading = false;

        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Partenaire ajouté avec succès !'
        });

        this.partnerForm.reset({ status: 'A' });
      },
      error: (err) => {
        this.loading = false; // stop loader
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Une erreur est survenue lors de l\'ajout de l\'offre.'
        });
        console.error(err);
      }
    });
  }
}
