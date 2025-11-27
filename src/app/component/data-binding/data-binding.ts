import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {

  firstName:string='Akshay';
  rollNumber: number = 123;
  isActive: boolean = true;
  currentDate:Date = new Date()
  mytextHolder: string =' Enter Full name here';
  classBlue:string = 'bg-secondary';
  game:string=''
  city : string ='Pune'



  constructor(){

    console.log(this.firstName)

    console.log(this.isActive = false)

  

  }

  showWelcomeMessage(){
    alert('Welcome to Angular 20')
  }

  onChnageevent(){
    alert ('City has been chnaged')
  }
 

}
