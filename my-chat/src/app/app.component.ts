import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ChatComponent} from "./components/chat/chat.component";
import {ChannelsComponent} from "./components/channels/channels/channels.component";
import {ChannelComponent} from "./channel/channel.component";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ChatComponent, ChannelsComponent, ChannelComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title:string;
  currentUser:string;
  baseUrl:string;


  constructor() {
    this.title = 'my-chat';
    this.currentUser = 'Alex';
    this.baseUrl = 'https://supsi-ticket.cloudns.org/supsi-chat/bff/';
  }



}
