import { Injectable } from '@angular/core';
import {Message} from "../models/message";
import {of, Observable, Subject} from "rxjs";
import {HttpClient} from "@angular/common/http";
import { map, catchError } from 'rxjs/operators';
import * as cheerio from 'cheerio';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  constructor(private http: HttpClient) { }

  private messageToReply = new Subject<Message>();
  replyMessage$ = this.messageToReply.asObservable();

  metadata: any = null;


  getMessages(channel: number, baseUrl: string | undefined): Observable<Message[]> {
    const serverUrl =baseUrl + `channels/${channel}/messages?apiKey=schu`;
    return this.http.get<Message[]>(serverUrl);
  }

  putMessage(messageId: string | null, messageBody: string | undefined, baseUrl: string | undefined) {
    const url = baseUrl + `messages/${messageId}/body?apiKey=schu`;
    const headers = { 'Content-Type': 'application/json' };

    const body = { 'body': messageBody };
    console.log(body, messageId);
    return this.http.put<any>(url, body, {headers})
      .pipe(
        map(data => {
          console.log('Modified message sent:', data);
          return data;
        }),
        catchError(error => {
          console.error('There was an error!', error);
          throw error;
        })
      );
  }

  postMessage(newMessage: Message, channelN: number, baseUrl: string | undefined){
    const serverUrl =baseUrl + `channels/${channelN}/messages?apiKey=schu`;
    const message = newMessage;
    const shortMessage:any = {
      body: message?.body,
      author: message?.author
    }
    console.log("==================================================================", serverUrl);
    if (newMessage.parentMessageId) {
      shortMessage.parentMessageId = message?.parentMessageId;
    }
    const formData = new FormData();
    formData.append("message", new Blob([JSON.stringify(shortMessage)], {type: 'application/json'}));
    formData.append('attachment', message?.attachment ? message?.attachment: new Blob());

    this.http.post(serverUrl, formData).subscribe({
      next: data => {
        console.log('Message sent: ' + data);
      },
      error: error => {
        console.error('There was an error! ', error);
      }
    })
  }
  setMessageToReply(message:Message){
    this.messageToReply.next(message);
  }

  fetchMetadata(url: string): Observable<any> {
    return this.http.get(url, { responseType: 'text' }).pipe(
      map(data => {
        const $ = cheerio.load(data);
        const title = $('title').text().trim();
        const description = $('meta[name="description"]').attr('content') || '';
        const image = $('meta[property="og:image"]').attr('content') || '';

        const metadata = { title, description, image, url};

        console.log(`Title: ${metadata.title}` + "---------------------------------------------------");
        console.log(`Description: ${metadata.description}`);
        console.log(`Image: ${metadata.image}`);

        return metadata;
      }),
      catchError(error => {
        console.error('Errore durante il recupero dei metadati:', error);
        return of(null); // Restituisci un observable di metadati null in caso di errore
      })
    );
  }

}
