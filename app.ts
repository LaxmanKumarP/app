import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CourseCard } from "./course-card/course-card";
import { COURSES } from '../db-data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CourseCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basic-angular');

  coreCourse = COURSES[0];
  rxjsCourse = COURSES[1];
  ngrxCourse = COURSES[2];
  onEmojiClicked(){
    alert('Emoji clicked!');
  }

  onKeyup(newTitle: string){
    this.title.set(newTitle);
  }
}
