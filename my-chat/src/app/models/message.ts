export class Message {
  id: string | null;
  parentMessageId: string | null | undefined;
  body: string | undefined;
  author: string | undefined;
  date: Date;
  lastEditTime: Date | null;
  channel: number;
  attachment: any;
  public parentBody?:string | any;
  public parentAuthor?:string | any;
  public metadata = { };

    constructor(id: string | null, parentMessageId: string | null | undefined, body: string, author: string | undefined, date: Date, lastEditTime: Date | null, channelId: number, attachment: any) {
    this.id = id;
    this.parentMessageId = parentMessageId;
    this.body = body;
    this.author = author;
    this.date = date;
    this.lastEditTime = lastEditTime;
    this.channel = channelId;
    this.attachment = attachment;
  }
  printMessage(): string {
    let messageString = `ID: ${this.id}\n`;
    messageString += `Parent Message ID: ${this.parentMessageId}\n`;
    messageString += `Body: ${this.body}\n`;
    messageString += `Author: ${this.author}\n`;
    messageString += `Date: ${this.date}\n`;
    messageString += `Last Edit Time: ${this.lastEditTime}\n`;
    messageString += `Channel ID: ${this.channel}\n`;
    messageString += `Attachment: ${JSON.stringify(this.attachment)}\n`;

    return messageString;
  }

  get formattedDate(): string {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };
    return this.date.toLocaleString('it-IT', options);
  }

  setParentAuthor(author: string | undefined) {
    this.parentAuthor = author;
  }

  setParentBody(body: string | undefined) {
    this.parentBody = body;
  }
}

