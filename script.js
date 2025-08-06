const currencyInputs = ["PKR", "USD", "EUR", "GBP", "AED", "TRY", "SAR", "INR", "CNY", "AUD", "CAD", "JPY", "RUB", "ZAR", "MYR"];
     let exchangeRates = {};

    async function fetchRates(base = "PKR") {
      const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`);
      const data = await res.json();
      exchangeRates = data.rates;
    }

    function convertFrom(baseCurrency) {
      const baseValue = parseFloat(document.getElementById(baseCurrency).value);
      if (isNaN(baseValue)) return;
      fetchRates(baseCurrency).then(() => {
        currencyInputs.forEach(curr => {
          if (curr !== baseCurrency && exchangeRates[curr]) {
            document.getElementById(curr).value = (baseValue * exchangeRates[curr]).toFixed(2);
          }
        });
      });
    }

    currencyInputs.forEach(id => {
      document.getElementById(id).addEventListener("input", () => convertFrom(id));
    });

    function clearEntries() {
      currencyInputs.forEach(id => document.getElementById(id).value = "");
    }

    function saveBudget() {
      const values = {};
      currencyInputs.forEach(id => {
        const val = document.getElementById(id).value;
        if (val) values[id] = val;
      });
      let history = JSON.parse(localStorage.getItem("budgetHistory")) || [];
      history.push(values);
      localStorage.setItem("budgetHistory", JSON.stringify(history));
      alert("Budget saved successfully!");
    }

    function showHistory() {
      const history = JSON.parse(localStorage.getItem("budgetHistory")) || [];
      const container = document.getElementById("historyList");
      container.innerHTML = history.map((entry, index) => {
        return `<p><strong>#${index + 1}:</strong> ` + Object.entries(entry).map(([k, v]) => `${k}: ${v}`).join(", ") + `</p>`;
      }).join('');
      document.getElementById("history").style.display = "block";
    }

    function clearHistory() {
      localStorage.removeItem("budgetHistory");
      document.getElementById("historyList").innerHTML = "";
      alert("History cleared!");
    }

    // Theme Toggle
    document.getElementById("themeSelect").addEventListener("change", (e) => {
      document.body.classList.toggle("dark", e.target.value === "dark");
    });

    // Language Toggle
    document.getElementById("languageSelect").addEventListener("change", (e) => {
      const lang = e.target.value;
      const title = document.getElementById("app-title");
      if (lang === "ur") title.textContent = "ٹریول بجٹ کنورٹر";
      else if (lang === "tr") title.textContent = "Seyahat Bütçe Dönüştürücü";
      else title.textContent = "Travel Budget Converter";
    });

    fetchRates();