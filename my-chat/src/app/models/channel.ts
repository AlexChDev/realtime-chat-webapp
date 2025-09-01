import {Message} from "./message";

export class Channel{
  id: number;
  name: string;
  messages?: Message[] = [];
  initialized?:boolean = false;
  unread: number = 0;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
  public incrementUnread(n:any){
    this.unread++;
  }
  set readAll(n:any){
    this.unread = 0;
  }
}
