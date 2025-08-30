import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordResetFinalComponent } from './password-reset-final.component';

describe('PasswordResetFinalComponent', () => {
  let component: PasswordResetFinalComponent;
  let fixture: ComponentFixture<PasswordResetFinalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordResetFinalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasswordResetFinalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
