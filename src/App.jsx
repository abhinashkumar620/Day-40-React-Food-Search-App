import React, { useEffect, useState } from "react";

const App = () => {
  const [meals, setMeals] = useState([]);
  const [area, setArea] = useState("Indian");
  const [search, setSearch] = useState("");

  const handleAreaChange = (newArea) => {
    setArea(newArea);
    setSearch(""); 
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    const dataApi = async () => {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );
      const data = await api.json();
      setMeals(data.meals || []);
    };

    dataApi();
  }, [area]);

  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-900 min-h-screen py-6">
      <div className="w-[95%] max-w-[1400px] mx-auto">
        {/* Navbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sticky top-0 bg-gray-100 z-50 p-4 rounded-md shadow">
          <h2 className="font-bold text-xl sm:text-2xl text-gray-900">Food Searching</h2>

          {/* Buttons and input wrapper */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
            {/* Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3 flex-1 sm:flex-none">
              {["Indian", "Canadian", "American"].map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleAreaChange(btn)}
                  className={`px-4 py-2 rounded-lg font-semibold transition w-full sm:w-auto
            ${area === btn
                      ? "bg-pink-500 text-white"
                      : "bg-gray-200 text-gray-800 hover:bg-pink-400 hover:text-white"
                    }`}
                >
                  {btn}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search meal by name..."
              className="w-full sm:w-64 p-3 border border-gray-300 rounded-lg shadow focus:outline-none focus:ring focus:ring-pink-300"
            />
          </div>
        </div>

        {/* Meals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMeals.length > 0 ? (
            filteredMeals.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
              >
                <img
                  src={item.strMealThumb}
                  alt={item.strMeal}
                  className="w-full h-48 object-cover"
                />
                <h2 className="text-lg font-semibold text-center py-3 px-2">
                  {item.strMeal}
                </h2>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No meals found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
