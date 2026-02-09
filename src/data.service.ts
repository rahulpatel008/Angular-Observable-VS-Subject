// data.service.ts
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {
  // ❌ Normal Observable (unicast)
  getRandomWithObservable() {
    return new Observable<number>((o) => {
      console.log('API called (Observable)');
      o.next(Math.floor(Math.random() * 1000));
    });
  }

  // ✅ Subject (multicast)
  private subject$ = new Subject<number>();

  emitWithSubject() {
    console.log('API called (Subject)');
    this.subject$.next(Math.floor(Math.random() * 1000));
  }

  getSubject() {
    return this.subject$.asObservable();
  }
}
