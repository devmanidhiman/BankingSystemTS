"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BankAccount_1 = require("./models/BankAccount");
const acct = new BankAccount_1.BankAccount("Dev", 100, 1000);
acct.deposit(500);
acct.withdraw(550);
console.log(`Your account balance is: ${acct.getBalance()}`);
