import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Account } from './account';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private baseURL = 'http://localhost:8080/api/accounts';
  constructor(private httpClient: HttpClient) {}
  getAccountList() {
    return this.httpClient.get<Account[]>(`${this.baseURL}`);
  }
  getAccountByNumber(accountNumber: number): Observable<Account> {
    return this.httpClient.get<Account>(`${this.baseURL}/${accountNumber}`);
  }

  openAccount(account: Account): Observable<Account> {
    return this.httpClient.post<Account>(`${this.baseURL}`, account);
  }

  updateAccount(accountNumber: number, depositAmt: number): Observable<Account> {
    const req = { depositAmt };
    return this.httpClient.put<Account>(`${this.baseURL}/${accountNumber}/deposit`, req);
  }
  withdrawAccount(accountNumber: number, withdrawAmt: number): Observable<Account> {
    const req = { withdrawAmt };
    return this.httpClient.post<Account>(`${this.baseURL}/withdraw/${accountNumber}`, req);
  }
  deleteAccount(accountNumber: number): Observable<object> {
    return this.httpClient.delete<object>(`${this.baseURL}/${accountNumber}`);
  }
}
