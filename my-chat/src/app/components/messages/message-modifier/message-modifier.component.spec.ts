import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageModifierComponent } from './message-modifier.component';

describe('MessageModifierComponent', () => {
  let component: MessageModifierComponent;
  let fixture: ComponentFixture<MessageModifierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageModifierComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MessageModifierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
