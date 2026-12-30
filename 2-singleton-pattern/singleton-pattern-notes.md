# Singleton Pattern

## What is the Singleton Pattern?

- Singleton ensures that only one instance of a class is created.
- Other parts of the application can use the same instance.
- Example: sharing one database connection instance.

## Example: DBConnection

```javascript
let instance;

class DBConnection {
    constructor(uri) {
        if (instance) {
            throw new Error("You can only create one DBConnection instance!");
        }

        this.uri = uri;
        instance = this;
    }

    connect() {
        console.log(`DB ${this.uri} has been connected!`);
    }

    disconnect() {
        console.log('DB disconnected');
    }
}

const connection = Object.freeze(
    new DBConnection('mongodb://...')
);

connection.connect();
```

## How it works

1. `let instance` stores the reference to the created instance.
2. When `new DBConnection()` is called, the constructor checks whether `instance` already exists.
3. If it exists, the constructor throws an error.
4. Otherwise, `this` refers to the new object and is stored in `instance`.
5. `Object.freeze()` prevents adding, removing, or changing the object's own properties.

## Challenge: Try creating a second instance

```javascript
const connection = Object.freeze(
    new DBConnection('mongodb://...')
);

const connection2 = Object.freeze(
    new DBConnection('sql server connected')
);

connection.connect();
connection2.connect();
```

**Result:** The second `new DBConnection()` call throws an error because the first instance already exists. The second connection is not created, so the later `connection2.connect()` call is not reached.

## Important points

- `instance` remembers the first object.
- The constructor check enforces the one-instance restriction.
- `instance = this` stores the current object.
- `Object.freeze()` is optional here; it is not what enforces the Singleton restriction.
- A Singleton can make shared state harder to test and can hide dependencies.
- JavaScript ES modules already share one module instance across imports, so an explicit Singleton is not always necessary.

## Reference

[JavaScript Patterns – Singleton Pattern](https://javascriptpatterns.vercel.app/patterns/design-patterns/singleton-pattern)
