const dishes = [
  {
    id: 1,
    mealType: "STARTER",
    type: "VEG",
    name: "Paneer Tikka",
    description: "Spicy paneer cubes grilled to perfection.",
    image: "/images/kadai-paneer.png",
    category: {
      id: 1,
      name: "North Indian",
      image:
        "/images/kadai-paneer.png",
    },
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Yogurt", quantity: "2 tbsp" },
      { name: "Spices", quantity: "1 tsp" },
    ],
  },
  {
    id: 2,
    mealType: "STARTER",
    type: "NON-VEG",
    name: "Chicken 65",
    description: "Crispy fried chicken with spicy seasoning.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/south_indian.png",
    category: {
      id: 2,
      name: "South Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/south_indian.png",
    },
    ingredients: [
      { name: "Chicken", quantity: "250g" },
      { name: "Curry Leaves", quantity: "5–6" },
      { name: "Red Chili", quantity: "2 tsp" },
    ],
  },
  {
    id: 3,
    mealType: "STARTER",
    type: "VEG",
    name: "Veg Spring Roll",
    description: "Crispy rolls stuffed with fresh vegetables.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    category: {
      id: 3,
      name: "Asian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/asian.png",
    },
    ingredients: [
      { name: "Spring Roll Sheets", quantity: "5 pcs" },
      { name: "Cabbage", quantity: "1/2 cup" },
      { name: "Carrot", quantity: "1/4 cup" },
    ],
  },
  {
    id: 4,
    mealType: "STARTER",
    type: "VEG",
    name: "Hara Bhara Kabab",
    description: "Spinach and peas kabab served with chutney.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/hara_bhara_kabab.png",
    category: {
      id: 1,
      name: "North Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
    ingredients: [
      { name: "Spinach", quantity: "1 cup" },
      { name: "Green Peas", quantity: "1/2 cup" },
      { name: "Potato", quantity: "1 medium" },
    ],
  },
  {
    id: 5,
    mealType: "STARTER",
    type: "NON-VEG",
    name: "Fish Amritsari",
    description: "Fried fish marinated in spices from Amritsar.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    category: {
      id: 4,
      name: "Punjabi",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
    ingredients: [
      { name: "Fish Fillet", quantity: "200g" },
      { name: "Gram Flour", quantity: "3 tbsp" },
      { name: "Ajwain", quantity: "1 tsp" },
    ],
  },

  // ===== MAIN COURSE =====
  {
    id: 6,
    mealType: "MAIN COURSE",
    type: "VEG",
    name: "Kadhai Paneer",
    description: "Paneer cubes in spicy onion gravy.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    category: {
      id: 1,
      name: "North Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Capsicum", quantity: "1/2 cup" },
      { name: "Onion", quantity: "1 large" },
    ],
  },
  {
    id: 7,
    mealType: "MAIN COURSE",
    type: "VEG",
    name: "Dal Makhani",
    description: "Rich and creamy black lentils with butter.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/south_indian.png",
    category: {
      id: 4,
      name: "Punjabi",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/south_indian.png",
    },
    ingredients: [
      { name: "Black Lentils", quantity: "1 cup" },
      { name: "Rajma", quantity: "1/4 cup" },
      { name: "Butter", quantity: "2 tbsp" },
    ],
  },
  {
    id: 8,
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    name: "Butter Chicken",
    description: "Creamy tomato gravy with tender chicken pieces.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    category: {
      id: 4,
      name: "Punjabi",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
    ingredients: [
      { name: "Chicken", quantity: "300g" },
      { name: "Tomato Puree", quantity: "1 cup" },
      { name: "Butter", quantity: "3 tbsp" },
    ],
  },
  {
    id: 9,
    mealType: "MAIN COURSE",
    type: "VEG",
    name: "Veg Biryani",
    description: "Aromatic rice with mixed vegetables and spices.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/south_indian.png",
    category: {
      id: 2,
      name: "South Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/south_indian.png",
    },
    ingredients: [
      { name: "Basmati Rice", quantity: "1 cup" },
      { name: "Mixed Veggies", quantity: "1 cup" },
      { name: "Spices", quantity: "2 tsp" },
    ],
  },
  {
    id: 10,
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    name: "Mutton Rogan Josh",
    description: "Slow-cooked lamb in rich Kashmiri spices.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    category: {
      id: 5,
      name: "Kashmiri",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
    ingredients: [
      { name: "Mutton", quantity: "400g" },
      { name: "Kashmiri Chili", quantity: "2 tsp" },
      { name: "Yogurt", quantity: "3 tbsp" },
    ],
  },

  // ===== DESSERTS =====
  {
    id: 11,
    mealType: "DESSERT",
    type: "VEG",
    name: "Gulab Jamun",
    description: "Soft fried dough balls in sugar syrup.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/gulab_jamun.png",
    category: {
      id: 6,
      name: "Indian Sweets",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/sweets.png",
    },
    ingredients: [
      { name: "Khoya", quantity: "200g" },
      { name: "Sugar Syrup", quantity: "1 cup" },
    ],
  },
  {
    id: 12,
    mealType: "DESSERT",
    type: "VEG",
    name: "Rasmalai",
    description: "Soft cheese balls in sweetened milk.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/rasmalai.png",
    category: {
      id: 6,
      name: "Indian Sweets",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/sweets.png",
    },
    ingredients: [
      { name: "Paneer Balls", quantity: "6 pcs" },
      { name: "Milk", quantity: "500ml" },
    ],
  },
  {
    id: 13,
    mealType: "DESSERT",
    type: "VEG",
    name: "Chocolate Brownie",
    description: "Rich chocolate cake with fudge topping.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/chocolate_brownie.png",
    category: {
      id: 7,
      name: "International Desserts",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/desserts.png",
    },
    ingredients: [
      { name: "Dark Chocolate", quantity: "100g" },
      { name: "Flour", quantity: "1 cup" },
    ],
  },
  {
    id: 14,
    mealType: "DESSERT",
    type: "VEG",
    name: "Fruit Custard",
    description: "Seasonal fruits in creamy custard.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/fruit_custard.png",
    category: {
      id: 7,
      name: "International Desserts",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/desserts.png",
    },
    ingredients: [
      { name: "Fruits", quantity: "1 cup" },
      { name: "Custard Powder", quantity: "2 tbsp" },
    ],
  },
  {
    id: 15,
    mealType: "DESSERT",
    type: "VEG",
    name: "Ice Cream Sundae",
    description: "Vanilla ice cream with chocolate sauce.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/ice_cream_sundae.png",
    category: {
      id: 7,
      name: "International Desserts",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/desserts.png",
    },
    ingredients: [
      { name: "Vanilla Ice Cream", quantity: "2 scoops" },
      { name: "Chocolate Syrup", quantity: "2 tbsp" },
    ],
  },

  // ===== SIDES =====
  {
    id: 16,
    mealType: "SIDES",
    type: "VEG",
    name: "Naan",
    description: "Soft Indian flatbread.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/naan.png",
    category: {
      id: 1,
      name: "North Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
    ingredients: [
      { name: "Flour", quantity: "1 cup" },
      { name: "Yeast", quantity: "1 tsp" },
    ],
  },
  {
    id: 17,
    mealType: "SIDES",
    type: "VEG",
    name: "Jeera Rice",
    description: "Rice flavored with cumin seeds.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/jeera_rice.png",
    category: {
      id: 4,
      name: "Punjabi",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/punjabi.png",
    },
    ingredients: [
      { name: "Rice", quantity: "1 cup" },
      { name: "Cumin Seeds", quantity: "1 tsp" },
    ],
  },
  {
    id: 18,
    mealType: "SIDES",
    type: "NON-VEG",
    name: "Chicken Gravy",
    description: "Side chicken curry to pair with rice or bread.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/chicken_gravy.png",
    category: {
      id: 4,
      name: "Punjabi",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/punjabi.png",
    },
    ingredients: [
      { name: "Chicken", quantity: "200g" },
      { name: "Gravy Masala", quantity: "1/2 cup" },
    ],
  },
  {
    id: 19,
    mealType: "SIDES",
    type: "VEG",
    name: "Raita",
    description: "Yogurt with cucumber and spices.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/raita.png",
    category: {
      id: 1,
      name: "North Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
    ingredients: [
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Cucumber", quantity: "1/4 cup" },
    ],
  },
  {
    id: 20,
    mealType: "SIDES",
    type: "VEG",
    name: "Papad",
    description: "Crispy thin lentil wafers.",
    image:
      "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/papad.png",
    category: {
      id: 1,
      name: "North Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
    ingredients: [
      { name: "Papad", quantity: "2 pcs" },
      { name: "Oil", quantity: "for frying" },
    ],
  },
];

export default dishes;
