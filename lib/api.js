// api.js

const API_URL = "https://open.er-api.com/v6/latest/USD";

/**
 * Valyuta məzənnələrini gətirən asinxron funksiya
 * @returns {Promise<Object>} - Valyuta obyektini qaytarır
 */
export async function getRates() {
  try {
    const response = await fetch(API_URL);

    // Əgər şəbəkə xətası varsa (məsələn 404 və ya 500)
    if (!response.ok) {
      throw new Error("Məlumat gətirilərkən xəta baş verdi");
    }

    const data = await response.json();
    return data.rates; // Bizə yalnız rates (məzənnələr) hissəsi lazımdır
  } catch (error) {
    console.error("API Xətası:", error);
    return null; // Xəta olarsa null qaytarırıq ki, main.js-də bunu yoxlaya bilək
  }
}
