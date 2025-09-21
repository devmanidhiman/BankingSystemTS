import { SavingsAccount } from './models/SavingsAccount';
import { CheckingAccount } from './models/CheckingAccount';
import { TransactionHistoryPrinter } from './utils/TransactionHistoryPrinter';

// Create a printer instance
const printer = new TransactionHistoryPrinter();

// Create accounts
const savings = new SavingsAccount('Alice', 'SA123', 1000, 0.05);
const checking = new CheckingAccount('Bob', 'CA456', 500, 200);

// Inject printer
savings.setPrinter(printer);
checking.setPrinter(printer);

// Perform some operations
savings.deposit(500, 'Salary');
savings.withdraw(200, 'Groceries');
savings.applyInterest();

checking.deposit(300, 'Freelance');
checking.withdraw(600, 'Rent');

// Print transaction histories
console.log('\n--- Savings Account Transactions ---');
savings.printTransactionHistory();

console.log('\n--- Checking Account Transactions ---');
checking.printTransactionHistory();