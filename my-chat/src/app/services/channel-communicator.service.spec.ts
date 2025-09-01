import { TestBed } from '@angular/core/testing';

import { ChannelCommunicatorService } from './channel-communicator.service';

describe('ChannelCommunicatorService', () => {
  let service: ChannelCommunicatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChannelCommunicatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
