import pandas as pd
import random

data = []

for i in range(500):

    score = random.randint(0,5)
    total = 5
    percentage = (score/total)*100

    if score <= 2:
        level = "Beginner"
    elif score == 3:
        level = "Intermediate"
    else:
        level = "Advanced"

    data.append([score,total,percentage,level])

df = pd.DataFrame(data, columns=["score","total","percentage","level"])

df.to_csv("skill_dataset.csv", index=False)

print("Dataset generated successfully")