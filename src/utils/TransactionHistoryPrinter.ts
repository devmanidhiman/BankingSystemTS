import { ITransactionHistoryPrinter } from "../interfaces/ITransactionHistoryPrinter";
import { Transaction } from "../models/Transaction";
export class TransactionHistoryPrinter implements ITransactionHistoryPrinter {
    print(transaction: Transaction[]): void {
        if (transaction.length === 0) {
            console.log("No Transaction yet.");
            return;
        }
        transaction.forEach((tx, index) => {
            console.log(`${index + 1}. [${tx.date.toLocaleString()}] ${tx.type.toUpperCase()} ₹${tx.amount} → Balance: ₹${tx.balanceAfterTransaction}`)
        });
    }
}