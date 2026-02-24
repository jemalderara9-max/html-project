const monthlyIncome = 3000;   // example monthly income
const savingsGoal = 500;   // example savings goal   
let expenses = [1200, 100, 50, 200, 80]; // example expenses array
function calculateTotalExpenses(expensesArray) {
    let total = 0;
    for (let i = 0; i < expensesArray.length; i++) {
        total += expensesArray[i];
    }
    return total;
}
let totalExpenses = calculateTotalExpenses(expenses);
let remainingBalance = monthlyIncome - totalExpenses;

if (remainingBalance >= savingsGoal) {
    console.log("Success: You met your savings goal!");
} else if (remainingBalance > 0) {
    console.log("Warning: Positive balance, but below savings goal. Consider budget cuts.");
} else {
    console.log("Critical: You overspent!");
}
function evaluateSpending(expense) {
    if (expense > 0.2 * monthlyIncome) {
        return "High Expense";
    } else {
        return "Normal Spending";
    }
}

for (let i = 0; i < expenses.length; i++) {
    console.log(`Expense ${expenses[i]}: ${evaluateSpending(expenses[i])}`);
}

