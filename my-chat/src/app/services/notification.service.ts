import {EventEmitter, Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  unreadCounter$ = new EventEmitter<number>();
  readAll$ = new EventEmitter<number>();
  setUnread(id: number | undefined){
    console.log("DUE");
    this.unreadCounter$.next(<number>id?.valueOf());
  }
  setReadAll(id:number){
    this.readAll$.next(id);
  }
  constructor() { }
}
