import { Component, signal, OnInit  } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { DataBinding } from './component/data-binding/data-binding';
import { NgIf } from "./component/ng-if/ng-if";
import { NgFor } from './component/ng-for/ng-for';
import { NgStyle } from "./component/ng-style/ng-style";
import { LogIn } from './component/log-in/log-in';
import { FormsModule } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DataBinding, NgIf, NgFor, NgStyle, RouterLinkWithHref, LogIn, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  implements OnInit {
  protected readonly title = signal('angular20');

 
  isLoginPage: boolean = false;

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {}

  ngOnInit() {
    // Check if the route is login
    this.router.events.subscribe(() => {
      this.isLoginPage = this.router.url === '/logIn';
    });
  }
}

