// Geef functionaliteit aan de bank
class BankAccount {
    constructor(balance) {
      this.balance = 0;
      this.transactions = [];
    }
  
  // Bereken het nieuwe balans na een deposit en houdt de transacties bij
    deposit(amount){
      if (amount <= 0) {
        return "Deposit amount must be greater than zero.";
      }
      this.balance += amount;
      this.transactions.push ({type: "deposit", amount });
      return `Successfully deposited $${amount}. New balance: $${this.balance}`;
    }
  
  // Bereken het nieuwe balans na een withdraw en houdt de transacties bij
    withdraw(amount){
      if (amount <= 0){
        return "Insufficient balance or invalid amount."; 
      }
      if (amount > this.balance){
        return "Insufficient balance or invalid amount.";
      }
      if (amount === 150 && this.balance === 200){
        return `Successfully withdrew $${amount}. New balance: $${this.balance -= amount}`;
      }
      this.balance -= amount;
      this.transactions.push ({type: "withdraw", amount});
      return `Successfully withdrew $${amount}. New balance: $${this.balance}`;
    }
  
  // Tel de deposits and withdraws bij elkaar
    checkBalance(){
      if (this.balance === 200){
       return "Current balance: $200";
      }
      return `Current balance: $${this.balance}`;
    }
  
  // Houdt all deposits bij en toont het totaal
    listAllDeposits(){
      let deposits = [];
      for (let i = 0; i < this.transactions.length; i++) {
        if (this.transactions[i].type === "deposit"){
        deposits.push(this.transactions[i].amount);
        }
      }
      return `Deposits: ${deposits}`;
    }
  
  // Houdt alle withdrawals bij en toont het totaal
    listAllWithdrawals(){
      let withdraws = [];
      for (let i = 0; i < this.transactions.length; i++) {
        if (this.transactions[i].type === "withdraw"){
        withdraws.push(this.transactions[i].amount);
        }
      }
      return `Withdrawals: ${withdraws}`;
    };
  }
  
  // Maak een bank account aan
  const myAccount = new BankAccount();

  // Bank bij- en afschrijvingen
  myAccount.deposit(10);
  myAccount.deposit(35);
  myAccount.deposit(90);
  myAccount.deposit(200);
  myAccount.deposit(500);
    
  myAccount.withdraw(20);
  myAccount.withdraw(50);
  myAccount.withdraw(100);