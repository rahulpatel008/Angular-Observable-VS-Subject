// comp-a.component.ts
import { Component, OnInit } from '@angular/core';
import { DataService } from '../data.service';
import { CompB } from '../comp-b/comp-b.component';

@Component({
  selector: 'app-comp-a',
  standalone: true,
  imports: [CompB],
  template: `
    <h3>Component A</h3>
    <button (click)="callObservable()">Observable</button>
    <button (click)="callSubject()">Subject</button>
    <p>getRandomWithObservable: {{ getRandomWithObservable }}</p>
    <p>getSubject: {{ getSubject }}</p>
    <app-comp-b></app-comp-b>
  `,
})
export class CompA implements OnInit {
  getRandomWithObservable!: number;
  getSubject!: number;

  constructor(public service: DataService) {}

  ngOnInit() {
    this.service
      .getRandomWithObservable()
      .subscribe((v) => (this.getRandomWithObservable = v));

    this.service.getSubject().subscribe((v) => (this.getSubject = v));
  }

  callObservable() {
    this.service
      .getRandomWithObservable()
      .subscribe((v) => (this.getRandomWithObservable = v));
  }

  callSubject() {
    this.service.emitWithSubject();
  }
}
