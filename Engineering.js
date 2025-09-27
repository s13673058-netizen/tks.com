// Show number of projects when a row is clicked
const rows = document.querySelectorAll("#engineering-table tbody tr");

rows.forEach(row => {
    row.addEventListener("click", () => {
        const projects = row.getAttribute("data-projects");
        const company = row.cells[1].innerText;
        alert(`${company} is handling ${projects} projects.`);
    });
});
