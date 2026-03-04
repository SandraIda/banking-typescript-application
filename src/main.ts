class BankingApp {
  private balance: number = 0;
  private accountNumber: string = "";
  private bankName: string = "";
  private ifsc: string = "";
  private created: boolean = false;
  
  createAccount(): void {
  const accInput = document.getElementById("accountNumber") as HTMLInputElement;
  const bankInput = document.getElementById("bankName") as HTMLInputElement;
  const ifscInput = document.getElementById("ifsc") as HTMLInputElement;
  
  if (!accInput.value || !bankInput.value || !ifscInput.value) {
  alert("Fill all details!");
  return;
  }
  
  this.accountNumber = accInput.value;
  this.bankName = bankInput.value;
  this.ifsc = ifscInput.value;
  this.balance = 0;
  this.created = true;
  
  this.showResult("Account Created Successfully!");
  }
  
  deposit(): void {
  if (!this.created) {
  alert("Create account first!");
  return;
  }
  
  const amountInput = document.getElementById("amount") as HTMLInputElement;
  const amount: number = parseFloat(amountInput.value);
  
  if (amount > 0) {
  this.balance += amount;
  this.showResult(`Deposited ₹${amount}`);
  }
  }
  
  withdraw(): void {
  if (!this.created) {
  alert("Create account first!");
  return;
  }
  
  const amountInput = document.getElementById("amount") as HTMLInputElement;
  const amount: number = parseFloat(amountInput.value);
  
  if (amount > this.balance) {
  alert("Insufficient Balance!");
  return;
  }
  
  this.balance -= amount;
  this.showResult(`Withdrawn ₹${amount}`);
  }
  
  summary(): void {
  if (!this.created) {
  alert("Create account first!");
  return;
  }
  
  this.showResult(
  `Account No: ${this.accountNumber}
  Bank: ${this.bankName}
  IFSC: ${this.ifsc}
  Balance: ₹${this.balance}`
  );
  }
  
  private showResult(message: string): void {
  const result = document.getElementById("result");
  if (result) {
  result.innerText = message;
  }
  }
  }
  
  const bank = new BankingApp();
  (window as any).bank = bank; 