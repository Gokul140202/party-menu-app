import React from 'react';


const MEAL_CATEGORIES = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];


export default function Filters({
activeCategory,
onCategoryChange,
searchTerm,
onSearchChange,
vegFilter,
nonVegFilter,
onVegToggle,
onNonVegToggle,
countsByCategory,
}) {
return (
<div className="filters">
<div className="tabs">
{MEAL_CATEGORIES.map(cat => (
<button
key={cat}
className={`tab ${activeCategory === cat ? 'active' : ''}`}
onClick={() => onCategoryChange(cat)}
>
{cat}
<span className="count">({countsByCategory[cat] || 0})</span>
</button>
))}
</div>


<div className="controls">
<input
className="search"
placeholder={`Search in ${activeCategory}`}
value={searchTerm}
onChange={e => onSearchChange(e.target.value)}
/>


<div className="toggles">
<label>
<input type="checkbox" checked={vegFilter} onChange={onVegToggle} /> Veg
</label>
<label>
<input type="checkbox" checked={nonVegFilter} onChange={onNonVegToggle} /> Non-Veg
</label>
</div>
</div>
</div>
);
}