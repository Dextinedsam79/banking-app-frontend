import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';  

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { GetAccountListComponent } from './get-account-list-component/get-account-list-component';
import { OpenAccountComponent } from './open-account-component/open-account-component';
import { UpdateAccountComponent } from './update-account-component/update-account-component';
import { WithdrawAccount } from './withdraw-account/withdraw-account';

@NgModule({
  declarations: [
    App,
    GetAccountListComponent,
    OpenAccountComponent,
    UpdateAccountComponent,
    WithdrawAccount,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule, RouterModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
