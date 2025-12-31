const API_URL = "https://astraverix-backend.onrender.com";

async function submitImage() {
    const imageInput = document.getElementById("image");
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const resultDiv = document.getElementById("result");

    if (!imageInput.files.length) {
        alert("Please select an image");
        return;
    }

    const formData = new FormData();
    formData.append("image", imageInput.files[0]);
    formData.append("name", name);
    formData.append("email", email);

    resultDiv.innerHTML = "⏳ Verifying...";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.error) {
            resultDiv.innerHTML = "❌ Error: " + data.error;
        } else {
            resultDiv.innerHTML = `
                ✅ Result: <b>${data.result}</b><br>
                📊 Confidence: <b>${data.confidence}%</b><br><br>
                <a href="${data.pdf_url}" target="_blank">📄 Download Certificate</a>
            `;
        }

    } catch (err) {
        resultDiv.innerHTML = "❌ Backend not reachable";
    }
}
