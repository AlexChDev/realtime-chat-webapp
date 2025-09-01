import {Component, Input, SimpleChanges} from '@angular/core';

import {CommonModule} from "@angular/common";
import {TextAreaComponent} from "../messages/text-area/text-area.component";
import {ChannelsComponent} from "../channels/channels/channels.component";
import {SearchChannelComponent} from "../channels/search-channel/search-channel.component";

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    TextAreaComponent,
    ChannelsComponent,
    SearchChannelComponent
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent {
  @Input() author!: string;
  @Input() clickFunction?:string;
  @Input() baseUrl?:string;
  @Input() search?:boolean;
  @Input() channel?:boolean;

  constructor() {

  }
  allInputsSet(): boolean {
    return this.author !== undefined && this.baseUrl !== undefined && this.search !== undefined && this.channel !== undefined;
  }
}
