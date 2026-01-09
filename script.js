let owner = localStorage.getItem("expenseOwner");
let expenses = [];

/* START APP */
function startApp() {
    const name = ownerName.value.trim();
    if (!name) return alert("Please enter your name");

    localStorage.setItem("expenseOwner", name);
    owner = name;
    showDashboard();
}

/* RESET USER */
function resetUser() {
    localStorage.removeItem("expenseOwner");
    location.reload();
}

/* SHOW DASHBOARD */
function showDashboard() {
    nameBox.style.display = "none";
    dashboard.classList.remove("hidden");
    displayName.innerText = owner;

    loadExpenses();
}

/* LOAD EXPENSES */
function loadExpenses() {
    expenses = JSON.parse(localStorage.getItem(`expenses_${owner}`)) || [];
    expenses.forEach(e => renderExpense(e));
    updateSummary();
}

/* ADD EXPENSE */
function addExpense() {
    if (!description.value || !amount.value) {
        alert("Fill all fields");
        return;
    }

    const now = new Date();

    const expense = {
        id: Date.now(),
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        description: description.value,
        category: category.value,
        amount: Number(amount.value)
    };

    expenses.push(expense);
    saveExpenses();
    renderExpense(expense);
    updateSummary();

    description.value = "";
    amount.value = "";
}

/* RENDER */
function renderExpense(e) {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${e.date}</td>
        <td>${e.time}</td>
        <td>${e.description}</td>
        <td>${e.category}</td>
        <td>₵${e.amount}</td>
        <td><span class="delete" onclick="deleteExpense(${e.id})">Delete</span></td>
    `;
    tableBody.appendChild(row);
    emptyMessage.style.display = "none";
}

/* DELETE */
function deleteExpense(id) {
    expenses = expenses.filter(e => e.id !== id);
    saveExpenses();
    tableBody.innerHTML = "";
    expenses.forEach(e => renderExpense(e));
    updateSummary();
}

/* SAVE */
function saveExpenses() {
    localStorage.setItem(`expenses_${owner}`, JSON.stringify(expenses));
}

/* SUMMARY */
function updateSummary() {
    total.innerText = expenses.reduce((s, e) => s + e.amount, 0);
    count.innerText = expenses.length;

    categorySummary.innerHTML = "";
    const sum = {};

    expenses.forEach(e => {
        sum[e.category] = (sum[e.category] || 0) + e.amount;
    });

    for (let c in sum) {
        const li = document.createElement("li");
        li.innerText = `${c}: ₵${sum[c]}`;
        categorySummary.appendChild(li);
    }

    if (expenses.length === 0) emptyMessage.style.display = "block";
}

/* SEARCH */
function filterExpenses() {
    const value = search.value.toLowerCase();
    [...tableBody.children].forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(value) ? "" : "none";
    });
}

/* CLEAR ALL */
function clearAll() {
    if (!confirm("Clear all expenses?")) return;
    expenses = [];
    saveExpenses();
    tableBody.innerHTML = "";
    updateSummary();
}

/* AUTO START */
if (owner) {
    showDashboard();
}