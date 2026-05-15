import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta

# List of regions/cuisines from the project
regions = [
    "Rajasthani", "Gujarati", "South Indian", "Bengali", 
    "Punjabi", "Maharashtrian", "Kashmiri", "Goan", 
    "Assamese", "Tamil", "Kerala"
]

# List of mock reviews for sentiment analysis
mock_reviews = [
    "The food was delicious and arrived on time! Love the Rajasthani Thali.",
    "Excellent service, the South Indian meals are authentic.",
    "Very disappointed. The delivery was late and the food was cold.",
    "The meal was way too spicy for me. I couldn't finish it.",
    "Portions are quite small for the price. Not satisfied.",
    "Amazing taste, definitely ordering again!",
    "The food was too salty. Ruined the experience.",
    "Late delivery again. Third time this week.",
    "The packaging was great and the food was fresh.",
    "Authentic taste but slightly expensive. Good overall.",
    "Too spicy! My mouth is on fire.",
    "The delivery person was very polite, but the food was cold.",
    "Loved the variety in the Bengali platter.",
    "The salt was a bit much, but the flavors were good.",
    "Delivery took over an hour. Very hungry and upset.",
    "Great healthy options. The calorie count is helpful.",
    "The food is bland, needs more spices.",
    "Perfectly balanced flavors. My favorite lunch subscription.",
    "The portion size has decreased recently. Disappointed.",
    "Best Indian food in the city! Keep it up."
]

def generate_data(num_orders=500):
    data = []
    start_date = datetime.now() - timedelta(days=60)
    
    for i in range(num_orders):
        order_date = start_date + timedelta(days=random.randint(0, 60))
        region = random.choice(regions)
        # Random weightage for certain regions to show trends
        if region in ["Rajasthani", "South Indian", "Punjabi"]:
            if random.random() > 0.3:
                region = random.choice(["Rajasthani", "South Indian", "Punjabi"])
        
        calories = random.randint(300, 800)
        rating = round(random.uniform(3.5, 5.0), 1)
        price = random.randint(150, 450)
        
        data.append({
            "order_id": i + 1,
            "date": order_date.strftime("%Y-%m-%d"),
            "region": region,
            "calories": calories,
            "rating": rating,
            "price": price
        })
        
    df = pd.DataFrame(data)
    df.to_csv("data_science/meal_orders.csv", index=False)
    print("Mock data generated: data_science/meal_orders.csv")

    # Generate Feedback Data
    feedback_data = []
    for i in range(100):
        review = random.choice(mock_reviews)
        feedback_data.append({
            "review_id": i + 1,
            "content": review,
            "date": (datetime.now() - timedelta(days=random.randint(0, 30))).strftime("%Y-%m-%d")
        })
    
    f_df = pd.DataFrame(feedback_data)
    f_df.to_csv("data_science/feedback.csv", index=False)
    print("Mock feedback generated: data_science/feedback.csv")

if __name__ == "__main__":
    generate_data()
