import { Injectable } from '@angular/core';
import {Channel} from "../models/channel";
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root',

})
export class ChannelService {
  constructor(private http: HttpClient) {
  }

  getChannels(baseUrl: string | undefined): Observable<Channel[]> | null {
    console.log("URL__________________", baseUrl);
    const serverUrl = baseUrl + "channels?apiKey=schu";
    return this.http.get<Channel[]>(serverUrl);
  }
}
