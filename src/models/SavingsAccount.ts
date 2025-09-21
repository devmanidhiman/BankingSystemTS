import { BankAccount } from "./BankAccount";
import { CurrencyConverter } from '../utils/CurrencyConverter';

export class SavingsAccount extends BankAccount {
    private interestRate: number;

    constructor(name: string, accountNumber: string, initialBalance: number, interestRate: number)  {
        super(name, accountNumber, initialBalance)
        this.interestRate = interestRate;
    }
    
    public getInterestRate(): number {
        return this.interestRate;
    }

    setInterestRate(rate: number): void {
        if (rate < 0 || rate > 1) throw new Error("Interest rate must be between 0 and 1");
        this.interestRate = rate;
    }

    public override withdraw(amount: number, description?: string): number {
        try {
            this.executeWithdrawal(amount, description ?? "Savings Withdrawal.");
            return this.balance;
        } catch (error) {
            throw error;
        }
    }

    applyInterest(): void {
        const interest = this.getBalance() * this.interestRate;
        this.deposit(interest, "Interest Applied");
        console.log(`Interest of ₹${interest.toFixed(2)} applied at rate ${this.interestRate * 100}%`);
    }

    convertToUSD(amountInINR: number): Promise<number> {
        return CurrencyConverter.convertToUSD(amountInINR);
    }
}
