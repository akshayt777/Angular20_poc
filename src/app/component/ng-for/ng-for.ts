import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-for',
  imports: [CommonModule],
  templateUrl: './ng-for.html',
  styleUrl: './ng-for.css',
})
export class NgFor {

   students = [
    {
      name: "Rahul",
      age: 18,
      favSport: "Cricket",
      favColor: "Blue"
    },
    {
      name: "Sneha",
      age: 17,
      favSport: "Badminton",
      favColor: "Pink"
    },
    {
      name: "Amit",
      age: 19,
      favSport: "Football",
      favColor: "Green"
    },
    {
      name: "Priya",
      age: 18,
      favSport: "Chess",
      favColor: "Purple"
    }
  ];
  

}
