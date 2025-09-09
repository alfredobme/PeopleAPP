import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaisesNuevoComponent } from './paises-nuevo.component';

describe('PaisesNuevoComponent', () => {
  let component: PaisesNuevoComponent;
  let fixture: ComponentFixture<PaisesNuevoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaisesNuevoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaisesNuevoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
