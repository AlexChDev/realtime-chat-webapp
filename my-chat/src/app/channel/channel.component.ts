import {Component, Input} from '@angular/core';
import {Channel} from "../models/channel";
import {NotificationService} from "../services/notification.service";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-channel',
  standalone: true,
  imports: [
    NgIf
  ],
  templateUrl: './channel.component.html',
  styleUrl: './channel.component.scss'
})
export class ChannelComponent {
  @Input() channel?:Channel;
  unreadMessages:number = 0;

  constructor(private notificationService: NotificationService) {this.notificationService.unreadCounter$.subscribe(id => {
    if (id == this.channel?.id) {
      console.log("CINQUE");
      this.unreadMessages+=1;
    }
  });

    this.notificationService.readAll$.subscribe(id =>{
      if(id ==this.channel?.id){
        this.unreadMessages = 0;
      }
    })}
}
