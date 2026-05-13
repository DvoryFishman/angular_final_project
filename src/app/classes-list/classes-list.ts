import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GymData } from '../gym-data';
import { ClassItem } from '../class-item/class-item';

@Component({
  standalone: true,
  selector: 'app-classes-list',
  imports: [CommonModule, ClassItem],
  templateUrl: './classes-list.html',
  styleUrls: ['./classes-list.scss'],
})
export class ClassesList implements OnInit {
  classes: any[] = [];

  constructor(private gymData: GymData) {}

  ngOnInit() {
    this.classes = this.gymData.classes;
  }
}
