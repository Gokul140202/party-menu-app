// src/App.js
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom"; // ✅ Added
import dishes from "./data/mockDishes";
import DishCard from "./components/DishCard";
import IngredientDetail from "./components/IngredientDetail"; // ✅ Added
import "./App.css";

function App() {
  const [selectedMeal, setSelectedMeal] = useState("MAIN COURSE");
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // filter dishes by selected category and search
  const filteredDishes = dishes.filter(
    (d) =>
      d.mealType === selectedMeal &&
      d.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // toggle add/remove dish
  const toggleDish = (dishId) => {
    if (selectedDishes.includes(dishId)) {
      setSelectedDishes(selectedDishes.filter((id) => id !== dishId));
    } else {
      setSelectedDishes([...selectedDishes, dishId]);
    }
  };

  const handleContinue = () => {
    if (selectedDishes.length === 0) {
      alert("Please select at least one dish to continue!");
      return;
    }
    alert(`You selected ${selectedDishes.length} dish(es). Continue to next step...`);
  };

  return (
    <div className="app-container">
      <Routes>
        {/* ✅ Home Page */}
        <Route
          path="/"
          element={
            <>
              {/* Search Bar */}
              <div className="search-bar">
                <input
                  type="text"
                  placeholder="Search dish for your party..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Category Tabs */}
              <div className="tabs">
                {["STARTER", "MAIN COURSE", "DESSERT", "SIDES"].map((tab) => (
                  <button
                    key={tab}
                    className={`tab ${selectedMeal === tab ? "active" : ""}`}
                    onClick={() => setSelectedMeal(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Dish Section */}
              <h3 className="section-title">
                {selectedMeal} ({filteredDishes.length})
              </h3>
              <div className="dish-list">
                {filteredDishes.map((dish) => (
                  <DishCard
                    key={dish.id}
                    dish={dish}
                    isSelected={selectedDishes.includes(dish.id)}
                    onToggle={() => toggleDish(dish.id)}
                  />
                ))}
              </div>

              {/* Bottom Bar */}
              <div className="bottom-bar">
                <span>Total Dish Selected: {selectedDishes.length}</span>
                <button className="continue-btn" onClick={handleContinue}>
                  Continue
                </button>
              </div>
            </>
          }
        />

        {/* ✅ Ingredient Detail Page */}
        <Route path="/dish/:id" element={<IngredientDetail />} />
      </Routes>
    </div>
  );
}

export default App;
