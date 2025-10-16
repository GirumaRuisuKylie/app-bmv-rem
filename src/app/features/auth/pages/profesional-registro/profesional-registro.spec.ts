import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroProfesionalComponent } from './profesional-registro';

describe('ProfesionalRegistro', () => {
  let component: RegistroProfesionalComponent;
  let fixture: ComponentFixture<RegistroProfesionalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroProfesionalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistroProfesionalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});