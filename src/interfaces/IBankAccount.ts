export interface IBankAccount {
    name: string;
    readonly accountNumber: string;
    balance: number;

    deposit(amount: number): void;
    withdraw(amount: number): void;
    getBalance(): number
    printTransactionHistory(): void;
}

