import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {Channel} from "../../../models/channel";
import {ChannelService} from "../../../services/channel.service";
import {NgForOf, NgIf} from "@angular/common";
import {HttpClientModule, HttpClient} from "@angular/common/http";
import {MessageComponent} from "../../messages/message/message.component";
import {ChannelCommunicatorService} from "../../../services/channel-communicator.service";
import {Message} from "../../../models/message";
import {TextAreaComponent} from "../../messages/text-area/text-area.component";
import {MessageService} from "../../../services/message.service";
import {Subject} from "rxjs";
import {WebsocketService} from "../../../services/web-socket.service";
import {ChannelComponent} from "../../../channel/channel.component";
import {NotificationService} from "../../../services/notification.service";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-channels',
  standalone: true,
  imports: [
    MessageComponent,
    NgForOf,
    NgIf,
    HttpClientModule,
    TextAreaComponent,
    ChannelComponent,
    FormsModule,
  ],
  templateUrl: './channels.component.html',
  styleUrl: './channels.component.scss',
})

export class ChannelsComponent implements OnInit {
  @Input() baseUrl?:string;
  @Input() showSearch?:boolean;
  @Input() showChannel?:boolean;
  @Input() clickFunction?:string;
  channels : Channel[] = [];
  @Input() author?:string;
  selectedChannel?:Channel;
  messages:Message[] | undefined = [];
  @ViewChild('messageContainer') messageContainer!: ElementRef;
  showFilteredMessages: boolean = false;
  searchText: string = '';
  isDropdownOpen: boolean = false;

  constructor(private channelService: ChannelService, private messageService:MessageService,
              private webSocket:WebsocketService, private channelCommunicator:ChannelCommunicatorService,
              private notificationService:NotificationService ) {
  }

  ngOnInit() {
      const channelsSubject = new Subject<Channel[]>();
      this.getChannels()?.subscribe(channels => channelsSubject.next(channels));

      channelsSubject.subscribe(channels => {
        this.channels = channels;
        this.getMessages();
      });

      this.webSocket.onNewMessage().subscribe(message => {

        if (message.parentMessageId) {
          const parentMessage = this.messages?.find(msg => msg.id === message.parentMessageId);
          message.parentBody = parentMessage?.body;
          message.parentAuthor = parentMessage?.author;
        }

        if (message.body) {
          const urlRegex = /(https?:\/\/[^\s]+)/;
          if (urlRegex.test(message.body)) {
            const urlMatch = message.body.match(urlRegex);
            if (urlMatch) {
              this.messageService.fetchMetadata(urlMatch[0]).subscribe(value => message.metadata = value);
            }
            console.log(message.metadata)
            console.log('La stringa contiene un link');
          } else {
            console.log('La stringa non contiene un link');
          }
        } else {
          console.log('La stringa è vuota');
        }

        if (message.channel == this.selectedChannel?.id) {
          this.messages?.push(message);
        } else {
          const messageChannel = this.channels?.find(ch => ch.id === message.channel);
          messageChannel?.messages?.push(message);
          this.notificationService.setUnread(messageChannel?.id);
        }
      });

      this.webSocket.onEditedMessage().subscribe((editedMessage: Message) => {
        if (editedMessage.parentMessageId) {
          const parentMessage = this.messages?.find(msg => msg.id === editedMessage.parentMessageId);
          editedMessage.parentBody = parentMessage?.body;
          editedMessage.parentAuthor = parentMessage?.author;
        }

        if (editedMessage.body) {
          const urlRegex = /(https?:\/\/[^\s]+)/;
          if (urlRegex.test(editedMessage.body)) {
            const urlMatch = editedMessage.body.match(urlRegex);
            if (urlMatch) {
              this.messageService.fetchMetadata(urlMatch[0]).subscribe(value => editedMessage.metadata = value);
            }
            console.log(editedMessage.metadata)
            console.log('La stringa contiene un link');
          } else {

            console.log('La stringa non contiene un link');
          }
        } else {
          console.log('La stringa è vuota');
        }

        const index = this.messages?.findIndex(msg => msg.id === editedMessage.id);
        if (index && index !== -1 && (editedMessage.channel == this.selectedChannel?.id)) {
          // @ts-ignore
          this.messages[index] = editedMessage;
        } else if (editedMessage.channel != this.selectedChannel?.id) {
          const messageChannel = this.channels?.find(ch => ch.id === editedMessage.channel);
          // @ts-ignore
          messageChannel[index] = editedMessage;
        }
      });
  }

  searchMessages(): void {
    if (!this.searchText.trim()) {
      this.showFilteredMessages = false;
    } else {
      this.showFilteredMessages = true;
      this.messages = this.selectedChannel?.messages?.filter(message => {
        return message.body?.includes(this.searchText) || message.author?.includes(this.searchText);
      });
    }
  }

  onSearchChange(): void {
    this.searchMessages();
  }

  getChannels() {
    return this.channelService.getChannels(this.baseUrl); // Return the observable
  }

  getMessages() {
    this.channels.forEach(c => {
      this.messageService.getMessages(c.id, this.baseUrl).subscribe(msg => {
        c.messages = msg;
        c.messages.forEach(message => {
          if (message.parentMessageId) {
            const parentMessage = c.messages?.find(msg => msg.id === message.parentMessageId);
            message.parentBody = parentMessage?.body;
            message.parentAuthor = parentMessage?.author;
          }
            if (message.body) {
              const urlRegex = /(https?:\/\/[^\s]+)/;
              if (urlRegex.test(message.body)) {
                const urlMatch = message.body.match(urlRegex);
                if (urlMatch) {
                  this.messageService.fetchMetadata(urlMatch[0]).subscribe(value => message.metadata = value);
                }
                console.log('La stringa contiene un link');
              } else {

                console.log('La stringa non contiene un link');
              }
            } else {
              console.log('La stringa è vuota');
            }
        });
        this.messages = this.channels[0].messages;
        this.selectedChannel = this.channels[0];
      });
    });
    this.scrollToBottom();
  }
  onSelect(channel:Channel){
    this.selectedChannel = this.channels[channel.id - 1];
    this.messages = this.selectedChannel.messages;
    this.channelCommunicator.setSelectedValue(channel);
    this.notificationService.setReadAll(this.selectedChannel?.id)
    this.scrollToBottom();
  }

  scrollToBottom(): void {
      try {
        this.messageContainer.nativeElement.scrollTop = this.messageContainer.nativeElement.scrollHeight;
      } catch(err) { }
  }

  allInputsSet(): boolean {
    return this.author !== undefined && this.baseUrl !== undefined && this.showChannel !== undefined && this.showSearch !== undefined && this.clickFunction !== undefined;
  }

  handleClick(message: Message, event: MouseEvent) {
    if (event.target instanceof HTMLElement && (event.target.id == 'right-msg' || event.target.id == 'left-msg')){
      const func = (message: Message) => eval(`(${this.clickFunction})(message)`);
      console.log(event.target.tagName);
      func(message);
    } else {
      event.stopPropagation();
    }
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  onChannel($event: Event) {
    this.showChannel = !this.showChannel;
  }

  onSearch($event: Event) {
    this.showSearch = !this.showSearch;
  }
}
