count = 0
for i in range(1, 20):
    if i % 3 == 0 and i % 5 == 0:
        count += 1
        continue
    if i % 3 == 0 or i % 5 == 0:
        count += 2
print(count)