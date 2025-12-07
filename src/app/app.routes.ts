import { Routes } from '@angular/router';

import { NgMaterailAccordian } from './component/ng-materail-accordian/ng-materail-accordian';
import { DataBinding } from './component/data-binding/data-binding';
import { NgFor } from './component/ng-for/ng-for';
import { NgIf } from './component/ng-if/ng-if';
import { NgStyle } from './component/ng-style/ng-style';
import { ControlFlowStatement } from './component/control-flow-statement/control-flow-statement';
import { Directive } from './component/directive/directive';
import { Singal } from './component/singal/singal';
import { LogIn } from './component/log-in/log-in';


export const routes: Routes = [
    { path: '', redirectTo: 'logIn', pathMatch: 'full' },
    { path: 'data-binding', component: DataBinding },
    { path: 'Material-Accordian', component: NgMaterailAccordian },
    { path: 'Directive', component: Directive },
    { path: 'ng-for', component: NgFor },
    { path: 'ng-if', component: NgIf},
    { path: 'ng-style', component: NgStyle },
    { path: 'IF-Else-for', component: ControlFlowStatement },
    { path: 'signal', component: Singal },
    { path: 'logIn', component: LogIn },
     { path: '**', redirectTo: 'login' }
    
    
  ];
