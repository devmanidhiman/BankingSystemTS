# Bank Account TypeScript Project

A TypeScript-based bank account management system demonstrating advanced OOP, interfaces, generics, dependency injection, and transaction logging.

## Features
- Savings and Checking account models
- Deposit, withdraw, and transfer operations
- Async methods for deposit/withdraw
- Transaction history with printer utility
- Currency conversion (INR to USD)
- Generic transaction logger
- Dependency injection for loose coupling
- Unit tests with Jest

## Project Structure
```
├── src/
│   ├── models/           # Account and transaction models
│   ├── interfaces/       # TypeScript interfaces
│   ├── utils/            # Utilities (printers, loggers, converters)
│   └── unit-tests/       # Jest test files
├── .env                  # Environment variables (not committed)
├── .gitignore            # Git ignore rules
├── package.json          # Project metadata and scripts
├── tsconfig.json         # TypeScript config
```

## Getting Started
1. Clone the repo
2. Run `npm install`
3. Add your API key to `.env` if using currency conversion
4. Run tests with `npm test`

## Example Usage
```typescript
const savings = new SavingsAccount('Alice', '123', 1000, 0.05);
savings.deposit(500);
savings.withdraw(200);
savings.printTransactionHistory();
```

## License
MIT
