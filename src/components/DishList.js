import React from "react";
import DishCard from "./DishCard";

export default function DishList({ dishes, selectedDishes, onAdd, onRemove }) {
  if (!dishes.length) return <p className="no-results">No dishes found.</p>;

  return (
    <div className="dish-list">
      {dishes.map((d) => (
        <DishCard
          key={d.id}
          dish={d}
          isSelected={selectedDishes.includes(d.id)}
          onAdd={onAdd}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
