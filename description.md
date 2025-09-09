
---

# Jump Game IX

## Requirements

* For each index in the array, find the biggest number you can reach by following the jump rules.
* A **forward jump** is allowed if you jump to a higher index where the value is smaller.
* A **backward jump** is allowed if you jump to a lower index where the value is bigger.
* You can make multiple jumps to reach the biggest number possible.
* Return an array where each position shows the biggest reachable number starting from that index.

---

## Constraints

* `1 ≤ nums.length ≤ 100,000`
* `1 ≤ nums[i] ≤ 1,000,000,000`
* All numbers are positive integers.

---

## Edge Cases

* **Single element array** → Return that number.
* **No valid jumps** → Just return the current number.
* **Duplicate numbers** → Should still work correctly.
* **Strictly ascending array** → Many indices may eventually reach the last (largest) number.
* **Strictly descending array** → Most positions will just stay where they are.
* **Maximum input size** → Must handle up to 100k elements efficiently.

---

## UI Data Test IDs (in simple English)

* The **input field** for entering the array should use `data-testid="array-input"`.
* The **calculate button** should use `data-testid="calculate-button"`.
* The **result display area** should use `data-testid="result-display"`.
* The **error message box** should use `data-testid="error-message"`.
* The **reset button** should use `data-testid="reset-button"`.

---


