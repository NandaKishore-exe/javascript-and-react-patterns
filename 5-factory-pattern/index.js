function createBankAccount(name, initialBalance){
    return {
        name: name,
        balance: initialBalance,

        deposit(amount){
            this.balance += amount
        },

        withdraw(amount){
          if(amount > this.balance){
            console.log("Insufficient Balance");
            return;
          }
        },

        checkBalance(){
            console.log(`${this.name}'s balance: ${this.balance}`)
        }
    }
}


// Creating objects using factory function
const account1 = createBankAccount("Nanda", 10000);
const account2 = createBankAccount("Arun", 20000);
const account3 = createBankAccount("Kumar", 5000);

// Testing
account1.deposit(5000);
account1.checkBalance();

account2.withdraw(5000);
account2.checkBalance();

account3.checkBalance();