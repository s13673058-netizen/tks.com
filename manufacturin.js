
// Get all table rows
const rows = document.querySelectorAll("#manufacturing-table tbody tr");

// Add click event to each row
rows.forEach(row => {
    row.addEventListener("click", () => {
        const products = row.getAttribute("data-products");
        const company = row.cells[1].innerText;
        alert(`${company} produced ${products} products.`);
    });
});
