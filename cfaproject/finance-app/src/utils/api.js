// CoinGecko - real time crypto prices in INR
export async function fetchCryptoPrices() {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,ripple,cardano&vs_currencies=inr&include_24hr_change=true"
    );
    if (!res.ok) throw new Error("Crypto fetch failed");
    return res.json();
  }