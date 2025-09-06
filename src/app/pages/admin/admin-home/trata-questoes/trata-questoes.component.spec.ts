import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrataQuestoesComponent } from './trata-questoes.component';

describe('TrataQuestoesComponent', () => {
  let component: TrataQuestoesComponent;
  let fixture: ComponentFixture<TrataQuestoesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrataQuestoesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrataQuestoesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
