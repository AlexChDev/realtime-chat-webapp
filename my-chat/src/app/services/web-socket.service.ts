import { Injectable, OnDestroy } from '@angular/core';
import {Stomp, CompatClient, Frame, StompSubscription} from '@stomp/stompjs';
import {Observable, Subject} from 'rxjs';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService implements OnDestroy {

  private connection?: CompatClient;
  private subscription?: StompSubscription;

  private newMessageSubject = new Subject<Message>();
  private editedMessageSubject = new Subject<Message>();

  constructor() {
    this.connect();
  }

  private connect() {
    this.connection = Stomp.client('wss://supsi-ticket.cloudns.org/supsi-chat/supsi-chat-websocket');
    this.connection.connect({}, () => {
      console.log('Connected to WebSocket');
      this.subscribeToNewMessages();
      this.subscribeToEditedMessages();
    }, (error: Error) => {
      console.error('Error connecting to WebSocket:', error);
    });
  }

  private subscribeToNewMessages() {
    const apiKey = 'schu';
    this.subscription = this.connection?.subscribe(`/app/${apiKey}/new-message`, (message: Frame) => {
      const receivedMessage = JSON.parse(message.body) as Message;
      console.log('New message received:', receivedMessage);
      this.newMessageSubject.next(receivedMessage);
    });
  }

  private subscribeToEditedMessages() {
    const apiKey = 'schu';
    this.connection?.subscribe(`/app/${apiKey}/update-message`, (message: Frame) => {
      const editedMessage = JSON.parse(message.body) as Message;
      console.log('Edited message received:', editedMessage);
      this.editedMessageSubject.next(editedMessage);
    });
  }

  public onNewMessage(): Observable<Message> {
    return this.newMessageSubject.asObservable();
  }

  public onEditedMessage(): Observable<Message> {
    return this.editedMessageSubject.asObservable();
  }
  ngOnDestroy(): void {
    this.connection?.deactivate();
  }
}
