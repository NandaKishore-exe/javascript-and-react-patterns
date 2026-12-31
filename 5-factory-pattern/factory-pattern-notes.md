# Factory Pattern

## What is the Factory Pattern?

- Factory Pattern is a creational design pattern.
- A factory function creates and returns objects.
- It keeps object creation logic in one place.
- We can create multiple objects by calling the same function with different values.

## Bank Account Example

A factory function can create bank accounts with their own name, balance, and methods.

### `index.js`

```javascript
function createBankAccount(name, initialBalance) {
    return {
        name: name,
        balance: initialBalance,

        deposit(amount) {
            this.balance += amount;
        },

        withdraw(amount) {
            if (amount > this.balance) {
                console.log("Insufficient balance");
                return;
            }

            this.balance -= amount;
        },

        checkBalance() {
            console.log(`${this.name}'s balance: ${this.balance}`);
        }
    };
}

// Create separate bank account objects
const account1 = createBankAccount("Nanda", 10000);
const account2 = createBankAccount("Arun", 20000);
const account3 = createBankAccount("Kumar", 5000);

// Test the accounts
account1.deposit(5000);
account1.checkBalance();

account2.withdraw(5000);
account2.checkBalance();

account3.checkBalance();
```

### Output

```text
Nanda's balance: 15000
Arun's balance: 15000
Kumar's balance: 5000
```

## How It Works

1. `createBankAccount()` is the factory function.
2. It accepts the account holder's name and starting balance.
3. It returns a new object containing properties and methods.
4. Each function call creates a separate object with its own data.
5. Updating one account does not change the other accounts.

## Factory Function vs. Class

| Factory Function | Class |
|---|---|
| Called like a regular function | Instantiated using `new` |
| Returns an object | `new` creates and returns an instance |
| Methods are usually created on each returned object | Methods are shared through the class prototype |

## Advantages

- Avoids repeating object creation code.
- Makes it easy to create multiple objects.
- Can customize objects using function parameters.
- Keeps object creation logic in one place.
- Does not require the `new` keyword.

## Disadvantages

- Methods are recreated for every object when defined inside the returned object.
- This can use more memory when creating many objects with the same methods.
- Large factory functions can become difficult to maintain.

## Where Is It Used?

- Creating different types of users.
- Creating payment handlers.
- Creating email, SMS, or push notification objects.
- Creating API clients with different configurations.

## Quick Revision

- Factory Pattern is a creational design pattern.
- A factory function creates and returns an object.
- It avoids repeating object creation logic.
- Each call can return a separate object.
- Factory-created objects can have their own methods.
- Class methods are generally shared through the prototype.

## Reference

[JavaScript Patterns – Factory Pattern](https://javascriptpatterns.vercel.app/patterns/design-patterns/factory-pattern)
