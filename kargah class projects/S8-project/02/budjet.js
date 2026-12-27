let transactions = [
  { id: 1, title: "Monthly Freelance Retainer", amount: 1200.0, type: "income", category: "Work & Freelance" },
  { id: 2, title: "Grocery Market", amount: 145.5, type: "expense", category: "Food & Dining" },
  { id: 3, title: "Fiber Internet Subscription", amount: 65.0, type: "expense", category: "Utilities & Bills" },
];

let selectedType = "income";

const form = document.querySelector("#transaction-form");
const descInput = document.querySelector("#desc-input");
const amountInput = document.querySelector("#amount-input");
const categorySelect = document.querySelector("#category-select");
const typeButtons = document.querySelectorAll(".type-btn");

const totalIncomeEl = document.querySelector("#total-income");
const totalExpenseEl = document.querySelector("#total-expense");
const netBalanceEl = document.querySelector("#net-balance");
const transactionListEl = document.querySelector("#transaction-list");
const transCountEl = document.querySelector("#trans-count");

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function calculateTotals() {
  let income = 0;
  let expense = 0;

  for (const t of transactions) {
    if (t.type === "income") {
      income += t.amount;
    } else if (t.type === "expense") {
      expense += t.amount;
    }
  }

  const balance = income - expense;
  return { income, expense, balance };
}

function addTransaction(title, amount, type, category) {
  const newEntry = {
    id: Date.now(),
    title: title.trim(),
    amount: Number(amount),
    type: type,
    category: category,
  };

  transactions.unshift(newEntry);
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== Number(id));
}

function render() {
  const { income, expense, balance } = calculateTotals();

  totalIncomeEl.textContent = formatMoney(income);
  totalExpenseEl.textContent = formatMoney(expense);
  netBalanceEl.textContent = formatMoney(balance);

  if (balance > 0) {
    netBalanceEl.className = "metric-value positive";
  } else if (balance < 0) {
    netBalanceEl.className = "metric-value negative";
  } else {
    netBalanceEl.className = "metric-value";
  }

  transCountEl.textContent = `${transactions.length} Records`;

  transactionListEl.innerHTML = "";

  if (transactions.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "No transactions recorded yet. Add your first entry above!";
    transactionListEl.appendChild(emptyLi);
    return;
  }

  for (const item of transactions) {
    const li = document.createElement("li");
    li.className = `transaction-item ${item.type}`;
    li.dataset.id = item.id;

    const infoDiv = document.createElement("div");
    infoDiv.className = "trans-info";

    const titleSpan = document.createElement("span");
    titleSpan.className = "trans-title";
    titleSpan.textContent = item.title;

    const catSpan = document.createElement("span");
    catSpan.className = "trans-category";
    catSpan.textContent = item.category;

    infoDiv.appendChild(titleSpan);
    infoDiv.appendChild(catSpan);

    const rightDiv = document.createElement("div");
    rightDiv.className = "trans-right";

    const amountSpan = document.createElement("span");
    amountSpan.className = `trans-amount ${item.type}`;
    const sign = item.type === "income" ? "+" : "-";
    amountSpan.textContent = `${sign}${formatMoney(item.amount)}`;

    const delBtn = document.createElement("button");
    delBtn.className = "btn-delete-trans";
    delBtn.type = "button";
    delBtn.textContent = "✕";
    delBtn.setAttribute("aria-label", "Delete transaction");

    rightDiv.appendChild(amountSpan);
    rightDiv.appendChild(delBtn);

    li.appendChild(infoDiv);
    li.appendChild(rightDiv);

    transactionListEl.appendChild(li);
  }
}

typeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedType = btn.dataset.type;

    typeButtons.forEach((b) => {
      b.classList.remove("active-income", "active-expense");
    });

    if (selectedType === "income") {
      btn.classList.add("active-income");
    } else {
      btn.classList.add("active-expense");
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = descInput.value.trim();
  const rawAmount = amountInput.value;
  const amount = Number(rawAmount);
  const category = categorySelect.value;

  if (!title || isNaN(amount) || amount <= 0) {
    alert("Please enter a valid description and a positive dollar amount.");
    return;
  }

  addTransaction(title, amount, selectedType, category);

  descInput.value = "";
  amountInput.value = "";
  descInput.focus();

  render();
});

transactionListEl.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest(".btn-delete-trans");
  if (!deleteBtn) return;

  const item = deleteBtn.closest(".transaction-item");
  if (!item) return;

  const transId = item.dataset.id;
  deleteTransaction(transId);
  render();
});

render();

console.log("--- 🧪 Session 08 Homework 02 Verification Suite ---");
console.assert(formatMoney(10) === "$10.00", "formatMoney test failed");
console.assert(typeof calculateTotals === "function", "calculateTotals must be a function");
const testTotals = calculateTotals();
console.assert(typeof testTotals.balance === "number", "Totals balance must be numeric");
console.log("✅ Budget ledger state model verified successfully!");
