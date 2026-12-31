# Observer Pattern

## What is the Observer Pattern?

The Observer Pattern is a design pattern where one object (the **Observable**) notifies multiple other objects (the **Observers**) when an event or state change happens.

**Simple example:** When a YouTube channel uploads a video, its subscribers receive notifications. The channel does not need to contact each subscriber manually.

## Important Terms

| Term | Meaning |
|---|---|
| Observable | Object that manages the observers |
| Observer | Function or object that receives notifications |
| Subscribe | Register an observer |
| Unsubscribe | Remove an observer |
| Notify | Inform all registered observers about an event |

## Bank Account Example

Imagine a bank account where different services need to know when a deposit happens:

- Logger records the transaction.
- SMS service sends a notification.
- Email service sends a confirmation.

The bank account does not need to know how these services work. It only notifies its observers when a deposit happens.

### `index.js`

```javascript
class BankAccount {
    constructor() {
        this.balance = 1000;
        this.observers = [];
    }

    // Register an observer
    subscribe(observer) {
        this.observers.push(observer);
    }

    // Remove an observer
    unsubscribe(observer) {
        this.observers = this.observers.filter(
            (item) => item !== observer
        );
    }

    // Notify all registered observers
    notify(data) {
        this.observers.forEach((observer) => {
            observer(data);
        });
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit amount must be greater than zero");
        }

        this.balance += amount;

        console.log(`Deposit successful: ${amount}`);

        // Notify observers after the deposit
        this.notify({
            message: "Money deposited",
            amount: amount,
            balance: this.balance
        });
    }
}

// Observer 1 - Logger
function logger(data) {
    console.log("Logger:", data);
}

// Observer 2 - SMS notification
function smsNotification(data) {
    console.log("SMS:", data.message);
}

// Observer 3 - Email notification
function emailNotification(data) {
    console.log("Email:", data.message);
}

// Create a bank account
const account = new BankAccount();

// Subscribe observers
account.subscribe(logger);
account.subscribe(smsNotification);
account.subscribe(emailNotification);

// Deposit money
account.deposit(500);

// Unsubscribe the SMS observer
account.unsubscribe(smsNotification);

// This time, only Logger and Email are notified
account.deposit(200);
```

## How the Example Works

1. `BankAccount` is the Observable. It maintains the balance and a list of observers.
2. `subscribe()` adds an observer function to the `observers` array.
3. `deposit()` updates the balance.
4. After a successful deposit, `notify()` is called with the transaction details.
5. `notify()` loops through the observers and calls each function with the data.
6. `unsubscribe()` removes an observer. That observer will not receive future notifications.

## Expected Output (main results)

```text
Deposit successful: 500
Logger: { message: 'Money deposited', amount: 500, balance: 1500 }
SMS: Money deposited
Email: Money deposited

Deposit successful: 200
Logger: { message: 'Money deposited', amount: 200, balance: 1700 }
Email: Money deposited
```

The SMS observer does not receive the second notification because it was unsubscribed.

## Why Is It Used?

It is useful when several parts of an application need to react to the same event.

Examples:
- An order is placed: update inventory, send an email, and record analytics.
- A user changes a setting: update multiple UI components.
- A button is clicked: notify registered event handlers.

## Advantages

- **Loose coupling:** The Observable does not need to know how each observer works.
- **Easy to extend:** New observers can be added without changing the Observable's main logic.
- **Separation of responsibilities:** Each observer handles its own task.
- **Multiple notifications:** One event can notify many observers.

## Disadvantages

- Too many observers can add processing overhead.
- It can be harder to trace which observers run after an event.
- Subscriptions should be cleaned up to avoid unwanted notifications or memory leaks.
- Notification order may matter if observers depend on one another.

## JavaScript and React Connections

The same general subscription idea appears in:
- DOM events such as `addEventListener()`.
- Event emitter implementations.
- State-management subscriptions.
- RxJS Observables.
- React's `useSyncExternalStore`, which allows a component to subscribe to an external store.

These APIs are related to the Observer Pattern, although their implementations and details are not all identical.

## Quick Revision

- **Observable** = publisher; manages observers.
- **Observer** = subscriber; receives notifications.
- `subscribe()` = add an observer.
- `unsubscribe()` = remove an observer.
- `notify()` = call all registered observers.
- The Observable should not need to know the internal details of its observers.

## Reference

[JavaScript Patterns – Observer Pattern](https://javascriptpatterns.vercel.app/patterns/design-patterns/observer-pattern)
