# scripts/seed_mock_db.py
import sys
import os

# Ensure the backend directory is in the path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

def run_seed():
    print("MOCK DATA SEED SCRIPT")
    print("=====================")
    print("In the [READY — MOCK] phase, the database is fully in-memory.")
    print("Data is served directly from the python dictionaries in `app/mock/`.")
    print("There is no need to run a seed script to populate PostgreSQL yet.")
    print("Once Agent 4 (DB) is initialized, this script will be updated to insert rows into a real database.")
    print("\nIf you want to modify seed data, edit the Python files directly in `app/mock/`.")
    print("\nSuccess! (Nothing to do).")

if __name__ == "__main__":
    run_seed()
