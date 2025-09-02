import { Component } from '@angular/core';
import {ParamServiceControllerService} from "../../../api/service/paramServiceController.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import Swal from 'sweetalert2';
@Component({
  selector: 'app-offer-form',
  templateUrl: './offer-form.component.html',
  styleUrls: ['./offer-form.component.css']
})
export class OfferFormComponent {
  offreForm!: FormGroup;
  loading = false;
  constructor(private offerService: ParamServiceControllerService, private formBuilder: FormBuilder) {
  }

  ngOnInit() {
    this.offreForm = this.formBuilder.group({
      offre: ['', Validators.required],
      tmcode: ['', Validators.required],
      sncode: ['', Validators.required],
      prix: ['', Validators.required],
      debit: ['', Validators.required],
      type: ['FIBER', Validators.required]
    })
  }
  addOffre(): void {
    console.log(this.offreForm.value);
    if (this.offreForm.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'Formulaire incomplet',
        text: 'Merci de remplir tous les champs obligatoires.'
      });
      return;
    }
    this.loading = true;
    this.offerService.create5(this.offreForm.value).subscribe({
      next: (data) => {
        this.loading = false; // stop loader
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Offre ajoutée avec succès !'
        });
        this.offreForm.reset({ type: 'FIBER' }); // reset form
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
