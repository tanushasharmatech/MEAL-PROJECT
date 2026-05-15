import pandas as pd
import json
import os

def analyze_sentiment():
    csv_path = "data_science/feedback.csv"
    if not os.path.exists(csv_path):
        print(f"Error: {csv_path} not found.")
        return

    df = pd.read_csv(csv_path)

    # Simple Lexicon-based Sentiment Analysis
    pos_keywords = ["delicious", "excellent", "amazing", "great", "loved", "perfectly", "best", "good", "fresh", "helpful"]
    neg_keywords = ["disappointed", "late", "cold", "spicy", "small", "salty", "upset", "bland", "worst", "terrible"]

    # Keyword detection for issues
    issues_map = {
        "Too Spicy": ["spicy", "fire", "hot"],
        "Late Delivery": ["late", "delayed", "hour"],
        "Cold Food": ["cold", "frozen"],
        "Small Portions": ["small", "portion", "less"],
        "Too Salty": ["salty", "salt"]
    }

    sentiments = []
    detected_issues = {issue: 0 for issue in issues_map}

    for content in df['content']:
        lower_content = content.lower()
        
        # Sentiment
        pos_score = sum(1 for word in pos_keywords if word in lower_content)
        neg_score = sum(1 for word in neg_keywords if word in lower_content)
        
        if pos_score > neg_score:
            sentiments.append("Positive")
        elif neg_score > pos_score:
            sentiments.append("Negative")
        else:
            sentiments.append("Neutral")
            
        # Issues
        for issue, keywords in issues_map.items():
            if any(kw in lower_content for kw in keywords):
                detected_issues[issue] += 1

    df['sentiment'] = sentiments
    
    sentiment_counts = df['sentiment'].value_counts().to_dict()
    sentiment_list = [{"name": k, "value": v} for k, v in sentiment_counts.items()]
    
    issues_list = [{"name": k, "value": v} for k, v in detected_issues.items()]

    results = {
        "sentiment": sentiment_list,
        "issues": issues_list,
        "recent_feedback": df.tail(5)[['content', 'sentiment']].to_dict('records')
    }

    with open("data_science/feedback_stats.json", "w") as f:
        json.dump(results, f, indent=2)
    
    print("Feedback analysis complete: data_science/feedback_stats.json")

if __name__ == "__main__":
    analyze_sentiment()
