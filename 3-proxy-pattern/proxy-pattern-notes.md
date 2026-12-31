# Proxy Pattern

## What is the Proxy Pattern?

- A Proxy is an object that stands between the application and another object.
- It controls or adds behaviour to operations on the original object.
- In JavaScript, we create one using `new Proxy(target, handler)`.

## Bank Account Example

The original `bankAccount` object supports deposits and withdrawals.

We create a Proxy around it to:
- Log when a property is read (`get`).
- Validate balance changes (`set`).
- Use `Reflect` to perform the normal property operation.

See `index.js` for the complete runnable example.

## Important Terms

| Term | Meaning |
|---|---|
| `target` | The original object (`bankAccount`) |
| `handler` | Object containing the traps |
| `get` | Trap called when a property is read |
| `set` | Trap called when a property is assigned |
| `receiver` | The object through which the property access happened (here, the Proxy) |
| `Reflect.get()` | Performs the normal property read |
| `Reflect.set()` | Performs the normal property assignment |

## How the Example Works

1. `new Proxy(bankAccount, handler)` creates a Proxy for the bank account.
2. Reading `bankAccountProxy.balance` triggers the `get` trap.
3. The `get` trap logs the read and returns the value using `Reflect.get()`.
4. Assigning to `bankAccountProxy.balance` triggers the `set` trap.
5. The `set` trap checks that the balance is a non-negative number.
6. If valid, `Reflect.set()` updates the original object. If invalid, an error is thrown.
7. The `deposit()` and `withdraw()` methods are also accessed through the Proxy. Their `this.balance` reads and updates pass through the Proxy traps.

## Advantages

- Controls access to an existing object without changing its original implementation.
- Useful for validation and access control.
- Can add logging and debugging behaviour.
- Can observe property reads and updates.

## Disadvantages

- Adds extra work whenever an intercepted operation happens.
- Can make code harder to understand and debug.
- Proxy behaviour can be surprising if traps are written incorrectly.

## Remember

- `get` = reading a property.
- `set` = changing a property.
- `target` = original object.
- `handler` = rules for intercepted operations.
- `Reflect` = performs the normal object operation.

## Reference

[JavaScript Patterns – Proxy Pattern](https://javascriptpatterns.vercel.app/patterns/design-patterns/proxy-pattern)
