import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetAccountListComponent } from './get-account-list-component';

describe('GetAccountListComponent', () => {
  let component: GetAccountListComponent;
  let fixture: ComponentFixture<GetAccountListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GetAccountListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetAccountListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
