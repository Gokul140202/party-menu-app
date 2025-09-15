// src/components/IngredientDetail.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import dishes from "../data/mockDishes";
import "./IngredientDetail.css";

function IngredientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const dish = Array.isArray(dishes)
    ? dishes.find((d) => d.id === parseInt(id))
    : null;

  if (!dish) {
    return (
      <div className="ingredient-detail">
        <h2>Dish not found</h2>
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
    );
  }

  return (
    <div className="ingredient-detail">
      {/* Header card */}
      <div className="ingredient-card">
        <div className="ingredient-header">
          <div className="ingredient-info">
            <h2 className="ingredient-name">{dish.name}</h2>
            <p className="ingredient-desc">{dish.description}</p>
          </div>
          <img src={dish.image} alt={dish.name} className="ingredient-image" />
        </div>
      </div>

      {/* Ingredients List */}
      <div className="ingredient-list">
        <h3>Ingredients for {dish.serves || "2 people"}</h3>
        {dish.ingredients && dish.ingredients.length > 0 ? (
          <div className="ingredient-table">
            {dish.ingredients.map((ing, index) => (
              <div className="ingredient-row" key={index}>
                <span className="ingredient-left">{ing.name}</span>
                <span className="ingredient-right">{ing.quantity}</span>
              </div>
            ))}
          </div>
        ) : (
          <p>No ingredients listed.</p>
        )}
      </div>

      {/* Back button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
    </div>
  );
}

export default IngredientDetail;
