// comp-b.component.ts
import { Component, OnInit } from '@angular/core';
import { DataService } from '../data.service';

@Component({
  selector: 'app-comp-b',
  standalone: true,
  template: `
    <h3>Component B</h3>
    <p>getRandomWithObservable: {{ getRandomWithObservable }}</p>
    <p>getSubject: {{ getSubject }}</p>
  `,
})
export class CompB implements OnInit {
  getRandomWithObservable!: number;
  getSubject!: number;

  constructor(private service: DataService) {}

  ngOnInit() {
    // Observable
    this.service
      .getRandomWithObservable()
      .subscribe((v) => (this.getRandomWithObservable = v));

    // Subject
    this.service.getSubject().subscribe((v) => (this.getSubject = v));
  }
}
