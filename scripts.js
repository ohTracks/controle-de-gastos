
const expenseCategories = [
  ["food", 0],
  ["transport", 0],
  ["leisure", 0],
  ["others", 0],
  ["total", 0],
];

// Utility functions
const getElementById = (id) => document.getElementById(id);

const addValues = (total, amount) => total + amount;

const isNegative = (amount) => amount < 0;

const clearExpenseInput = () => {
  getElementById("expense-amount").value = "";
};

// Get input values
const getSelectedCategory = () =>
  getElementById("expense-category").value;

const getExpenseAmount = () =>
  parseFloat(getElementById("expense-amount").value);

// Find category
const findExpenseCategory = (categories, categoryName) =>
  categories.find((category) => category[0] === categoryName);

// Update category totals
const updateCategoryTotal = (category, amount) => {
  category[1] = addValues(category[1], amount);
};

// Update interface
const renderExpenseSummary = () => {
  expenseCategories.forEach(([categoryName, amount]) => {
    const element = getElementById(categoryName);

    element.textContent = `$${amount.toFixed(2)}`;
  });
};

// Add expense
function addExpense() {
  const expenseAmount = getExpenseAmount();
  const selectedCategory = getSelectedCategory();

  if (
    !Number.isFinite(expenseAmount) ||
    isNegative(expenseAmount)
  ) {
    alert("Invalid expense amount");
    return;
  }

  const category = findExpenseCategory(
    expenseCategories,
    selectedCategory
  );

  const total = findExpenseCategory(
    expenseCategories,
    "total"
  );

  if (!category || !total) {
    alert("Invalid category");
    return;
  }

  updateCategoryTotal(category, expenseAmount);
  updateCategoryTotal(total, expenseAmount);

  renderExpenseSummary();
  clearExpenseInput();
}

// Event listener
getElementById("add-expense-button").addEventListener(
  "click",
  addExpense
);
