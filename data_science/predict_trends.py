import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
import json
from datetime import datetime, timedelta

def predict():
    csv_path = "data_science/meal_orders.csv"
    if not os.path.exists(csv_path):
        import generate_mock_data
        generate_mock_data.generate_data()
    
    df = pd.read_csv(csv_path)
    df['date'] = pd.to_datetime(df['date'])
    
    # Aggregate orders by date
    daily_orders = df.groupby('date').size().reset_index(name='order_count')
    
    # Convert dates to ordinal for regression
    daily_orders['date_ordinal'] = daily_orders['date'].map(datetime.toordinal)
    
    X = daily_orders['date_ordinal'].values.reshape(-1, 1)
    y = daily_orders['order_count'].values
    
    model = LinearRegression()
    model.fit(X, y)
    
    # Predict for next 7 days
    last_date = daily_orders['date'].max()
    future_dates = [last_date + timedelta(days=i) for i in range(1, 8)]
    future_ordinals = np.array([d.toordinal() for d in future_dates]).reshape(-1, 1)
    predictions = model.predict(future_ordinals)
    
    prediction_list = [
        {"date": d.strftime("%Y-%m-%d"), "predicted_orders": round(p, 1)}
        for d, p in zip(future_dates, predictions)
    ]
    
    # Save predictions
    with open("data_science/predictions.json", "w") as f:
        json.dump(prediction_list, f, indent=2)
    
    print("Predictions complete: data_science/predictions.json")

if __name__ == "__main__":
    import os
    predict()
