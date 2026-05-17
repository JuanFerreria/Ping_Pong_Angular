import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalizarPartida } from './finalizar-partida';

describe('FinalizarPartida', () => {
  let component: FinalizarPartida;
  let fixture: ComponentFixture<FinalizarPartida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalizarPartida]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinalizarPartida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
