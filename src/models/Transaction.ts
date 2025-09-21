import { TransactionType } from "./TransactionType";
export class Transaction {
    constructor(
        public type: TransactionType,
        public amount: number,
        public date: Date,
        public balanceAfterTransaction: number,
        public description?: string
    ) { }

    static create (type: TransactionType, amount: number, balanceAfterTransaction: number, description?: string) : Transaction {
        return new Transaction (type, amount, new Date(), balanceAfterTransaction, description);
    } 
    
};