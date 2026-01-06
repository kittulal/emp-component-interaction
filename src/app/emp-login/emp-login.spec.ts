import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpLogin } from './emp-login';

describe('EmpLogin', () => {
  let component: EmpLogin;
  let fixture: ComponentFixture<EmpLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpLogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
