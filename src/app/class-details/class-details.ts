import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GymData } from '../gym-data';
import { ClassItem } from '../class-item/class-item';

@Component({
  standalone: true,
  selector: 'app-class-details',
  imports: [CommonModule, RouterLink, ClassItem],
  templateUrl: './class-details.html',
  styleUrls: ['./class-details.scss'],
})
export class ClassDetails implements OnInit {
  selectedClass: any;

  constructor(private route: ActivatedRoute, private gymData: GymData) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.selectedClass = this.gymData.classes[id];
  }
}
