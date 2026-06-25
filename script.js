function login(){
    alert("Login Successful!");
    window.location.href="dashboard.html";
}

function predictPrice(){
    document.getElementById("predictionResult").innerHTML =
    "Predicted Groundnut Price Next Month: ₹6700 per quintal";
}

function calculateRisk(){

    let qty = document.getElementById("qty").value;
    let currentPrice = document.getElementById("currentPrice").value;
    let futurePrice = document.getElementById("futurePrice").value;

    let loss = (currentPrice - futurePrice) * qty;

    document.getElementById("riskResult").innerHTML =
    "Estimated Risk / Loss: ₹" + loss;
}