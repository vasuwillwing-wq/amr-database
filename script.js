document.addEventListener("DOMContentLoaded", function () {
    fetch("data.json")
        .then(response => response.json())
        .then(data => {
            window.geneData = data;
        })
        .catch(error => console.error("Error loading data.json:", error));

    fetch("CARD.json")
        .then(response => response.json())
        .then(data => {
            window.cardData = data;
        })
        .catch(error => console.error("Error loading CARD.json:", error));
});

function searchGeneData() {
    const query = document.getElementById("geneSearchBox").value.toLowerCase();
    const table = document.querySelector("#dataTable");
    const thead = table.querySelector("thead");
    const tbody = table.querySelector("tbody");

    thead.innerHTML = "";
    tbody.innerHTML = "";

    const results = (window.geneData || []).filter(item =>
        item["Gene Name"].toLowerCase() === query
    );

    if (results.length > 0) {
        const headers = Object.keys(results[0]);
        thead.innerHTML = `<tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>`;

        results.forEach(item => {
            const row = headers.map(h =>
                `<td>${h === "fasta_sequence" ? `<pre>${item[h]}</pre>` : item[h]}</td>`
            ).join("");
            tbody.innerHTML += `<tr>${row}</tr>`;
        });
    } else {
        tbody.innerHTML = `<tr><td colspan="100%">No matching gene found</td></tr>`;
    }
}

function searchCardData() {
    const query = document.getElementById("cardSearchBox").value.toLowerCase();
    const table = document.querySelector("#cardTable");
    const thead = table.querySelector("thead");
    const tbody = table.querySelector("tbody");

    thead.innerHTML = "";
    tbody.innerHTML = "";

    const results = (window.cardData || []).filter(item =>
        item["Gene Name"].toLowerCase() === query
    );

    if (results.length > 0) {
        const headers = Object.keys(results[0]);
        thead.innerHTML = `<tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>`;

        results.forEach(item => {
            const row = headers.map(h => `<td>${item[h]}</td>`).join("");
            tbody.innerHTML += `<tr>${row}</tr>`;
        });
    } else {
        tbody.innerHTML = `<tr><td colspan="100%">No matching CARD gene found</td></tr>`;
    }
}
