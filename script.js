function pairNow() {
    const code = document.getElementById("code").value;
    const status = document.getElementById("status");

    if (code.length !== 8) {
        status.style.color = "#ff6b6b";
        status.innerHTML = "❌ Invalid code!";
        return;
    }

    status.style.color = "#7e6bff";
    status.innerHTML = "⏳ Connecting to server…";

    setTimeout(() => {
        status.innerHTML = "🔍 Verifying code…";
    }, 1500);

    setTimeout(() => {
        status.innerHTML = "⚡ Pairing bot…";
    }, 3000);

    setTimeout(() => {
        status.innerHTML = "✔ Successfully Paired (Demo UI)";
        status.style.color = "#4cff94";
    }, 5000);
}
