import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AuthControllerService} from "../../api/service/authController.service";
import { UserAccountResponseDTO} from "../../api/model/userAccountResponseDTO";
import { Observable } from 'rxjs';

@Component({
  selector: 'main-navbar',
  templateUrl: './main-navbar.component.html',
  styleUrls: ['./main-navbar.component.css']
})

export class MainNavbarComponent implements OnInit {

  flag: boolean = true;
  currentUser$: Observable<UserAccountResponseDTO | null>;

  constructor(
    private translate: TranslateService,
    private authService: AuthControllerService
  ) {
    this.translate.setDefaultLang('en');
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {
    // Remove the error throw
  }


  toTranslate(e: string) {
    if (e === 'en') {
      this.flag = true;
    }
    else {
      this.flag = false;
    }
    this.translate.use(e);
  }

  logout(): void {
    this.authService.logout();
  }

}
