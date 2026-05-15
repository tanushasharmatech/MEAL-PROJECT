import pandas as pd
import json
import os

def analyze():
    csv_path = "data_science/meal_orders.csv"
    if not os.path.exists(csv_path):
        print(f"Error: {csv_path} not found.")
        return

    df = pd.read_csv(csv_path)

    # 1. Popularity by Region
    popularity = df['region'].value_counts().to_dict()
    popularity_list = [{"name": k, "value": v} for k, v in popularity.items()]

    # 2. Average Rating by Region
    avg_rating = df.groupby('region')['rating'].mean().round(2).to_dict()
    rating_list = [{"name": k, "rating": v} for k, v in avg_rating.items()]

    # 3. Calorie Distribution (Bins)
    bins = [300, 400, 500, 600, 700, 800]
    labels = ["300-400", "400-500", "500-600", "600-700", "700-800"]
    df['calorie_range'] = pd.cut(df['calories'], bins=bins, labels=labels)
    cal_dist = df['calorie_range'].value_counts().sort_index().to_dict()
    cal_list = [{"range": k, "count": v} for k, v in cal_dist.items()]

    # 4. Summary Stats
    summary = {
        "total_orders": len(df),
        "avg_calories": round(df['calories'].mean(), 1),
        "avg_rating": round(df['rating'].mean(), 1),
        "most_popular_region": df['region'].mode()[0]
    }

    results = {
        "popularity": popularity_list,
        "ratings": rating_list,
        "calories": cal_list,
        "summary": summary
    }

    with open("data_science/meal_stats.json", "w") as f:
        json.dump(results, f, indent=2)
    
    print("Analysis complete: data_science/meal_stats.json")

if __name__ == "__main__":
    analyze()
