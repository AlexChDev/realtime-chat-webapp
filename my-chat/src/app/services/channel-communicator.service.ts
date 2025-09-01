import { Injectable } from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {Channel} from "../models/channel";

@Injectable({
  providedIn: 'root'
})
export class ChannelCommunicatorService {
  private selectedValue = new BehaviorSubject<string>('1');

  selectedValue$ = this.selectedValue.asObservable();

  setSelectedValue(value: Channel) {
    this.selectedValue.next(String(value.id));
  }
}
