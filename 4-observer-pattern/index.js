class BankAccount{
    constructor(){
        this.balance = 1000;
        this.observers = [];
    }

    // subscribe
    subscribe(observer){
        this.observers.push(observer)
    }

    // Unsubscribe
    unsubscribe(observer){
        this.observers = this.observers.filter((item) => item !== observer)
    }

    // Notify all observers
    notify(data){
        this.observers.forEach((observer) => observer(data))
    }

    // Bank Operation
    deposit(amount){
        this.balance += amount

        console.log(`Deposit successful: ${amount}`)

        this.notify({
            message: "Money deposited",
            amount: amount,
            balance: this.balance
        })
    }
}

// Observer 1 - Logger
function logger(data){
    console.log("Logger: ", data)
}

// Observer 2 - SMS
function smsNotification(data){
    console.log("SMS: " + data.message)
}

// Observer 3 - Email
function emailNotification(data){
    console.log("Email: " + data.message)
}

// Create a Bank Account

const account = new BankAccount()

// Subscribe observers
account.subscribe(logger);
account.subscribe(smsNotification);
account.subscribe(emailNotification);

// Deposit money
account.deposit(500);

console.log(account.balance, account.observers)

