import { ITransactionHistoryPrinter } from "../interfaces/ITransactionHistoryPrinter";
import { Transaction } from "../models/Transaction";

export class TransactionLogger<T> {
    private transactions: T[] = [];

    constructor(private printer?: ITransactionHistoryPrinter) { }

    logAll(transactions: T[]){
        for (const transaction of transactions){
            if (transaction instanceof Transaction) {
                this.printer?.print([transaction]);
            } else {
                console.log(transaction);
            }
        }
    }

    add(item: T): void {
        this.transactions.push(item);
        return;
    }

    clearAll(): void {
        this.transactions.length = 0;
    }

    getAllTransaction(): T[] {
        return this.transactions;
    }
}