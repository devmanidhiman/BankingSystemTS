import { BankAccount } from "./BankAccount";
import { CheckingAccount } from "./CheckingAccount";
import { SavingsAccount } from "./SavingsAccount";
import { BankPolicy } from "./BankPolicy";

export class Customer {
    private static accountNumberSeed = 1000000000;
    private accounts: BankAccount[] = [];

    constructor (
        public readonly customerId: string,
        public readonly name: string,
        public readonly email: string
    ) {}

    private generateAccountNumber(): string {
        return (Customer.accountNumberSeed++).toString();
    }

    public createCheckingAccount(initialBalance: number, overdraftLimit: number): CheckingAccount {
        const accountNumber = this.generateAccountNumber();
        const account = new CheckingAccount(this.name, accountNumber, initialBalance, overdraftLimit);
        this.accounts.push(account);
        return account;
    }

    public createSavingsAccount(initialBalance: number): SavingsAccount {
        const accountNumber = this.generateAccountNumber();
        const account = new SavingsAccount(this.name, accountNumber, initialBalance, BankPolicy.savingsInterestRate);
        this.accounts.push(account);
        return account;
    }

    // public createFixedDepositAccount(initialBalance: number, maturityDate: Date): FixedDepositAccount {
    //     const account = new FixedDepositAccount(this.generateAccountNumber(), initialBalance, maturityDate);
    //     this.accounts.push(account);
    //     return account;
    // }


    public getAccounts(): readonly BankAccount[] {
        return [...this.accounts];
    }

}