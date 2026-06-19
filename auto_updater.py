import json
import os
from datetime import datetime

DATA_FILE = "data.json"

def fetch_latest_data():
    # In a real-world scenario, this would hit an API (e.g., FIFA, SportsRadar)
    # For this simulation, we'll read the existing data, and just update a timestamp 
    # or simulate adding a 2026 entry if conditions are met.
    
    if not os.path.exists(DATA_FILE):
        print(f"{DATA_FILE} not found.")
        return

    with open(DATA_FILE, 'r') as f:
        data = json.load(f)

    # Simulation: Just add an "updated_at" timestamp
    data["updated_at"] = datetime.utcnow().isoformat() + "Z"

    # Save back
    with open(DATA_FILE, 'w') as f:
        json.dump(data, f, indent=2)
    
    print("Data updated successfully.")

if __name__ == "__main__":
    fetch_latest_data()
