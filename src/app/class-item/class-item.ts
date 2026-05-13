import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-class-item',
  standalone: true,
  imports: [NgIf],
  templateUrl: './class-item.html',
  styleUrls: ['./class-item.scss'],
})
export class ClassItem {
  @Input() lesson: any;

  get isStarted(): boolean {
    if (!this.lesson?.startDate) {
      return false;
    }
    const lessonDate = new Date(this.lesson.startDate);
    const today = new Date();
    return lessonDate <= today;
  }
}
