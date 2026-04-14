import { Component, ChangeDetectionStrategy } from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { SidebarComponent } from '../../shared/components/sidebar/sidebar';

import { NavbarComponent } from '../../shared/components/navbar/navbar';

@Component({

  selector: 'app-main-layout',

  imports: [RouterOutlet, SidebarComponent, NavbarComponent],

  templateUrl: './main-layout.html',

  styleUrl: './main-layout.css',

  changeDetection: ChangeDetectionStrategy.OnPush

})

export class MainLayoutComponent {}
 