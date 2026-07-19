// ------------------------------
// Dropdown Options
// ------------------------------

const dropdownData = {

    Road_Type: [
        "Dual carriageway",
        "One way street",
        "Roundabout",
        "Single carriageway",
        "Slip road",
        "Unknown"
    ],

    Junction_Control: [
        "Authorised person",
        "Automatic traffic signal",
        "Giveway or uncontrolled",
        "Stop Sign",
        "nan"
    ],

    Pedestrian_Crossing_Human_Control: [
        "Control by other authorised person",
        "Control by school crossing patrol",
        "None within 50 metres",
        "nan"
    ],

    Pedestrian_Crossing_Physical_Facilities: [
        "Central refuge",
        "Footbridge or subway",
        "No physical crossing within 50 meters",
        "Pedestrian phase at traffic signal junction",
        "Zebra crossing",
        "nan",
        "non-junction pedestrian crossing"
    ],

    Light_Conditions: [
        "Darkeness: No street lighting",
        "Darkness: Street lighting unknown",
        "Darkness: Street lights present and lit",
        "Darkness: Street lights present but unlit",
        "Daylight: Street light present"
    ],

    Weather_Conditions: [
        "Fine with high winds",
        "Fine without high winds",
        "Fog or mist",
        "Other",
        "Raining with high winds",
        "Raining without high winds",
        "Snowing with high winds",
        "Snowing without high winds",
        "Unknown"
    ],

    Road_Surface_Conditions: [
        "Dry",
        "Flood (Over 3cm of water)",
        "Frost/Ice",
        "Normal",
        "Snow",
        "Wet/Damp"
    ],

    Special_Conditions_at_Site: [
        "Auto traffic signal partly defective",
        "Auto traffic singal out",
        "Mud",
        "Ol or diesel",
        "Permanent sign or marking defective or obscured",
        "Road surface defective",
        "Roadworks",
        "nan"
    ],

    Carriageway_Hazards: [
        "Any animal (except a ridden horse)",
        "Dislodged vehicle load in carriageway",
        "Involvement with previous accident",
        "Other object in carriageway",
        "Pedestrian in carriageway (not injured)",
        "nan"
    ],

    Did_Police_Officer_Attend_Scene_of_Accident: [
        "No",
        "Yes"
    ]
};

// ------------------------------
// Create Dropdowns
// ------------------------------

const container = document.getElementById("dropdownContainer");

for (const key in dropdownData) {

    const div = document.createElement("div");
    div.className = "dropdown-group";

    const label = document.createElement("label");
    label.innerText = key.replaceAll("_", " ");

    const select = document.createElement("select");
    select.id = key;

    dropdownData[key].forEach(item => {

        const option = document.createElement("option");

        option.value = item;

        option.textContent = item;

        select.appendChild(option);

    });

    div.appendChild(label);

    div.appendChild(select);

    container.appendChild(div);

}

// ------------------------------
// Prediction
// ------------------------------

document.getElementById("predictionForm").addEventListener("submit", async function(e){

    e.preventDefault();

    // Logged in user's email
    const userEmail = localStorage.getItem("userEmail");

    // If user email is not found
    if(!userEmail){

        alert("User not logged in. Please login again.");

        window.location.href = "login.html";

        return;

    }
    
    const data = {

        user_email: userEmail,

        Police_Force: Number(document.getElementById("Police_Force").value),

        Number_of_Vehicles: Number(document.getElementById("Number_of_Vehicles").value),

        Number_of_Casualties: Number(document.getElementById("Number_of_Casualties").value),

        Day_of_Week: Number(document.getElementById("Day_of_Week").value),

        Local_Authority_District: Number(document.getElementById("Local_Authority_District").value),

        First_Road_Class: Number(document.getElementById("First_Road_Class").value),

        Road_Type: document.getElementById("Road_Type").value,

        Speed_limit: Number(document.getElementById("Speed_limit").value),

        Junction_Control: document.getElementById("Junction_Control").value,

        Second_Road_Class: Number(document.getElementById("Second_Road_Class").value),

        Pedestrian_Crossing_Human_Control: document.getElementById("Pedestrian_Crossing_Human_Control").value,

        Pedestrian_Crossing_Physical_Facilities: document.getElementById("Pedestrian_Crossing_Physical_Facilities").value,

        Light_Conditions: document.getElementById("Light_Conditions").value,

        Weather_Conditions: document.getElementById("Weather_Conditions").value,

        Road_Surface_Conditions: document.getElementById("Road_Surface_Conditions").value,

        Special_Conditions_at_Site: document.getElementById("Special_Conditions_at_Site").value,

        Carriageway_Hazards: document.getElementById("Carriageway_Hazards").value,

        Urban_or_Rural_Area: Number(document.getElementById("Urban_or_Rural_Area").value),

        Did_Police_Officer_Attend_Scene_of_Accident:
        document.getElementById("Did_Police_Officer_Attend_Scene_of_Accident").value,

        Year: Number(document.getElementById("Year").value)

    };

    console.log(data);

    try{

        const response = await fetch("http://127.0.0.1:8000/predict",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(data)

        });

        if(!response.ok){

            const error = await response.text();

            alert("Backend Error:\n\n" + error);

            return;

        }

        const result = await response.json();

        localStorage.setItem("prediction", JSON.stringify(result));

        window.location.href = "/dashboard";

    }

    catch(error){

        console.log(error);

        alert("Prediction Failed");

    }

});