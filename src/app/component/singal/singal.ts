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
    this.count.set((this.count()+1));
  }

}
