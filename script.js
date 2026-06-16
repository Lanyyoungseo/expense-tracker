document.addEventListener("DOMContentLoaded", function () {
  const expenseName = document.querySelector("#expenseName");
  const amount = document.querySelector("#amount");
  const expenseList = document.querySelector("#expenseList");
  const totalAmount = document.querySelector("#totalAmount");
  const expenseInput = document.querySelector("#expenseInput");

  let expenses = loadExpenses();

  renderExpense();

  expenseInput.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amountInput = parseFloat(amount.value.trim());

    if (name === "" || isNaN(amountInput) || amountInput <= 0) {
      alert("Please enter a valid expense name and amount");
      return;
    }

    const input = {
      id: Date.now(),
      name: name,
      amount: amountInput,
    };

    expenses.push(input);

    saveExpenses();
    renderExpense();
    clearInputs();
  });

  function renderExpense() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
      totalAmount.textContent = "0.00";
      return;
    }

    expenses.forEach(function (expense) {
      expenseList.innerHTML += `
        <div class="expense">
          <span>${expense.name} - $${expense.amount.toFixed(2)}</span>
          <button class="delete-button" data-id="${expense.id}">Delete</button>
        </div>
      `;
    });

    const total = expenses.reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0);

    totalAmount.textContent = total.toFixed(2);
  }

  expenseList.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-button")) {
      const id = Number(event.target.dataset.id);

      expenses = expenses.filter(function (expense) {
        return expense.id !== id;
      });

      saveExpenses();
      renderExpense();
    }
  });

  function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }

  function loadExpenses() {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses === null) {
      return [];
    }

    return JSON.parse(savedExpenses);
  }

  function clearInputs() {
    expenseName.value = "";
    amount.value = "";
    expenseName.focus();
  }
});
