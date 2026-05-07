// calculator.js

/**
 * Verilən məbləği hədəf valyutaya çevirir
 * @param {number} amount - Çevriləcək məbləğ
 * @param {number} rate - Valyuta məzənnəsi
 * @returns {string} - 2 rəqəmli onluq şəklində nəticə
 */
export function convertCurrency(amount, rate) {
  if (!amount || !rate) return "0.00";
  return (amount * rate).toFixed(2);
}
