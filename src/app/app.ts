import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { DataBinding } from './component/data-binding/data-binding';
import { NgIf } from "./component/ng-if/ng-if";
import { NgFor } from './component/ng-for/ng-for';
import { NgStyle } from "./component/ng-style/ng-style";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DataBinding, NgIf, NgFor, NgStyle, RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular20');
}
