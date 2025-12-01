import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GetAccountListComponent } from './get-account-list-component/get-account-list-component';
import { OpenAccountComponent } from './open-account-component/open-account-component';
import { UpdateAccountComponent } from './update-account-component/update-account-component';
import { WithdrawAccount } from './withdraw-account/withdraw-account';
import { ViewAccountComponent } from './view-account-component/view-account-component';

const routes: Routes = [
  { path: 'accounts', component: GetAccountListComponent },
  { path: '', redirectTo: 'accounts', pathMatch: 'full' },
  { path: 'open-account', component: OpenAccountComponent },
  { path: 'update-account/:accountNumber', component: UpdateAccountComponent },
  { path: 'withdraw-account/:accountNumber', component: WithdrawAccount },
  { path: 'view-account/:accountNumber', component: ViewAccountComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
