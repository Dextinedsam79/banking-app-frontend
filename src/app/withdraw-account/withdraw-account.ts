import { Component } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-withdraw-account',
  standalone: false,
  templateUrl: './withdraw-account.html',
  styleUrl: './withdraw-account.css',
})
export class WithdrawAccount {
  depositAmt: number = 0;
  //accountNumber: number = 0;
  account: Account = new Account();
  constructor(
    private accountService: AccountService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.depositAmt = this.route.snapshot.params['accountNumber'];
    this.accountService.getAccountByNumber(this.depositAmt).subscribe((data) => {
      this.account = data;
    });
  }

  onSubmit() {
    this.accountService.withdrawAccount(this.depositAmt, this.account.accountBalance).subscribe(
      (data) => {
        alert('✅ Customer Account withdrawn successfully!');
        this.account = data;
        this.router.navigate(['/accounts']);
      },
      (err) => {
        console.error(err);

        if (err.error && typeof err.error === 'string') {
          // backend returned a custom message
          alert('❌ Error: ' + err.error);
        } else {
          alert('❌ Something went wrong during withdrawal.');
        }
      }
    );
  }
}
