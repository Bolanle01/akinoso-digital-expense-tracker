// ====================================
// 1. SELECT HTML ELEMENTS
// ====================================

const expenseForm = document.getElementById("expenseForm");

const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");
const expenseCategoryInput = document.getElementById("expenseCategory");
const expenseDateInput = document.getElementById("expenseDate");

const totalExpensesElement = document.getElementById("totalExpenses");
const expenseCountElement = document.getElementById("expenseCount");

const expenseList = document.getElementById("expenseList");

const emptyMessage = document.getElementById("emptyMessage");
const noResultsMessage = document.getElementById("noResultsMessage");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const categoryTotals = document.getElementById("categoryTotals");
const categoryEmptyMessage = document.getElementById("categoryEmptyMessage");

const formMessage = document.getElementById("formMessage");

const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEditButton");

const clearAllButton = document.getElementById("clearAllButton");
const resultsCount = document.getElementById("resultsCount");


// ====================================
// 2. APPLICATION SETTINGS
// ====================================

const STORAGE_KEY = "expenses";

const categories = [
    "Transport",
    "Food",
    "Utilities",
    "Data & Internet",
    "Equipment",
    "Marketing",
    "Office Supplies",
    "Other"
];

const moneyFormatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN"
});


// ====================================
// 3. LOAD EXPENSES FROM LOCAL STORAGE
// ====================================

function loadExpenses() {

    try {

        const savedExpenses = localStorage.getItem(STORAGE_KEY);

        if (!savedExpenses) {
            return [];
        }

        const parsedExpenses = JSON.parse(savedExpenses);

        return Array.isArray(parsedExpenses) ? parsedExpenses : [];

    } catch (error) {

        console.error("Error loading expenses:", error);

        return [];

    }

}

let expenses = loadExpenses();


// This variable tracks which expense is being edited.

let editingExpenseId = null;


// ====================================
// 4. SAVE EXPENSES
// ====================================

function saveExpenses() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(expenses)
    );

}


// ====================================
// 5. FORMAT CURRENCY
// ====================================

function formatMoney(amount) {

    return moneyFormatter.format(amount);

}


// ====================================
// 6. SET DEFAULT DATE
// ====================================

function setTodayAsDefaultDate() {

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    )
    .toISOString()
    .split("T")[0];

    expenseDateInput.value = localDate;

}


// ====================================
// 7. DISPLAY FORM MESSAGES
// ====================================

function showFormMessage(message, type) {

    formMessage.textContent = message;

    formMessage.className = type;

}


// ====================================
// 8. VALIDATE EXPENSE INPUT
// ====================================

function validateExpense(name, amount, category, date) {

    if (name.trim() === "") {

        return "Please enter an expense name.";

    }

    if (amount === "" || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {

        return "Please enter a valid amount greater than zero.";

    }

    if (!categories.includes(category)) {

        return "Please select a valid category.";

    }

    if (!date || Number.isNaN(Date.parse(date))) {

        return "Please enter a valid date.";

    }

    return "";

}


// ====================================
// 9. ADD OR UPDATE EXPENSE
// ====================================

expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = expenseNameInput.value.trim();

    const amount = expenseAmountInput.value;

    const category = expenseCategoryInput.value;

    const date = expenseDateInput.value;


    const errorMessage = validateExpense(
        name,
        amount,
        category,
        date
    );


    if (errorMessage) {

        showFormMessage(errorMessage, "error");

        return;

    }


    // CHECK IF USER IS EDITING AN EXPENSE

    if (editingExpenseId !== null) {

        expenses = expenses.map(function(expense) {

            if (expense.id === editingExpenseId) {

                return {
                    ...expense,
                    name: name,
                    amount: Number(amount),
                    category: category,
                    date: date
                };

            }

            return expense;

        });

        showFormMessage("Expense updated successfully.", "success");

    }


    // OTHERWISE, ADD A NEW EXPENSE

    else {

        const newExpense = {

            id: createExpenseId(),

            name: name,

            amount: Number(amount),

            category: category,

            date: date

        };


        expenses.push(newExpense);

        showFormMessage("Expense added successfully.", "success");

    }


    saveExpenses();

    displayExpenses();

    displayCategoryTotals();

    updateSummary();

    resetForm();

});


// ====================================
// 10. GENERATE UNIQUE ID
// ====================================

function createExpenseId() {

    if (window.crypto && typeof window.crypto.randomUUID === "function") {

        return window.crypto.randomUUID();

    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;

}


// ====================================
// 11. RESET FORM
// ====================================

function resetForm() {

    expenseForm.reset();

    editingExpenseId = null;

    formTitle.textContent = "Add an Expense";

    submitButton.textContent = "Add Expense";

    cancelEditButton.classList.add("hidden");

    setTodayAsDefaultDate();

}


// ====================================
// 12. SEARCH AND FILTER EXPENSES
// ====================================

function getFilteredExpenses() {

    const searchTerm = searchInput.value.trim().toLowerCase();

    const selectedCategory = categoryFilter.value;


    return expenses.filter(function(expense) {

        const matchesName = expense.name.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            expense.category === selectedCategory;


        return matchesName && matchesCategory;

    });

}


// ====================================
// 13. DISPLAY EXPENSES
// ====================================

function displayExpenses() {

    expenseList.innerHTML = "";


    const filteredExpenses = getFilteredExpenses();


    // SHOW EMPTY STATE WHEN THERE ARE NO EXPENSES

    emptyMessage.classList.toggle(
        "hidden",
        expenses.length !== 0
    );


    // SHOW NO RESULTS MESSAGE WHEN SEARCH HAS NO MATCH

    noResultsMessage.classList.toggle(
        "hidden",
        expenses.length === 0 || filteredExpenses.length !== 0
    );


    resultsCount.textContent =
        `${filteredExpenses.length} expenses`;


    filteredExpenses
        .slice()
        .sort(function(a, b) {

            return b.date.localeCompare(a.date);

        })
        .forEach(function(expense) {


            const item = document.createElement("div");

            item.className = "expense-item";


            const details = document.createElement("div");

            details.className = "expense-details";


            const name = document.createElement("h3");

            name.textContent = expense.name;


            const meta = document.createElement("p");

            meta.className = "expense-meta";

            meta.textContent =
                `${expense.category} · ${formatDate(expense.date)}`;


            details.append(name, meta);


            const rightSide = document.createElement("div");

            rightSide.className = "expense-right";


            const amount = document.createElement("span");

            amount.className = "expense-amount";

            amount.textContent = formatMoney(expense.amount);


            const actions = document.createElement("div");

            actions.className = "item-actions";


            // EDIT BUTTON

            const editButton = document.createElement("button");

            editButton.type = "button";

            editButton.className = "small-button";

            editButton.textContent = "Edit";


            editButton.addEventListener("click", function() {

                startEditingExpense(expense.id);

            });


            // DELETE BUTTON

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";

            deleteButton.className = "small-button delete-button";

            deleteButton.textContent = "Delete";


            deleteButton.addEventListener("click", function() {

                deleteExpense(expense.id);

            });


            actions.append(editButton, deleteButton);

            rightSide.append(amount, actions);

            item.append(details, rightSide);

            expenseList.appendChild(item);

        });

}


// ====================================
// 14. FORMAT DATE
// ====================================

function formatDate(dateString) {

    const date = new Date(`${dateString}T00:00:00`);

    return date.toLocaleDateString("en-NG", {

        day: "numeric",

        month: "short",

        year: "numeric"

    });

}


// ====================================
// 15. EDIT EXPENSE
// ====================================

function startEditingExpense(id) {


    const expenseToEdit = expenses.find(function(expense) {

        return expense.id === id;

    });


    if (!expenseToEdit) {

        return;

    }


    editingExpenseId = id;


    expenseNameInput.value = expenseToEdit.name;

    expenseAmountInput.value = expenseToEdit.amount;

    expenseCategoryInput.value = expenseToEdit.category;

    expenseDateInput.value = expenseToEdit.date;


    formTitle.textContent = "Edit Expense";

    submitButton.textContent = "Save Changes";

    cancelEditButton.classList.remove("hidden");


    expenseForm.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// CANCEL EDIT

cancelEditButton.addEventListener("click", function() {

    resetForm();

    formMessage.textContent = "";

});


// ====================================
// 16. DELETE EXPENSE
// ====================================

function deleteExpense(id) {


    const confirmed = confirm(
        "Are you sure you want to delete this expense?"
    );


    if (!confirmed) {

        return;

    }


    expenses = expenses.filter(function(expense) {

        return expense.id !== id;

    });


    if (editingExpenseId === id) {

        resetForm();

    }


    saveExpenses();

    displayExpenses();

    displayCategoryTotals();

    updateSummary();

}


// ====================================
// 17. CALCULATE CATEGORY TOTALS
// ====================================

function displayCategoryTotals() {


    categoryTotals.innerHTML = "";


    if (expenses.length === 0) {

        categoryEmptyMessage.classList.remove("hidden");

        return;

    }


    categoryEmptyMessage.classList.add("hidden");


    const totalsByCategory = expenses.reduce(function(totals, expense) {


        if (!totals[expense.category]) {

            totals[expense.category] = 0;

        }


        totals[expense.category] += expense.amount;


        return totals;

    }, {});


    Object.entries(totalsByCategory).forEach(function([category, total]) {


        const card = document.createElement("div");

        card.className = "category-card";


        const categoryName = document.createElement("span");

        categoryName.textContent = category;


        const categoryAmount = document.createElement("strong");

        categoryAmount.textContent = formatMoney(total);


        card.append(categoryName, categoryAmount);


        categoryTotals.appendChild(card);

    });

}


// ====================================
// 18. CALCULATE OVERALL TOTAL
// ====================================

function updateSummary() {


    const total = expenses.reduce(function(sum, expense) {

        return sum + expense.amount;

    }, 0);


    totalExpensesElement.textContent = formatMoney(total);


    expenseCountElement.textContent = expenses.length;


    clearAllButton.disabled = expenses.length === 0;

}


// ====================================
// 19. SEARCH EVENT
// ====================================

searchInput.addEventListener("input", function() {

    displayExpenses();

});


// ====================================
// 20. CATEGORY FILTER EVENT
// ====================================

categoryFilter.addEventListener("change", function() {

    displayExpenses();

});


// ====================================
// 21. CLEAR ALL EXPENSES
// ====================================

clearAllButton.addEventListener("click", function() {


    if (expenses.length === 0) {

        return;

    }


    const confirmed = confirm(
        "Are you sure you want to delete all expenses?"
    );


    if (!confirmed) {

        return;

    }


    expenses = [];


    saveExpenses();

    resetForm();

    formMessage.textContent = "";

    displayExpenses();

    displayCategoryTotals();

    updateSummary();

});

// ====================================
// 22. INITIALIZE APPLICATION
// ====================================

setTodayAsDefaultDate();

displayExpenses();

displayCategoryTotals();

updateSummary();
