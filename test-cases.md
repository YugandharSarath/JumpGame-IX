# Jump Game IX - Test Cases

Each test case includes:
- **Input**: The integer array
- **Expected Output**: Array of maximum reachable values
- **Explanation**: Brief reasoning for the expected result

---

## Test Case 1: Basic Example
**Input**: `[2, 1, 3]`  
**Expected Output**: `[2, 2, 3]`  
**Explanation**:  
From index 1, you can jump back to index 0 (2 > 1). Other indices cannot reach higher values.

---

## Test Case 2: Complex Chain Jumps
**Input**: `[2, 3, 1]`  
**Expected Output**: `[3, 3, 3]`  
**Explanation**:  
Index 0 can jump forward to 2 (1 < 2), then back to 1 (3 > 1) to reach 3.  
Index 1 already has 3.  
Index 2 can jump back to 1 (3 > 1) to reach 3.

---

## Test Case 3: Single Element
**Input**: `[5]`  
**Expected Output**: `[5]`  
**Explanation**:  
Only one element, no jumps possible.

---

## Test Case 4: Ascending Sequence
**Input**: `[1, 2, 3, 4, 5]`  
**Expected Output**: `[5, 5, 5, 5, 5]`  
**Explanation**:  
Backward jumps allow each index to eventually reach value 5.

---

## Test Case 5: Descending Sequence
**Input**: `[5, 4, 3, 2, 1]`  
**Expected Output**: `[5, 4, 3, 2, 1]`  
**Explanation**:  
Forward jumps go only to smaller values, so no index improves its maximum.

---

## Test Case 6: Two Elements - Ascending
**Input**: `[1, 2]`  
**Expected Output**: `[1, 2]`  
**Explanation**:  
No valid forward or backward jumps improve the value.

---

## Test Case 7: Two Elements - Descending
**Input**: `[2, 1]`  
**Expected Output**: `[2, 2]`  
**Explanation**:  
Index 1 can jump back to index 0 (2 > 1) to reach value 2.

---

## Test Case 8: All Equal Values
**Input**: `[3, 3, 3, 3]`  
**Expected Output**: `[3, 3, 3, 3]`  
**Explanation**:  
No jumps possible because all values are equal.
