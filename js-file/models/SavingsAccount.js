"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BankAccount_1 = require("./BankAccount");
class SavingsAccount extends BankAccount_1.BankAccount {
    constructor(name, accountNumber, initialBalance, interestRate) {
        super(name, accountNumber, initialBalance);
        this.interestRate = 0.0;
        this.interestRate = interestRate;
    }
}
