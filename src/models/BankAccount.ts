import {IBankAccount} from '../interfaces/IBankAccount';
import { ITransactionHistoryPrinter } from '../interfaces/ITransactionHistoryPrinter';
import {Transaction} from './Transaction';
import {TransactionType} from './TransactionType';

export abstract class BankAccount implements IBankAccount {
    name: string;
    readonly accountNumber: string;
    balance: number;
    transactionHistory: Transaction[] = [];
    private printer?: ITransactionHistoryPrinter;

    constructor(name: string, accountNumber: string, balance: number = 0) {
        this.name = name;
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    setPrinter(printer: ITransactionHistoryPrinter) {
        this.printer = printer;
    }

    deposit(amount: number, description?: string): number {
        if (amount <= 0) {
            throw new Error("Deposit amount should be greater than 0.");
        }
        this.balance += amount;
        this.addTransaction(TransactionType.Deposit, amount, description);
        console.log(`Deposited: ${amount}, New Balance: ${this.balance}`);
        return this.balance;
    }

    public async depositAsync(amount: number, description?: string, delay: number = 2000): Promise<number> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const newBalance = this.deposit(amount, description);
                    resolve(newBalance);
                } catch (error) {
                    reject(error);
                }
            }, delay);
        });
    }

    public abstract withdraw(amount: number, description?: string): number;

    protected executeWithdrawal(amount: number, description?: string): number {
        if (amount > 0 && this.balance >= amount) {
            this.balance -= amount;
            this.addTransaction(TransactionType.Withdraw, amount, description);

            console.log(`Withdrew: ${amount}, New Balance: ${this.balance}`);
            return this.balance;
        }
        else {
            console.error("Insufficient balance or invalid amount.");
            throw new Error("Insufficient balance or invalid amount.");
        }
    }

    public transfer(amount: number, targetAccount: BankAccount, sourceAccount: BankAccount, description?: string): {sourceBalance: number, targetBalance: number} {
        const sourceBalance = this.withdraw(amount, description ?? `Transfer to: ${targetAccount.name}`);
        const targetBalance = this.deposit(amount, description ?? `Transfer from ${sourceAccount.name}`);
        return { sourceBalance, targetBalance };
    }

    getBalance(): number {
        return this.balance;
    }

    protected addTransaction(type: TransactionType, amount: number, description?: string) : void {
        const transaction = Transaction.create(type, amount, this.balance, description);
        this.transactionHistory.push(transaction);
    } 
    
    printTransactionHistory(): void {
        if (!this.printer) {
            throw new Error("No printer set for transaction history.");
        }
        this.printer.print(this.transactionHistory);
    }
}