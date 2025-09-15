// src/components/DishCard.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./DishCard.css";

function DishCard({ dish, isSelected, onToggle }) {
  const navigate = useNavigate();

  return (
    <div className="dish-card">
      <img src={dish.image} alt={dish.name} className="dish-image" />

      <div className="dish-info">
        <h4 className="dish-name">{dish.name}</h4>
        <p className="dish-desc">{dish.description}</p>

        <div className="dish-actions">
          <button className="add-btn" onClick={onToggle}>
            {isSelected ? "Remove" : "Add"}
          </button>
          <button
            className="ingredient-btn"
            onClick={() => navigate(`/dish/${dish.id}`)}
          >
            Ingredients
          </button>
        </div>
      </div>
    </div>
  );
}

export default DishCard;
