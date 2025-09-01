import {Component, Input, OnInit} from '@angular/core';
import {Message} from "../../../models/message";
import {FormsModule} from "@angular/forms";
import {NgIf} from "@angular/common";
import {MessageService} from "../../../services/message.service";
import {EventEmitter, Output} from "@angular/core";


@Component({
  selector: 'app-message-modifier',
  standalone: true,
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './message-modifier.component.html',
  styleUrl: './message-modifier.component.scss'
})
export class MessageModifierComponent implements OnInit{
@Input() message?: Message;
@Output() editingFinished = new EventEmitter();
@Input() baseUrl?:string;

originalMessageBody?:string;

constructor(private messageService:MessageService) {
  this.originalMessageBody = this.message?.body;
}
  ngOnInit() {
    if (this.message) {
      this.originalMessageBody = this.message.body;
    }
  }
  modifyMessage(message: Message) {
    if (this.message?.body != this.originalMessageBody) {
      console.log("message modified");
      console.log(this.message?.body);
      console.log(this.originalMessageBody);
      this.messageService.putMessage(message.id, message?.body, this.baseUrl).subscribe();
    }
    this.editingFinished.emit();
  }

  cancel() {
    if (this.message) {
      this.message.body = this.originalMessageBody;
      this.editingFinished.emit();
    } else {
      console.error("Message is not available for cancellation.");
    }
  }
}
