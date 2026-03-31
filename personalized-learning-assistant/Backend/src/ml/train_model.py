import pandas as pd
from sklearn.tree import DecisionTreeClassifier
import joblib

# Load dataset
data = pd.read_csv("skill_dataset.csv")

X = data[["percentage"]]
y = data["level"]

# Train model
model = DecisionTreeClassifier()

model.fit(X, y)

# Save model
joblib.dump(model, "skill_model.pkl")

print("Model trained and saved")