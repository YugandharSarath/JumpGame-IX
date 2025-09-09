import React, { useState, useEffect } from "react";

const JumpGameIX = () => {
  const [inputArray, setInputArray] = useState("2,1,3");
  const [result, setResult] = useState([]);
  const [error, setError] = useState("");
  const [visualization, setVisualization] = useState([]);
  const [loading, setLoading] = useState(false);

  const maxValuesAfterJumpsOptimized = (nums) => {
    const n = nums.length;
    const result = new Array(n).fill(0);

    for (let i = 0; i < n; i++) {
      const visited = new Set();
      const queue = [i];
      let maxValue = nums[i];

      while (queue.length > 0) {
        const curr = queue.shift();
        if (visited.has(curr)) continue;
        visited.add(curr);

        maxValue = Math.max(maxValue, nums[curr]);

        for (let j = 0; j < n; j++) {
          if (j === curr || visited.has(j)) continue;
          if ((j > curr && nums[j] < nums[curr]) || (j < curr && nums[j] > nums[curr])) {
            queue.push(j);
          }
        }
      }

      result[i] = maxValue;
    }
    return result;
  };

  const generateVisualization = (nums, results) => {
    return nums.map((value, index) => ({
      index,
      value,
      maxReachable: results[index],
      improvement: results[index] > value,
    }));
  };

  const handleCalculate = () => {
    setError("");
    setLoading(true);

    try {
      const nums = inputArray
        .split(",")
        .map((str) => str.trim())
        .filter((str) => str !== "")
        .map((str) => {
          const num = parseInt(str, 10);
          if (isNaN(num)) throw new Error("Invalid number");
          if (num < 1 || num > 1_000_000_000)
            throw new Error("Invalid number");
          return num;
        });

      if (nums.length === 0) throw new Error("Please provide at least one number.");
      if (nums.length > 100000) throw new Error("Array length cannot exceed 10^5 elements.");

      const jumpResult = maxValuesAfterJumpsOptimized(nums);
      setResult(jumpResult);
      setVisualization(generateVisualization(nums, jumpResult));
    } catch (err) {
      setError(err.message);
      setResult([]);
      setVisualization([]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInputArray("2,1,3");
    setResult([]);
    setError("");
    setVisualization([]);
  };

  const loadExample = (example) => {
    const examples = {
      1: "2,1,3",
      2: "2,3,1",
      3: "5,4,3,2,1",
      4: "1,2,3,4,5",
    };
    setInputArray(examples[example]);
  };

  return (
    <div className="jump-game-ix">
      {}
      <div className="input-section">
        <label htmlFor="array-input" className="input-label">
          Enter array (comma-separated integers):
        </label>
        <div className="input-group">
          <input
            id="array-input"
            data-testid="array-input"
            type="text"
            value={inputArray}
            onChange={(e) => setInputArray(e.target.value)}
            placeholder="e.g., 2,1,3"
            className="array-input"
          />
          <button
            onClick={handleCalculate}
            disabled={loading}
            data-testid="calculate-button"
            className="calculate-button"
          >
            {loading ? "Calculating..." : "Calculate"}
          </button>
        </div>

        <div className="example-buttons">
          <span className="example-label">Quick Examples:</span>
          <button onClick={() => loadExample(1)} className="example-btn">
            Example 1: [2,1,3]
          </button>
          <button onClick={() => loadExample(2)} className="example-btn">
            Example 2: [2,3,1]
          </button>
          <button onClick={() => loadExample(3)} className="example-btn">
            Descending: [5,4,3,2,1]
          </button>
          <button onClick={() => loadExample(4)} className="example-btn">
            Ascending: [1,2,3,4,5]
          </button>
        </div>
      </div>

      {}
      {error && (
        <div className="error-message" data-testid="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}

      {}
      {result.length > 0 && (
        <div className="result-section">
          <h3>Result</h3>
          <div className="result-display" data-testid="result-display">
            Result: [{result.join(", ")}]
          </div>

          {visualization.length > 0 && (
            <div className="visualization" data-testid="visualization-container">
              <h4>Visualization</h4>
              <ul className="vis-container">
                {visualization.map((item, idx) => (
                  <li key={idx} className={`vis-item ${item.improvement ? "improved" : "same"}`}>
                    <div className="index">i={item.index}</div>
                    <div className="original">nums[{item.index}] = {item.value}</div>
                    <div className="arrow">↓</div>
                    <div className="max-reachable">max = {item.maxReachable}</div>
                    {item.improvement && (
                      <div className="improvement-badge">
                        +{item.maxReachable - item.value}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {}
      <div className="algorithm-info">
        <h3>Algorithm Rules</h3>
        <ul>
          <li>
            <strong>Forward Jump:</strong> Jump to index j where j &gt; i only if nums[j] &lt;
            nums[i]
          </li>
          <li>
            <strong>Backward Jump:</strong> Jump to index j where j &lt; i only if nums[j] &gt;
            nums[i]
          </li>
          <li>
            <strong>Goal:</strong> Find the maximum value reachable from each starting position
          </li>
        </ul>
      </div>

      <button onClick={handleReset} className="reset-button" data-testid="reset-button">
        Reset
      </button>
    </div>
  );
};

export default JumpGameIX;