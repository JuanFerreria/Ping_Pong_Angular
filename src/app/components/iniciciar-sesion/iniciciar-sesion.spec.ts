import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IniciciarSesion } from './iniciciar-sesion';

describe('IniciciarSesion', () => {
  let component: IniciciarSesion;
  let fixture: ComponentFixture<IniciciarSesion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IniciciarSesion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IniciciarSesion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
