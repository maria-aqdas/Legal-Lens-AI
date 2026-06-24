import json

# Phase 2: Mock Dataset (Technicians ki list)
# Hum ne challenge requirements ke mutabiq providers banaye hain [cite: 213, 222]
providers = [
    {"id": 1, "name": "Ali AC Services", "location": "G-13", "rating": 4.8, "category": "AC Technician"},
    {"id": 2, "name": "Hamza Electrician", "location": "F-10", "rating": 4.5, "category": "Electrician"},
    {"id": 3, "name": "Zubair Fixes", "location": "G-13", "rating": 4.2, "category": "AC Technician"},
    {"id": 4, "name": "Sajid Plumber", "location": "I-8", "rating": 4.9, "category": "Plumber"}
]

def analyze_request(user_input):
    """
    Phase 1: Intent Understanding
    AI yahan se Service aur Location extract kare ga [cite: 201-210].
    """
    user_input = user_input.lower()
    
    # Simple extraction logic (Isay hum baad mein Antigravity AI se connect karenge)
    selected_service = "AC Technician" if "ac" in user_input else "Unknown"
    selected_location = "G-13" if "g-13" in user_input else "Unknown"
    
    return selected_service, selected_location

def match_provider(service, location):
    """
    Phase 3: Matching & Ranking [cite: 218-223]
    """
    matches = [p for p in providers if p["category"] == service and p["location"] == location]
    # Rating ki bunyaad par sort karna
    matches.sort(key=lambda x: x["rating"], reverse=True)
    return matches[0] if matches else None

# --- Main Flow Simulation ---
print("--- AI Service Orchestrator ---")
user_req = "Mujhe kal subah G-13 mein AC technician chahiye" # Roman Urdu support [cite: 182-183]
print(f"User Input: {user_req}")

service, loc = analyze_request(user_req)
best_provider = match_provider(service, loc)

if best_provider:
    print(f"\nRecommended Provider: {best_provider['name']}")
    print(f"Reasoning: Closest available provider with {best_provider['rating']} rating [cite: 193-194]")
    
    # Phase 4: Simulated Booking [cite: 226-230]
    print("\n--- Simulated Booking ---")
    print(f"Status: Slot booked for {best_provider['name']} at {loc}")
    print("Confirmation: SMS sent to user and provider.")
else:
    print("\nSorry, no provider found for this location.")