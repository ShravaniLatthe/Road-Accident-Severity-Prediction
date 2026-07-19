const result = JSON.parse(localStorage.getItem("prediction"));

if (result) {

    const severityBadge = document.getElementById("severityBadge");

    const progress = document.getElementById("progressBar");

    const confidence = document.getElementById("confidence");

    const list = document.getElementById("recommendationList");

    progress.style.width = result.confidence + "%";

    confidence.innerHTML = result.confidence + "%";

    let recommendations = [];

    // ----------------------------
    // Severity Mapping
    // ----------------------------

    if (result.predicted_severity == "1") {

        severityBadge.innerHTML = "🟢 Slight";
        severityBadge.classList.add("slight");

        recommendations = [
            "Continue Safe Driving",
            "Follow Traffic Signals",
            "Drive Carefully",
            "Maintain Vehicle Regularly"
        ];

    }

    else if (result.predicted_severity == "2") {

        severityBadge.innerHTML = "🟠 Serious";
        severityBadge.classList.add("serious");

        recommendations = [
            "Maintain Safe Distance",
            "Avoid Rash Driving",
            "Stay Alert at Junctions",
            "Follow Speed Limits"
        ];

    }

    else {

        severityBadge.innerHTML = "🔴 Fatal";
        severityBadge.classList.add("fatal");

        recommendations = [
            "Reduce Speed Immediately",
            "Wear Seat Belt",
            "Avoid Mobile Phone While Driving",
            "Drive Carefully in Bad Weather"
        ];

    }

    list.innerHTML = "";

    recommendations.forEach(item => {

        list.innerHTML += `<li>✔ ${item}</li>`;

    });

}