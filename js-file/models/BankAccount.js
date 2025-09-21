"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
class BankAccount {
    constructor(name, accountNumber, balance = 0) {
        this.transactionHistory = [];
        this.name = name;
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit amount should be greater than 0.");
        }
        this.balance += amount;
        this.transactionHistory.push({
            type: TransactionType.Deposit,
            amount,
            date: new Date(),
            balanceAfterTransaction: this.balance,
        });
        console.log(`Deposited: ${amount}, New Balance: ${this.balance}`);
    }
    withdraw(amount) {
        if (amount > 0 && this.balance >= amount) {
            this.balance -= amount;
            this.transactionHistory.push({
                type: TransactionType.Withdraw,
                amount,
                date: new Date(),
                balanceAfterTransaction: this.balance,
            });
            console.log(`Withdrew: ${amount}, New Balance: ${this.balance}`);
        }
        else {
            console.log("Insufficient balance or invalid amount.");
        }
    }
    getBalance() {
        return this.balance;
    }
    printTransactionHistory() {
        console.log(`${this.balance}`);
    }
}
exports.BankAccount = BankAccount;
