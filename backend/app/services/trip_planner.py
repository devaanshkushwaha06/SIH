# app/services/trip_planner.py
CARBON_VALUES = {"bus": 2.5, "train": 1.8, "car": 4.2}
POINT_VALUES = {"bus": 50, "train": 60, "car": 30, "homestay": 100, "eco-lodge": 80}

def compute_trip_points(transport: str, accommodation: str) -> tuple[int, float]:
    carbon = float(CARBON_VALUES.get(transport, 0.0))
    points = int(POINT_VALUES.get(transport, 0) + POINT_VALUES.get(accommodation, 0))
    return points, carbon