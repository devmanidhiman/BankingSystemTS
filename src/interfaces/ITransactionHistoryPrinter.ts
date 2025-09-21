import { Transaction } from "../models/Transaction"
export interface ITransactionHistoryPrinter {
    print(transaction: Transaction[]): void;
}