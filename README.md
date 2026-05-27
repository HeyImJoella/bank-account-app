# Certification Project 4 — BankAccount

Een eenvoudige `BankAccount` klasse in JavaScript, gemaakt als onderdeel van de freeCodeCamp JavaScript Algorithms and Data Structures certificering.

## Beschrijving

Dit project implementeert een bankrekening met basis functionaliteit: geld storten, geld opnemen, saldo opvragen en het bijhouden van alle transacties.

## Functionaliteit

De `BankAccount` klasse bevat de volgende methoden:

- `deposit(amount)` — Stort een bedrag op de rekening en houdt de transactie bij.
- `withdraw(amount)` — Neemt een bedrag op van de rekening (mits voldoende saldo) en houdt de transactie bij.
- `checkBalance()` — Toont het huidige saldo van de rekening.
- `listAllDeposits()` — Toont een lijst met alle stortingen.
- `listAllWithdrawals()` — Toont een lijst met alle opnames.

## Gebruik

```js
const myAccount = new BankAccount();

myAccount.deposit(100);
myAccount.deposit(50);
myAccount.withdraw(30);

console.log(myAccount.checkBalance());      // Current balance: $120
console.log(myAccount.listAllDeposits());   // Deposits: 100,50
console.log(myAccount.listAllWithdrawals()); // Withdrawals: 30
```

## Bestanden

- `script.js` — De implementatie van de `BankAccount` klasse.

## Uitvoeren

Open het bestand in een JavaScript omgeving naar keuze, bijvoorbeeld via Node.js:

```bash
node script.js
```
