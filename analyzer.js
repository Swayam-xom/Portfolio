function goBack() {
    window.location.href = "index.html";
}

function analyze() {

    const mlResult = document.getElementById("mlResult");
    const mlCard = document.getElementById("mlCard");
    const apiResult = document.getElementById("apiResult");
    const finalVerdict = document.getElementById("finalVerdict");
    
    const percent = document.getElementById("percent");
    const chart = document.getElementById("chart");

    // Fake ML Prediction
    const mlOptions = ["Real", "Fake"];
    const ml = mlOptions[Math.floor(Math.random() * mlOptions.length)];

    // Fake API Result
    const apiOptions = ["Trusted Sources Found", "No Reliable Sources"];
    const api = apiOptions[Math.floor(Math.random() * apiOptions.length)];

    // Confidence
    const confidence = Math.floor(Math.random() * 40) + 60;

    // Final Verdict Logic
    let verdict = "Uncertain";

    if (ml === "Real" && api === "Trusted Sources Found") {
        verdict = "Real";
    } else if (ml === "Fake" && api === "No Reliable Sources") {
        verdict = "Fake";
    }

    // Update UI
    mlResult.innerText = ml;
    apiResult.innerText = api;

    finalVerdict.className = "card verdict " + verdict.toLowerCase();
    finalVerdict.querySelector("p").innerText = verdict;

    // Chart update
    percent.innerText = confidence + "%";
    chart.style.background = `conic-gradient(#06b6d4 ${confidence}%, #334155 0)`;
}

/* Drag & Drop */
const uploadBox = document.getElementById("uploadBox");
const fileInput = document.getElementById("fileInput");

uploadBox.addEventListener("click", () => fileInput.click());

uploadBox.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadBox.classList.add("dragover");
});

uploadBox.addEventListener("dragleave", () => {
    uploadBox.classList.remove("dragover");
});

uploadBox.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadBox.classList.remove("dragover");

    const file = e.dataTransfer.files[0];
    handleFile(file);
});

fileInput.addEventListener("change", () => {
    handleFile(fileInput.files[0]);
});

function handleFile(file) {
    if (!file) return;

    uploadBox.innerHTML = `✅ ${file.name}`;

    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById("newsInput").value = e.target.result;
    };
    reader.readAsText(file);
}