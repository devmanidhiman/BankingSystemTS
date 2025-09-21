import { CheckingAccount } from "../models/CheckingAccount";

let account: CheckingAccount;

beforeEach(() => {
  account = new CheckingAccount('Dev','CH123', 1000, 1000); // Reset before each test
});

describe('CheckingAccount', () => {
    test('should withdraw correctly', ()=> {
        account.withdraw(700);
        expect(account.getBalance()).toBe(300);
    });

    test('should allow overdraft.', () => {
        account.withdraw(1500);
        expect(account.getBalance()).toBe(-500);
    });
    
    test('should allow deposit', () => {
        account.deposit(500);
        expect(account.getBalance()).toBe(1500);
    });
});