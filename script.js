
const form = document.getElementById("upload-form");
const input = document.getElementById("image-input");
const fileName = document.getElementById("file-name");
const previewWrap = document.getElementById("preview-wrap");
const preview = document.getElementById("preview");
const result = document.getElementById("result");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const analyzeButton = document.getElementById("analyze-button");

let selectedFile = null;

// Select image
input.addEventListener("change", function () {
    selectedFile = input.files[0];

    result.hidden = true;

    if (!selectedFile) {
        fileName.textContent = "No file selected";
        previewWrap.hidden = true;
        return;
    }

    if (!selectedFile.type.startsWith("image/")) {
        alert("Please select a valid image!");
        input.value = "";
        selectedFile = null;
        previewWrap.hidden = true;
        return;
    }

    fileName.textContent = selectedFile.name;

    const imageURL = URL.createObjectURL(selectedFile);

    preview.src = imageURL;
    previewWrap.hidden = false;
});

// Analyze image
form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!selectedFile) {
        alert("Please upload an image first!");
        return;
    }

    analyzeButton.disabled = true;
    analyzeButton.textContent = "Analyzing...";

    result.hidden = false;
    resultTitle.textContent = "Image Uploaded Successfully!";
    resultMessage.textContent =
        "Your image is ready for wildfire classification. Connect a trained AI model to get an actual fire or no-fire prediction.";

    analyzeButton.disabled = false;
    analyzeButton.textContent = "🔍 Analyze Image";
});
