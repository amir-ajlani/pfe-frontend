import { Component } from '@angular/core';
import {GlobalService} from "../../api/service/global.service";

@Component({
  selector: 'content-wrapper',
  templateUrl: './content-wrapper.component.html',
  styleUrls: ['./content-wrapper.component.css']
})
export class ContentWrapperComponent {

  constructor(private globalService: GlobalService) {
  }
  label$ = this.globalService.mainCardTitle$;
  breadcrumb$ = this.globalService.breadcrumb$;

}
