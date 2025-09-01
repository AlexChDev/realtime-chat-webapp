import {Component, Input, OnInit} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {Message} from "../../../models/message";
import {ChannelCommunicatorService} from "../../../services/channel-communicator.service";
import {MessageService} from "../../../services/message.service";
import { CommonModule } from '@angular/common';
import {HttpClient} from "@angular/common/http";

@Component({
  selector: 'app-text-area',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './text-area.component.html',
  styleUrl: './text-area.component.scss'
})

export class TextAreaComponent implements OnInit{
  messageText: string = '';
  channelN!: number;
  fileUploaded: boolean = false;
  selectedFile: File | null = null;
  parentMessage?:Message | null;
  @Input() author?: string;
  @Input() baseUrl?:string;
  metadata: any = null;

  constructor(private channelCommunicator:ChannelCommunicatorService, private messageService:MessageService, private http: HttpClient) {
    messageService.replyMessage$.subscribe(message=>{
      this.parentMessage = message;
    })
  }

  ngOnInit() {
    this.channelCommunicator.selectedValue$.subscribe(value => {
      this.channelN = Number(value);
    });
  }

  onInputChange() {
    const urlRegex = /(https?:\/\/[^\s]+)/;
    const urlMatch = this.messageText.match(urlRegex);
    if (urlMatch) {
      this.messageService.fetchMetadata(urlMatch[0]).subscribe(value => this.metadata = value);
    } else {
      this.metadata = null;
    }
  }

  closeParentMessage() {
    this.parentMessage = null;
  }

  createMessage() {
    let attachment: any = null;
    if (this.messageText.trim() != '' || (this.fileUploaded && this.selectedFile)) {
      // Se un file è stato caricato, includilo nell'oggetto del messaggio
      if (this.fileUploaded && this.selectedFile) {
        attachment = this.getFileObject();
      }
      const newMessage = new Message(null, this.parentMessage?.id, this.messageText, this.author, new Date(), null, this.channelN, attachment);
      return newMessage;
    }
    return null;
  }

  getFileObject(): any {
    return this.selectedFile;
  }

  sendMessage(newMessage: Message){
    this.messageService.postMessage(newMessage, this.channelN, this.baseUrl);

  }

  onSendClick() {
    const newMessage = this.createMessage();
    if (newMessage) {
      this.sendMessage(newMessage);
      this.messageText = '';
      this.fileUploaded = false;
      this.selectedFile = null;
      this.parentMessage = null;
      this.metadata = null;
    }
  }

  onEnterKey() {
    const newMessage = this.createMessage();
    if (newMessage) {
      this.sendMessage(newMessage);
      this.messageText = '';
      this.fileUploaded = false;
      this.selectedFile = null;
      this.parentMessage = null;
      this.metadata = null;
    }
  }

  onUploadClick() {

  }

  onFileSelected(event: any) {
    const file: File | null = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.fileUploaded = true;
      console.log('Nome del file:', this.selectedFile.name);
      console.log('Tipo del file:', this.selectedFile.type);
      console.log('Dimensione del file:', this.selectedFile.size, 'bytes');
    } else {
      console.log('Nessun file selezionato.');
    }
  }

  cancelReply(){
    this.parentMessage = null;
  }
}
