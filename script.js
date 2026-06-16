let flags = {
    USD: "us",
    PKR: "pk",
    EUR: "eu",
    GBP: "gb",
    INR: "in",
    AED: "ae",
    SAR: "sa"
};

function updateFlags() {
    let fromCurrency = document.getElementById("fromCurrency").value;
    let toCurrency = document.getElementById("toCurrency").value;

    document.getElementById("fromFlag").src =
        "https://flagcdn.com/w40/" + flags[fromCurrency] + ".png";

    document.getElementById("toFlag").src =
        "https://flagcdn.com/w40/" + flags[toCurrency] + ".png";
}

async function convertCurrency() {
    let amount = document.getElementById("amount").value;
    let fromCurrency = document.getElementById("fromCurrency").value;
    let toCurrency = document.getElementById("toCurrency").value;
    let result = document.getElementById("result");
    let updateTime = document.getElementById("updateTime");

    if (amount === "" || amount <= 0) {
        result.innerHTML = "Please enter a valid amount.";
        updateTime.innerHTML = "";
        return;
    }

    try {
        result.innerHTML = "Converting...";

        let apiLink = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;

        let response = await fetch(apiLink);
        let data = await response.json();

        let rate = data.rates[toCurrency];

        if (!rate) {
            result.innerHTML = "Currency rate not found.";
            updateTime.innerHTML = "";
            return;
        }

        let convertedAmount = amount * rate;

        result.innerHTML =
            amount + " " + fromCurrency + " = " +
            convertedAmount.toFixed(2) + " " + toCurrency;

        updateTime.innerHTML = "Last updated: " + data.date;

    } catch (error) {
        result.innerHTML = "Unable to fetch live rates. Please check your internet connection.";
        updateTime.innerHTML = "";
    }
}

function swapCurrency() {
    let fromCurrency = document.getElementById("fromCurrency");
    let toCurrency = document.getElementById("toCurrency");

    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    updateFlags();
    convertCurrency();
}