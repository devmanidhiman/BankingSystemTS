
import * as dotenv from 'dotenv';
dotenv.config();


export class CurrencyConverter {
    private static readonly apiKey: string = process.env.FREECURRENCY_API_KEY || "";
    private static readonly toCurrency: string = "USD";
    private static readonly baseCurrency: string = "INR";

    static convertToUSD(amountInINR: number): Promise<number> {
        const url = `https://api.freecurrencyapi.com/v1/latest?apikey=${CurrencyConverter.apiKey}&currencies=${CurrencyConverter.toCurrency}&base_currency=${CurrencyConverter.baseCurrency}`;
        return fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(jsonData => {
                const rate = jsonData.data[CurrencyConverter.toCurrency];
                return amountInINR * rate;
            })
            .catch(error => {
                console.error("Error fetching exchange rate:", error);
                throw error;
            });
    }

    static async convertToUSDAsync(amountInINR: number): Promise<number> {
        const url = `https://api.freecurrencyapi.com/v1/latest?apikey=${CurrencyConverter.apiKey}&currencies=${CurrencyConverter.toCurrency}&base_currency=${CurrencyConverter.baseCurrency}`;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const jsonData = await response.json();
            const rate = jsonData.data?.[CurrencyConverter.toCurrency];
            if (rate === undefined) {
                throw new Error(`Currency value for ${CurrencyConverter.toCurrency} not found in response.`);
            }
            return amountInINR * rate;
        } catch (error) {
            console.error("Error fetching exchange rate:", error);
            throw error;
        }
    }

}