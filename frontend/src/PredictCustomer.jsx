import React, { useState } from "react";

function PredictCustomer() {
  const [income, setIncome] = useState("");
  const [score, setScore] = useState("");
  const [cluster, setCluster] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setCluster(null);

    // Simple validation
    if (isNaN(parseFloat(income)) || isNaN(parseFloat(score))) {
      setError("Please enter valid numbers for income and score.");
      setIsLoading(false);
      return;
    }

    const data = {
      AnnualIncome: parseFloat(income),
      SpendingScore: parseFloat(score),
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Server returned error: ${response.status}`);
      }

      const result = await response.json();
      setCluster(result.cluster);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch prediction. Check server connection.");
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to render cluster-specific styling
  const getClusterStyle = (clusterValue) => {
    switch (clusterValue) {
      case 0: return { color: "text-red-500", label: "Careful" };
      case 1: return { color: "text-green-500", label: "Standard" };
      case 2: return { color: "text-purple-500", label: "Target" };
      case 3: return { color: "text-yellow-500", label: "Budget" };
      case 4: return { color: "text-blue-500", label: "Sensible" };
      default: return { color: "text-gray-600", label: `Cluster ${clusterValue}` };
    }
  };

  const clusterInfo = cluster !== null ? getClusterStyle(cluster) : null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white shadow-2xl border border-gray-100 rounded-xl p-8 max-w-sm w-full transform transition-all duration-300 hover:shadow-3xl">
        <h2 className="text-3xl font-extrabold text-indigo-700 mb-8 text-center tracking-tight">
          Customer Segmentation Predictor 🛍️
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Annual Income Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="income">Annual Income (k$) / Year</label>
            <input
              id="income"
              type="number"
              placeholder="e.g., 60.5"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
            />
          </div>
          
          {/* Spending Score Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="score">Spending Score (1-100)</label>
            <input
              id="score"
              type="number"
              placeholder="e.g., 75"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
            />
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-xl font-semibold text-lg transition-all duration-300 
              ${isLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg'}`}
          >
            {isLoading ? 'Predicting...' : 'Get Cluster'}
          </button>
        </form>

        {/* Error Feedback */}
        {error && (
            <div className="mt-6 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center font-medium">
                ⚠️ {error}
            </div>
        )}

        {/* Result Display */}
        {cluster !== null && (
          <div className="mt-6 text-center">
            <p className="text-md font-medium text-gray-600 mb-1">
              Customer Belongs to:
            </p>
            <div className={`p-4 rounded-lg shadow-inner ${clusterInfo.color} bg-indigo-50`}>
                <span className="text-3xl font-extrabold tracking-wide">
                    {clusterInfo.label}
                </span>
                <p className="text-sm mt-1 text-gray-500">
                    (Cluster ID: {cluster})
                </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PredictCustomer;