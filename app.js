const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const expenseDate = document.getElementById("expenseDate");
const expenseList = document.getElementById("expenseList");
const totalExpenses = document.getElementById("totalExpenses");
const emptyMessage = document.getElementById("emptyMessage");
const message = document.getElementById("message");
const clearAllBtn = document.getElementById("clearAllBtn");

let expenses = JSON.parse(
    localStorage.getItem("expenses")
) || [];

const formatCurrency = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN"
});

expenseDate.value = new Date().toLocaleDateString("en-CA");

function saveExpenses() {
    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;
    if (name === "") {
        showMessage("Please enter an expense name.", "error");
        return;
    }
    if (
        expenseAmount.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {
        showMessage(
            "Please enter a valid positive amount.",
            "error"
        );
        return;
    }
    if (!category || !date) {
        showMessage(
            "Please select a category and date.",
            "error"
        );
        return;
    }
    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category,
        date: date
    };
    expenses.push(expense);
    saveExpenses();
    displayExpenses();
    updateTotal();

    expenseForm.reset();
    expenseDate.value = new Date().toLocaleDateString("en-CA");
    showMessage("Expense added successfully!", "success");
});

function displayExpenses() {
    expenseList.innerHTML = "";
    if (expenses.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }
    emptyMessage.style.display = "none";

    expenses.forEach(function(expense) {
        const li = document.createElement("li");
        li.className = "expense-item";
        const details = document.createElement("div");
        details.className = "expense-details";
        const name = document.createElement("h3");
        name.textContent = expense.name;
        const amount = document.createElement("p");
        amount.className = "expense-amount";
        amount.textContent = formatCurrency.format(expense.amount);
        const category = document.createElement("p");
        category.textContent = "Category: " + expense.category;
        const date = document.createElement("p");
        date.textContent = "Date: " + expense.date;
        details.appendChild(name);
        details.appendChild(amount);
        details.appendChild(category);
        details.appendChild(date);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function() {
            deleteExpense(expense.id);
        });
        li.appendChild(details);
        li.appendChild(deleteBtn);
        expenseList.appendChild(li);
    });
}

function updateTotal() {
    const total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);
    totalExpenses.textContent = formatCurrency.format(total);
}

function deleteExpense(id) {
    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });
    saveExpenses();
    displayExpenses();
    updateTotal();
    showMessage("Expense deleted successfully.", "success");
}

clearAllBtn.addEventListener("click", function() {
    if (expenses.length === 0) {
        showMessage("There are no expenses to clear.", "error");
        return;
    }
    const confirmClear = confirm(
        "Are you sure you want to delete all expenses?"
    );
    if (confirmClear) {
        expenses = [];
        saveExpenses();
        displayExpenses();
        updateTotal();
        showMessage("All expenses have been cleared.", "success");
    }
});

displayExpenses();
updateTotal();
