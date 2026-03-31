import sys
import joblib

percentage = float(sys.argv[1])

model = joblib.load("skill_model.pkl")

prediction = model.predict([[percentage]])

print(prediction[0])