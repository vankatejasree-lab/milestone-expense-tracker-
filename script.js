
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

function addTransaction() {

    let title = document.getElementById("title").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let date = document.getElementById("date").value;

    if (title.trim() === "" || amount <= 0 ||
        !Number.isFinite(amount) || !date) {
        alert("Please enter valid details!");
        return;
    }

    let transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        date: date
    };

    transactions.push(transaction);

    saveData();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";

    displayTransactions();
}

function displayTransactions() {

    let income = 0;
    let expense = 0;

    let list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions.forEach((item) => {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        let li = document.createElement("li");

        li.className = item.type === "expense"
            ? "expense-item" : "";

        let details = document.createElement("span");
        details.textContent =
            `${item.title} - ${item.date} - ${
                item.type === "income" ? "+" : "-"
            }₹${item.amount.toFixed(2)}`;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(item.id);
        });

        li.appendChild(details);
        li.appendChild(deleteButton);
        list.appendChild(li);
    });

    document.getElementById("income").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("expense").textContent =
        "₹" + expense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + (income - expense).toFixed(2);
}

function deleteTransaction(id) {

    transactions = transactions.filter(
        item => item.id !== id
    );

    saveData();
    displayTransactions();
}

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

displayTransactions();
