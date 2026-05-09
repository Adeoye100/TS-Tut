class BankAccount{
    // Accessible Only within this class

    public owner: string;
    private balance: number;

    constructor(owner: string, balance: number){
        this.owner = owner;
        this.balance = balance;
    }

    // Ecma script 2022 private syntax
    #otp = 123456;

   deposit(amount: number){
        if(amount <= 0) throw new Error("Amount must be negative")
       this.balance += amount;
    }

    getBalance(){
       return this.balance;
    }

    verifyOtp(code: number){
       return this.#otp === code;
    }
}

const account = new BankAccount(
    "Adeoye", 1000);

console.log(account.getBalance());

// account.balance = 10000;
// account.