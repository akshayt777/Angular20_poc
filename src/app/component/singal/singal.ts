import { CommonModule } from '@angular/common';
import { Component,Signal,signal } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-singal',
  imports: [CommonModule, FormsModule],
  templateUrl: './singal.html',
  styleUrl: './singal.css',
})
export class Singal {

  employeeName = signal<string>('');

  count = signal<number>(0);






  onClick(){
    const savedCount =this.count.set((this.count()+1));
  
    
  }

  onReset(){
    this.count.set(0);
  }

}
