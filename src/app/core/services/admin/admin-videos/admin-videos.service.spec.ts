import { TestBed } from '@angular/core/testing';

import { AdminVideosService } from './admin-videos.service';

describe('AdminVideosService', () => {
  let service: AdminVideosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminVideosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
