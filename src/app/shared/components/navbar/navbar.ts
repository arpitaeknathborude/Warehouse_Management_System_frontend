import { Component, ChangeDetectionStrategy, inject, Input } from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';

@Component({

  selector: 'app-navbar',

  templateUrl: './navbar.html',

  styleUrl: './navbar.css',

  changeDetection: ChangeDetectionStrategy.OnPush

})

export class NavbarComponent {

  private auth = inject(AuthService);

  private router = inject(Router);

  role = this.auth.roleSignal;

  
  logout() {

    this.auth.logout();

    this.router.navigateByUrl('/');

  }
  goToNotification(){
    console.log("clicked");
    this.router.navigateByUrl('/notification');
  }

}
 