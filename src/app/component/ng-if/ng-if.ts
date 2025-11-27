import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-ng-if',
  imports: [CommonModule, FormsModule, ],
  templateUrl: './ng-if.html',
  styleUrl: './ng-if.css',
})
export class NgIf {

  divVisible : boolean = true;

  variable1:string ="";
  variable2: string ="";


  hideDiv(){
    this.divVisible=false
  }

  showdiv(){

    this.divVisible= true

  }

}
