
const bankAccount = {
    balance: 1000,

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit amount must be greater than zero");
        }

        this.balance += amount;
        return this.balance;
    },

    withdraw(amount) {
        if (amount <= 0) {
            throw new Error("Withdrawal amount must be greater than zero");
        }

        if (amount > this.balance) {
            throw new Error("Insufficient balance");
        }

        this.balance -= amount;
        return this.balance;
    }
};

// Creating Proxy
const bankAccountProxy = new Proxy(bankAccount, {

    // Intercepts property reads
    get(target, property, receiver) {
        const value = Reflect.get(target, property, receiver);

        console.log(
            `${new Date().toISOString()} | Reading: ${String(property)}`
        );

        return value;
    },

    // Intercepts property updates
    set(target, property, value, receiver) {

        if (property === "balance") {
            if (typeof value !== "number" || value < 0) {
                throw new Error(
                    "Balance must be a non-negative number"
                );
            }
        }

        console.log(
            `${new Date().toISOString()} | Updating ${String(property)} to ${value}`
        );

        return Reflect.set(target, property, value, receiver);
    }
});

// Testing
console.log("Initial balance:", bankAccountProxy.balance);

bankAccountProxy.deposit(500);
console.log("After deposit:", bankAccountProxy.balance);

bankAccountProxy.withdraw(200);
console.log("After withdrawal:", bankAccountProxy.balance);

// Test validation (uncomment one at a time)
// bankAccountProxy.withdraw(5000);
// bankAccountProxy.balance = -100;
