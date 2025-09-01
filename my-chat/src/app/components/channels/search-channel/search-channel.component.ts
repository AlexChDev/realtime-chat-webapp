import {Component, OnInit} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {Channel} from "../../../models/channel";
import {ChannelsComponent} from "../channels/channels.component";
import {ChannelService} from "../../../services/channel.service";

@Component({
  selector: 'app-search-channels',
  standalone: true,
  imports: [
    FormsModule,
    ChannelsComponent
  ],
  templateUrl: './search-channel.component.html',
  styleUrl: './search-channel.component.scss'
})
export class SearchChannelComponent implements OnInit{
  channels : Channel[] = [];
  searchText: string = '';
  constructor(private channelService: ChannelService) {}

  ngOnInit() {

  }

  get filteredChannels() {
    const filtered = this.channels.filter(channel =>
      channel.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
    console.log('Filtered Channels:', filtered);
    return filtered;
  }

  onEnterKey() {
      console.log(this.filteredChannels);
  }

}
