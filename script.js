let sales = [];
let purchases = [];

function loadData() {
    sales = JSON.parse(localStorage.getItem('sales')) || [];
    purchases = JSON.parse(localStorage.getItem('purchases')) || [];
    displaySales();
    displayPurchases();
}

function saveData() {
    localStorage.setItem('sales', JSON.stringify(sales));
    localStorage.setItem('purchases', JSON.stringify(purchases));
}

function displaySales() {
    const table = document.getElementById('salesTable');
    table.innerHTML = '';

    sales.forEach(sale => {
        const row = table.insertRow();
        [sale.date, sale.product, sale.quantity, sale.price].forEach(
            text => row.insertCell().textContent = text
        );
    });
}

function displayPurchases() {
    const table = document.getElementById('purchaseTable');
    table.innerHTML = '';

    purchases.forEach(purchase => {
        const row = table.insertRow();
        [purchase.date, purchase.product, purchase.quantity, purchase.price].forEach(
            text => row.insertCell().textContent = text
        );
    });
}

function addSale() {
    const date = document.getElementById('salesDate').value;
    const product = document.getElementById('salesProduct').value;
    const quantity = parseFloat(document.getElementById('salesQuantity').value);
    const price = parseFloat(document.getElementById('salesPrice').value);

    if (date && product && quantity >= 0 && price >= 0) {
        sales.push({ date, product, quantity, price });
        saveData();
        displaySales();
        document.getElementById('salesInputForm').reset();
        hideForm('sales');
    } else {
        alert("Enter valid sale details.");
    }
}

function addPurchase() {
    const date = document.getElementById('purchaseDate').value;
    const product = document.getElementById('purchaseProduct').value;
    const quantity = parseFloat(document.getElementById('purchaseQuantity').value);
    const price = parseFloat(document.getElementById('purchasePrice').value);

    if (date && product && quantity >= 0 && price >= 0) {
        purchases.push({ date, product, quantity, price });
        saveData();
        displayPurchases();
        document.getElementById('purchaseInputForm').reset();
        hideForm('purchase');
    } else {
        alert("Enter valid purchase details.");
    }
}

function showForm(type) {
    document.getElementById(type + 'Form').style.display = 'block';
}

function hideForm(type) {
    document.getElementById(type + 'Form').style.display = 'none';
}

window.onload = loadData;
