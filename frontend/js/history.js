async function loadHistory() {

    try {

        const userEmail = localStorage.getItem("userEmail");

        const response = await fetch(
            `http://127.0.0.1:8000/history-data?user_email=${userEmail}`
        );
        const history = await response.json();

        const table = document.getElementById("historyTable");

        table.innerHTML = "";

        history.forEach(item => {

            let severityText = "";
            let severityClass = "";

            if (item.predicted_severity == "1") {

                severityText = "🟢 Slight";
                severityClass = "slight";

            }
            else if (item.predicted_severity == "2") {

                severityText = "🟠 Serious";
                severityClass = "serious";

            }
            else {

                severityText = "🔴 Fatal";
                severityClass = "fatal";

            }

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${item.id}</td>
                <td>${item.user_email}</td>
                <td>
                    <span class="${severityClass}">
                        ${severityText}
                    </span>
                </td>
                <td>${item.confidence}%</td>
                <td>${item.prediction_date}</td>
            `;

            table.appendChild(row);

        });

    } catch (error) {

        console.error(error);

        alert("Unable to load prediction history.");

    }

}

window.onload = loadHistory;