import {Component, Input, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from "@angular/forms";
import {MessageModifierComponent} from "../message-modifier/message-modifier.component";
import {MessageService} from "../../../services/message.service";
import {Message} from "../../../models/message";


@Component({
  selector: 'app-message',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MessageModifierComponent
  ],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss'
})
export class MessageComponent implements OnInit{
  @Input() message?: Message | any;
  @Input() author?: string;
  @Input() baseUrl?:string;
  isEditing?: boolean;
  parentMessage: Message | undefined;

  constructor(private messageService:MessageService){}

  ngOnInit() {
    if (this.message && this.message.parentMessageId) {

    }
  }

  replyToMessage() {
  this.messageService.setMessageToReply(this.message);
  }

  editMessage() {
    this.isEditing = true;
  }

  onEditingFinished() {
    this.isEditing = false;
  }
}
