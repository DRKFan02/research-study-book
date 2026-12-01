data <- read.csv("response_times.csv")
print(data)
observed <- data[!is.na(data$time_seconds), ]
times <- observed$time_seconds
total <- nrow(data)
count <- length(times)
missing <- total - count

mean_time <- mean(times)
median_time <- median(times)
variance <- var(times)
sd_time <- sd(times)

print(paste("Total rows:", total))
print(paste("Observed times:", count))
print(paste("Missing times:", missing))
print(paste("Mean seconds:", mean_time))
print(paste("Median seconds:", median_time))
print(paste("Sample variance, seconds squared:", variance))
print(paste("Sample SD seconds:", sd_time))

png("response_times_r.png", width = 900, height = 600)
plot(seq_along(times), times, xaxt = "n",
     xlab = "Synthetic person", ylab = "Response time (seconds)",
     pch = 19)
axis(1, at = seq_along(times), labels = observed$person)
dev.off()
