import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { roleMatchGuard } from './roleMatchGuard.guard';

describe('roleGuardGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
      TestBed.runInInjectionContext(() => roleMatchGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
