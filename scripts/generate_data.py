import os
import json
import random
from datetime import datetime, timedelta
import math

# We need the asset list from the typescript file, but to keep this script standalone,
# we'll define a few mock ones or read from the JS.
# Actually, let's just generate data for the 100 assets.
# To keep it simple, we'll generate mock data for any requested symbols, but we know the list.

ASSETS = [
  "AAPL", "MSFT", "GOOGL", "AMZN", "TSLA", "META", "NVDA", "JPM", "JNJ", "V", "WMT", "PG", "HD", "MA", "BAC", "ABBV", "MRK", "LLY", "AVGO", "COST", "TMO", "ORCL", "CVX", "NFLX", "AMD", "CRM", "ADBE", "DIS", "INTC", "PYPL", "SBUX", "T", "GM", "F", "GE", "BA", "CAT", "XOM", "BRK-B", "UNH",
  "ASML", "MC.PA", "TTE.PA", "SAP", "NESN.SW", "HSBC", "BP", "AIR.PA", "BNP.PA", "VOW3.DE", "SIE.DE", "ALV.DE", "OR.PA", "BN.PA", "SAN.PA", "CS.PA", "KER.PA", "RMS.PA", "AXA.PA", "STLAM.MI",
  "SPY", "QQQ", "DIA", "IWM", "VT", "EWG", "EWQ", "EWJ", "EWZ", "GLD", "SLV", "USO", "TLT", "VNQ", "ARKK",
  "BTC-USD", "ETH-USD", "BNB-USD", "XRP-USD", "SOL-USD", "ADA-USD", "DOGE-USD", "AVAX-USD", "DOT-USD", "MATIC-USD",
  "GC=F", "SI=F", "CL=F", "NG=F", "ZC=F", "ZW=F", "KC=F", "CC=F", "HG=F", "PL=F",
  "BABA", "JD", "NIO", "TSM", "9988.HK"
]

def generate_mock_data(symbol, start_date, end_date):
    """Generate a realistic random walk for a stock"""
    data = []
    
    # Base price based on asset type
    if 'USD' in symbol:  # Crypto
        base = 1000.0 if symbol == 'BTC-USD' else 100.0
        volatility = 0.04
        trend = 0.0005
    elif '=F' in symbol: # Commodity
        base = 100.0
        volatility = 0.02
        trend = 0.0001
    else:                # Stock/ETF
        base = 150.0
        volatility = 0.015
        trend = 0.0002

    current_price = base
    current_date = start_date

    while current_date <= end_date:
        # Skip weekends for non-crypto
        if 'USD' not in symbol and current_date.weekday() >= 5:
            current_date += timedelta(days=1)
            continue
            
        # Random walk
        change_pct = random.gauss(trend, volatility)
        
        open_p = current_price
        close_p = current_price * (1 + change_pct)
        high_p = max(open_p, close_p) * (1 + abs(random.gauss(0, volatility/2)))
        low_p = min(open_p, close_p) * (1 - abs(random.gauss(0, volatility/2)))
        volume = int(random.uniform(1000000, 50000000))
        
        data.append({
            "d": current_date.strftime("%Y-%m-%d"),
            "o": round(open_p, 4) if open_p < 10 else round(open_p, 2),
            "h": round(high_p, 4) if high_p < 10 else round(high_p, 2),
            "l": round(low_p, 4) if low_p < 10 else round(low_p, 2),
            "c": round(close_p, 4) if close_p < 10 else round(close_p, 2),
            "v": volume
        })
        
        current_price = close_p
        current_date += timedelta(days=1)
        
    return data

def main():
    start_date = datetime(2010, 1, 1)
    end_date = datetime(2024, 1, 1)
    
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "data", "stocks")
    os.makedirs(out_dir, exist_ok=True)
    
    print(f"Génération des données factices pour {len(ASSETS)} actifs...")
    
    for symbol in ASSETS:
        print(f"Génération pour {symbol}...")
        data = generate_mock_data(symbol, start_date, end_date)
        
        safe_symbol = symbol.replace("=", "").replace("-", "")
        file_path = os.path.join(out_dir, f"{safe_symbol}.json")
        
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(data, f, separators=(',', ':'))
            
    print(f"\nTerminé ! Données sauvegardées dans {out_dir}")

if __name__ == "__main__":
    main()
