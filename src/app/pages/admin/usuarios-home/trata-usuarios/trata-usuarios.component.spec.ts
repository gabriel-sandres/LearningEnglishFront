import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrataUsuariosComponent } from './trata-usuarios.component';

describe('TrataUsuariosComponent', () => {
  let component: TrataUsuariosComponent;
  let fixture: ComponentFixture<TrataUsuariosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrataUsuariosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrataUsuariosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
