import { TestBed } from '@angular/core/testing';

import { partidaservice } from './partida-service/partida.service';

describe('PartdiaService', () => {
  let service: partidaservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(partidaservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
