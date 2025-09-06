import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrataVideosComponent } from './trata-videos.component';

describe('TrataVideosComponent', () => {
  let component: TrataVideosComponent;
  let fixture: ComponentFixture<TrataVideosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrataVideosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrataVideosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
