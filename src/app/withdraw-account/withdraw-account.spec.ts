import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WithdrawAccount } from './withdraw-account';

describe('WithdrawAccount', () => {
  let component: WithdrawAccount;
  let fixture: ComponentFixture<WithdrawAccount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WithdrawAccount]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WithdrawAccount);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
