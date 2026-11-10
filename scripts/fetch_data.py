#!/usr/bin/env python3
"""
Time Travel Investing Simulator
Script de téléchargement des données historiques

Usage:
    python fetch_data.py              # Télécharge tous les actifs
    python fetch_data.py --test       # Teste avec 5 actifs seulement
    python fetch_data.py --tickers AAPL,MSFT,SPY   # Actifs spécifiques

Requirements:
    pip install yfinance pandas
"""

import os
import sys
import json
import time
import argparse
from pathlib import Path

try:
    import yfinance as yf
    import pandas as pd
except ImportError:
    print("❌ Modules manquants. Installez avec: pip install yfinance pandas")
    sys.exit(1)


# ════════════════════════════════════════
# Configuration
# ════════════════════════════════════════

START_DATE = "2010-01-01"
END_DATE = "2024-12-31"
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "data" / "stocks"
MANIFEST_PATH = Path(__file__).parent.parent / "public" / "data" / "index.json"
SLEEP_BETWEEN = 0.5  # secondes entre chaque requête

# Liste complète des 100 actifs
ALL_TICKERS = [
    # ── Actions US (40) ──────────────────────────────────
    "AAPL", "MSFT", "GOOGL", "AMZN", "TSLA", "META", "NVDA",
    "JPM", "JNJ", "V", "WMT", "PG", "HD", "MA", "BAC",
    "ABBV", "MRK", "LLY", "AVGO", "COST", "TMO", "ORCL",
    "CVX", "NFLX", "AMD", "CRM", "ADBE", "DIS", "INTC",
    "PYPL", "SBUX", "T", "GM", "F", "GE", "BA", "CAT",
    "XOM", "BRK-B", "UNH",

    # ── Actions Européennes (20) ─────────────────────────
    "ASML", "MC.PA", "TTE.PA", "SAP", "NESN.SW",
    "HSBC", "BP", "AIR.PA", "BNP.PA", "VOW3.DE",
    "SIE.DE", "ALV.DE", "OR.PA", "BN.PA", "SAN.PA",
    "CS.PA", "KER.PA", "RMS.PA", "AXA.PA", "STLAM.MI",

    # ── Indices / ETFs (15) ──────────────────────────────
    "SPY", "QQQ", "DIA", "IWM", "VT",
    "EWG", "EWQ", "EWJ", "EWZ",
    "GLD", "SLV", "USO", "TLT", "VNQ", "ARKK",

    # ── Crypto (10) ─────────────────────────────────────
    "BTC-USD", "ETH-USD", "BNB-USD", "XRP-USD", "SOL-USD",
    "ADA-USD", "DOGE-USD", "AVAX-USD", "DOT-USD", "MATIC-USD",

    # ── Matières Premières (10) ──────────────────────────
    "GC=F", "SI=F", "CL=F", "NG=F", "ZC=F",
    "ZW=F", "KC=F", "CC=F", "HG=F", "PL=F",

    # ── Actions Asiatiques (5) ───────────────────────────
    "BABA", "JD", "NIO", "TSM", "9988.HK",
]


# ════════════════════════════════════════
# Fetch function
# ════════════════════════════════════════

def fetch_ticker(symbol: str, start: str, end: str) -> list[dict] | None:
    """Télécharge les données OHLCV pour un symbole."""
    try:
        ticker = yf.Ticker(symbol)
        df = ticker.history(start=start, end=end, auto_adjust=True)

        if df.empty:
            print(f"   ⚠️  Aucune donnée pour {symbol}")
            return None

        records = []
        for date, row in df.iterrows():
            # Skip rows with NaN
            if pd.isna(row["Close"]) or pd.isna(row["Open"]):
                continue

            records.append({
                "d": date.strftime("%Y-%m-%d"),
                "o": round(float(row["Open"]), 4),
                "h": round(float(row["High"]), 4),
                "l": round(float(row["Low"]), 4),
                "c": round(float(row["Close"]), 4),
                "v": int(row["Volume"]) if not pd.isna(row["Volume"]) else 0,
            })

        return records if records else None

    except Exception as e:
        print(f"   ❌ Erreur {symbol}: {e}")
        return None


def save_ticker(symbol: str, records: list[dict]) -> None:
    """Sauvegarde les données JSON d'un actif."""
    # Sanitize filename (replace special chars)
    safe_symbol = symbol.replace("=", "_").replace("/", "_")
    filepath = OUTPUT_DIR / f"{safe_symbol}.json"

    with open(filepath, "w", encoding="utf-8") as f:
        # Compact JSON (no whitespace)
        json.dump(records, f, separators=(",", ":"))


# ════════════════════════════════════════
# Main
# ════════════════════════════════════════

def main():
    parser = argparse.ArgumentParser(description="Télécharge les données historiques des actifs")
    parser.add_argument("--test", action="store_true", help="Mode test (5 actifs seulement)")
    parser.add_argument("--tickers", type=str, help="Actifs spécifiques (séparés par virgule)")
    parser.add_argument("--start", type=str, default=START_DATE, help="Date de début (YYYY-MM-DD)")
    parser.add_argument("--end", type=str, default=END_DATE, help="Date de fin (YYYY-MM-DD)")
    args = parser.parse_args()

    # Determine tickers to fetch
    if args.tickers:
        tickers = [t.strip() for t in args.tickers.split(",")]
    elif args.test:
        tickers = ["AAPL", "MSFT", "SPY", "BTC-USD", "GC=F"]
    else:
        tickers = ALL_TICKERS

    # Create output directory
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    print(f"\n🚀 Time Travel Investing — Téléchargement des données")
    print(f"   Période  : {args.start} → {args.end}")
    print(f"   Actifs   : {len(tickers)}")
    print(f"   Sortie   : {OUTPUT_DIR}\n")
    print("─" * 60)

    manifest = []
    success = 0
    failed = []

    for idx, symbol in enumerate(tickers, 1):
        print(f"[{idx:3d}/{len(tickers)}] ⬇  {symbol:<15}", end=" ", flush=True)

        records = fetch_ticker(symbol, args.start, args.end)

        if records:
            save_ticker(symbol, records)
            size_kb = (OUTPUT_DIR / f"{symbol.replace('=', '_').replace('/', '_')}.json").stat().st_size / 1024

            manifest.append({
                "symbol": symbol,
                "count": len(records),
                "start": records[0]["d"],
                "end": records[-1]["d"],
                "latestClose": records[-1]["c"],
                "sizeKb": round(size_kb, 1),
            })

            print(f"✅ {len(records):,} pts · {size_kb:.1f} KB")
            success += 1
        else:
            failed.append(symbol)
            print(f"❌ Échec")

        # Rate limiting
        if idx < len(tickers):
            time.sleep(SLEEP_BETWEEN)

    # Save manifest
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    # Summary
    print("\n" + "═" * 60)
    print(f"✅ Succès    : {success}/{len(tickers)} actifs")
    print(f"❌ Échecs    : {len(failed)}")
    if failed:
        print(f"   Actifs en échec: {', '.join(failed)}")
    total_mb = sum(m["sizeKb"] for m in manifest) / 1024
    print(f"📦 Taille totale : {total_mb:.1f} MB ({total_mb * 0.3:.1f} MB gzippé estimé)")
    print(f"📋 Manifeste     : {MANIFEST_PATH}")
    print("\n💡 Relancez avec --tickers {SYMBOL} pour réessayer les échecs.")
    print("🚀 Prêt ! Lancez 'npm run dev' pour démarrer l'application.\n")


if __name__ == "__main__":
    main()
