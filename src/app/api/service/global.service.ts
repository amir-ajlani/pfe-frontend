import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  private mainCardTitle: BehaviorSubject<string> = new BehaviorSubject<string>('Dashboard');
  mainCardTitle$: Observable<string> = this.mainCardTitle.asObservable();

  private breadcrumb: BehaviorSubject<Array<{ text: string, route: string, icon?: string }>> = new BehaviorSubject<Array<{ text: string, route: string, icon?: string }>>([]);
  breadcrumb$: Observable<Array<{ text: string, route: string, icon?: string }>> = this.breadcrumb.asObservable();

  constructor() { }
  changeMainCardTitle(new_title:string):void {
    this.mainCardTitle.next(new_title);
  }

  changeBreadcrumb(new_breadcrumb: Array<{ text: string, route: string, icon?: string }>): void {
    this.breadcrumb.next(new_breadcrumb);
  }
}
