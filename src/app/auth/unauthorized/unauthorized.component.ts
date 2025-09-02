import { Component } from '@angular/core';
import {AuthControllerService} from "../../api/service/authController.service";

@Component({
  selector: 'app-unauthorized',
  templateUrl: './unauthorized.component.html',
  styleUrls: ['./unauthorized.component.css']
})
export class UnauthorizedComponent {
  constructor(private authService: AuthControllerService) {}

  goBack(): void {
    window.history.back();
  }

  logout(): void {
    this.authService.logout();
  }
}
