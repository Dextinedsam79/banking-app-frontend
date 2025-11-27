import { Component } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-open-account-component',
  standalone: false,
  templateUrl: './open-account-component.html',
  styleUrl: './open-account-component.css',
})
export class OpenAccountComponent {
  account: Account = new Account();
  constructor(private accountService: AccountService, private router: Router) {}

  onSubmit() {
    this.createAccount();
  }
  createAccount() {
    this.accountService.openAccount(this.account).subscribe((data) => {
      alert('Account created successfully');
      this.goToOpenAccountList();
      console.log('Account created successfully');
    });
  }
  goToOpenAccountList() {
    this.router.navigate(['/accounts']);
  }
}
