import { Component, OnInit } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-get-account-list-component',
  standalone: false,
  templateUrl: './get-account-list-component.html',
  styleUrl: './get-account-list-component.css',
})
export class GetAccountListComponent implements OnInit {
  accounts: Account[] = [];
  constructor(private accountService: AccountService, private router: Router) {}
  ngOnInit(): void {
    this.getAccounts();
  }
  private getAccounts() {
    this.accountService.getAccountList().subscribe((data) => {
      this.accounts = data;
    });
  }
  updateAccount(accountNumber: number) {
    if (accountNumber === null || accountNumber === undefined) {
      console.error('updateAccount called without a valid accountNumber', accountNumber);
      alert('Cannot update: account number is missing.');
      return;
    }

    console.log('Navigating to update-account for id', accountNumber);
    this.router.navigate(['update-account', accountNumber]);
  }

  withdrawAccount(accountNumber: number) {
    if (accountNumber === null || accountNumber === undefined) {
      console.error('withdrawAccount called without a valid accountNumber', accountNumber);
      alert('Cannot withdraw: account number is missing.');
      return;
    }
    console.log('Navigating to withdraw-account for id', accountNumber);
     this.router.navigate(['withdraw-account', accountNumber]);
  } 

  deleteAccount(accountNumber: number) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this account? This action cannot be undone.'
    );
    if (!confirmed) {
      return;
    }

    this.accountService.deleteAccount(accountNumber).subscribe({
      next: (data) => {
        console.log('Customer Account deleted successfully!', data);
        // refresh the list after deletion
        this.getAccounts();
      },
      error: (err) => {
        console.error('Failed to delete account', err);
        alert('Failed to delete account. Please try again.');
      },
    });
  }

  viewAccount(accountNumber: number)
   {
    if (accountNumber === null || accountNumber === undefined) {
      console.error('viewAccount called without a valid accountNumber', accountNumber);
      alert('Cannot view: account number is missing.');
      return;
    }
    console.log('Navigating to view-account for id', accountNumber);
     this.router.navigate(['view-account', accountNumber]);
   }

}
