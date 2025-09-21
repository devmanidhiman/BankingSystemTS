import { BankAccount } from "./BankAccount";
import { TransactionType } from "./TransactionType";

export class CheckingAccount extends BankAccount {
    private overdraftLimit: number; 

    constructor(name:string, accountNumber: string, initialBalance: number, overdraftLimit: number) {
        super(name, accountNumber, initialBalance)
        this.overdraftLimit = overdraftLimit;
    }

    public override withdraw(amount: number, description?: string): number {
        const availableFunds = this.balance + this.overdraftLimit;
        
        if (amount < 0 ) {
            throw new Error("Amount cannot be negative.");
        }
        
        if (availableFunds < amount) {
            throw new Error("Insufficient funds.");
        }
        const IsOverdraftedUsed = amount > this.balance; 
        const originalBalance = this.balance;
        this.balance -= amount;
        const overdraftUsed = amount > originalBalance ? amount - originalBalance : 0;
        const overdraftRemaining = this.overdraftLimit - overdraftUsed;
        const overdraftNote = IsOverdraftedUsed
        ? `Overdraft used. ₹${overdraftUsed} tapped. Remaining limit: ₹${overdraftRemaining}`
        : "Standard withdrawal";
        console.log(`Withdrawal amount: ${amount}, New Balance: ${this.balance}`);
        this.addTransaction( TransactionType.Withdraw,amount, description ?? overdraftNote)
        return this.balance;
    }

}