import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

data = pd.read_csv("response_times.csv")
print(data)
observed = data.loc[data["time_seconds"].notna()]
times = observed["time_seconds"].to_numpy()
total = len(data)
count = len(times)
missing = total - count

mean = np.mean(times)
median = np.median(times)
variance = np.var(times, ddof=1)
sd = np.std(times, ddof=1)

print("Total rows:", total)
print("Observed times:", count)
print("Missing times:", missing)
print("Mean seconds:", mean)
print("Median seconds:", median)
print("Sample variance, seconds squared:", variance)
print("Sample SD seconds:", sd)

plt.scatter(observed["person"], times)
plt.xlabel("Synthetic person")
plt.ylabel("Response time (seconds)")
plt.tight_layout()
plt.savefig("response_times_python.png", dpi=150)
plt.show()
