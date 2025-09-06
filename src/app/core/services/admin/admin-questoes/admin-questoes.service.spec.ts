import { TestBed } from '@angular/core/testing';

import { AdminQuestoesService } from './admin-questoes.service';

describe('AdminQuestoesService', () => {
  let service: AdminQuestoesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminQuestoesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
