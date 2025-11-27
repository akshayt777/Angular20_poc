import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow-statement',
  imports: [CommonModule, FormsModule],
  templateUrl: './control-flow-statement.html',
  styleUrl: './control-flow-statement.css',
})
export class ControlFlowStatement {

  isChecked: boolean = false;

  students: any = [
    { name: "Aarav Patel", class: "A", standard: 5 },
    { name: "Riya Sharma", class: "B", standard: 5 },
    { name: "Vivaan Mehta", class: "C", standard: 6 },
    { name: "Ananya Singh", class: "A", standard: 6 },
    { name: "Arjun Nair", class: "B", standard: 7 },
    { name: "Isha Kapoor", class: "C", standard: 7 },
    { name: "Krish Malhotra", class: "A", standard: 8 },
    { name: "Sara Desai", class: "B", standard: 8 },
    { name: "Mihir Joshi", class: "C", standard: 9 },
    { name: "Dia Khanna", class: "A", standard: 9 },
    { name: "Kabir Rao", class: "B", standard: 10 },
    
  ];

}
