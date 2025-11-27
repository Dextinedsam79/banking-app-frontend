import { Component } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-account-component',
  standalone: false,
  templateUrl: './update-account-component.html',
  styleUrl: './update-account-component.css',
})
export class UpdateAccountComponent {
  accountNumber: number = 0;
  //accountBalance: number = 0;
  account: Account = new Account();
  constructor(
    private accountService: AccountService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.accountNumber = this.route.snapshot.params['accountNumber'];
    this.accountService.getAccountByNumber(this.accountNumber).subscribe((data) => {
      this.account = data;
    });
  }
  onSubmit() {
    this.accountService
      .updateAccount(this.accountNumber, this.account.accountBalance)
      .subscribe((data) => {
        alert('✅ Customer Account updated successfully!');
        this.account = data;
        this.goToOpenAccountList();
      });
  }
  goToOpenAccountList() {
    this.router.navigate(['/accounts']);
  }
}
