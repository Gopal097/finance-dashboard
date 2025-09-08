const balanceEl = document.getElementById("balance");
const transactionForm = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
  // Update balance
  const balance = transactions.reduce((acc, t) => acc + t.amount, 0);
  balanceEl.textContent = `₹${balance}`;

  // Update list
  transactionList.innerHTML = "";
  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${t.title} <span>${t.amount > 0 ? "+" : ""}${t.amount} ( ${t.category} )</span>
      <button onclick="deleteTransaction(${index})">wrong</button>
    `;
    transactionList.appendChild(li);
  });

  // Update chart
  updateChart();
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

transactionForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  transactions.push({ title, amount, category });
  updateUI();
  transactionForm.reset();
});

let chart;
function updateChart() {
  const categories = {};
  transactions.forEach(t => {
    if (t.amount < 0) {
      categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
    }
  });

  const ctx = document.getElementById("expenseChart").getContext("2d");
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(categories),
      datasets: [{
        data: Object.values(categories),
        backgroundColor: ["#ff6384", "#36a2eb", "#ffce56", "#4caf50", "#9c27b0"],
      }]
    }
  });
}

updateUI();
