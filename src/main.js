import { getRates } from "../lib/api.js";
import { convertCurrency } from "./calculator.js";
import "./style.css";
// 1. HTML-i JS daxilində yaradırıq (Template Literal ilə)
document.querySelector("#app").innerHTML = `
  <div class="converter-card">
    <h1>Currency Pilot </h1>
    
    <div class="input-section">
        <input type="number" id="usd-amount" placeholder="USD Məbləğ daxil edin">
    </div>

    <div class="result-section">
        <div class="rate-box">
            <span>AZN (Manat):</span>
            <strong id="azn-result">0.00</strong>
        </div>
        <div class="rate-box">
            <span>EUR (Avro):</span>
            <strong id="eur-result">0.00</strong>
        </div>
    </div>

    <div class="info-footer">
        <p id="status-msg">Məlumat yüklənir...</p>
        <button id="update-btn">Yenilə</button>
    </div>
  </div>
`;

// 2. Elementləri seçirik (Yalnız HTML render olunduqdan SONRA seçmək olar)
const usdInput = document.querySelector("#usd-amount");
const aznText = document.querySelector("#azn-result");
const eurText = document.querySelector("#eur-result");
const statusMsg = document.querySelector("#status-msg");
const updateBtn = document.querySelector("#update-btn");

let currentRates = null;

// 3. Əsas Məntiq Funksiyası

async function fetchAndSync() {
  statusMsg.innerText = "Yenilənir...";

  // 1. API-dan ən son datanı gətirməyə çalışırıq
  const data = await getRates();

  if (data) {
    // İnternet var: Datanı həm tətbiqə veririk, həm də yaddaşa (cache) atırıq
    currentRates = data;
    localStorage.setItem("cached-rates", JSON.stringify(data));
    statusMsg.innerText = "Canlı: " + new Date().toLocaleTimeString();
  } else {
    // İnternet yoxdur: Yaddaşda (LocalStorage) köhnə nəsə varmı?
    const cachedData = localStorage.getItem("cached-rates");

    if (cachedData) {
      currentRates = JSON.parse(cachedData);
      statusMsg.innerText = "Oflayn (Köhnə məlumat)";
    } else {
      statusMsg.innerText = "Xəta: Məlumat yoxdur!";
    }
  }

  updateUI(); // Hər iki halda ekranı yeniləyirik
}

function updateUI() {
  if (!currentRates || !usdInput.value) return;

  const amount = parseFloat(usdInput.value);
  aznText.innerText = convertCurrency(amount, currentRates.AZN);
  eurText.innerText = convertCurrency(amount, currentRates.EUR);
}

// 4. Event Listeners
usdInput.addEventListener("input", updateUI);
updateBtn.addEventListener("click", fetchAndSync);

// 5. Proqramı başlat
fetchAndSync();
