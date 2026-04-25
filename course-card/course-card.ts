import { Component, Input } from '@angular/core';
import { Course } from '../model/course';

@Component({
  selector: 'app-course-card',
  imports: [],
  templateUrl: './course-card.html',
  styleUrl: './course-card.css',
})
export class CourseCard {
  @Input()
  course!: Course;
  onCourseViewed(){
    alert('Course viewed: ' + this.course.description);
  }
}
