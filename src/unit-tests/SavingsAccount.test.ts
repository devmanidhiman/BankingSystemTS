import { SavingsAccount } from '../models/SavingsAccount';

let account: SavingsAccount;

beforeEach(() => {
  account = new SavingsAccount('Dev','SA123', 1000, 0.05); // Reset before each test
});

describe('SavingsAccount', () => {
  test('should withdraw correctly', () => {
    account.withdraw(200);
    expect(account.getBalance()).toBe(800);
  });

  test('should not allow overdraft', () => {
    expect(() => account.withdraw(1500)).toThrow();
  });

  test('should allow deposit', () => {
    account.deposit(500);
    expect(account.getBalance()).toBe(1500);
  });

  test('should apply interest correctly', () => {
    account.applyInterest();
    expect(account.getBalance()).toBe(1050);
  });
});