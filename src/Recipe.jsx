import React, { useState } from "react";


export const Recipe = () => {

  const [selecteCategory, setSelecteCategory] = useState("all")
  const categories = ["all", "breakfast", "lunch", "dinner", "dessert"];

   const recipes = [
     {
       id: 1,
       title: "Pancakes",
       category: "breakfast",
       time: "20 min",
       difficulty: "easy",
       image: "🥞",
       ingredients: ["flour", "eggs", "milk", "butter"],
     },
     {
       id: 2,
       title: "Pasta Carbonara",
       category: "dinner",
       time: "30 min",
       difficulty: "medium",
       image: "🍝",
       ingredients: ["pasta", "eggs", "cheese", "bacon"],
     },
     {
       id: 3,
       title: "Caesar Salad",
       category: "lunch",
       time: "15 min",
       difficulty: "easy",
       image: "🥗",
       ingredients: ["lettuce", "croutons", "parmesan", "chicken"],
     },
     {
       id: 4,
       title: "Chocolate Cake",
       category: "dessert",
       time: "45 min",
       difficulty: "medium",
       image: "🍰",
       ingredients: ["flour", "cocoa", "sugar", "eggs"],
     },
     // Kuwan waa 6-da aad codsatay
     {
       id: 5,
       title: "Smoothie",
       category: "breakfast",
       time: "5 min",
       difficulty: "easy",
       image: "🥤",
       ingredients: ["banana", "milk", "yogurt", "berries"],
     },
     {
       id: 6,
       title: "Grilled Salmon",
       category: "dinner",
       time: "25 min",
       difficulty: "Hard",
       image: "🐟",
       ingredients: ["salmon fillet", "lemon", "olive oil", "asparagus"],
     },
     {
       id: 7,
       title: "Tomato Soup",
       category: "lunch",
       time: "35 min",
       difficulty: "easy",
       image: "🍲",
       ingredients: ["tomatoes", "broth", "cream", "basil"],
     },
     {
       id: 8,
       title: "Apple Pie",
       category: "dessert",
       time: "60 min",
       difficulty: "hard",
       image: "🥧",
       ingredients: ["apples", "cinnamon", "pie crust", "sugar"],
     },
     {
       id: 9,
       title: "Chicken Stir-fry",
       category: "dinner",
       time: "20 min",
       difficulty: "medium",
       image: "🥢",
       ingredients: ["chicken breast", "vegetables", "soy sauce", "rice"],
     },
     {
       id: 10,
       title: "Oatmeal",
       category: "breakfast",
       time: "10 min",
       difficulty: "Hard",
       image: "🥣",
       ingredients: ["oats", "water", "honey", "nuts"],
     },
   ];

   const FilterRecipe = selecteCategory == "all" ? recipes : recipes.filter(recipes => recipes.category === selecteCategory)

    const getDifficultyColor = (difficulty) => {
      switch(difficulty){
        case 'easy':
          return 'text-green-600 bg-green-100';
        case 'medium':
          return'text-yellow-500 bg-yellow-100'
        case 'hard':
          return 'text-red-500 bg-red-100';
        default:
        return 'text-gray-500 bg-gray-100'
      }
    }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-rose-100 py-8 px-4">
      <div className="max-4xl max-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-800">
            My Recipe Collecton
          </h1>
          <p className="text-gray-600 mt-4">
            Find your favorite recipes and start cooking !
          </p>
        </div>
        {/* Category Filters */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelecteCategory(category)}
              className={`px-4 py-2 rounded-full capitalize cursor-pointer ${
                selecteCategory === category
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-600 hover:bg-orange-500"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {/* Recipe List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md-ml-100 mt-20 ">
          {FilterRecipe.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow p-2 max-w-100 "
            >
              {/* // recipe Header */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {recipe.title}
                  </h2>
                  <span className="text-4xl">{recipe.image}</span>
                </div>
              </div>
              {/* Recipe Details */}
              <div className="flex gap-4 mb-4">
                <span className="text-gray-500 text-sm flex items-center">
                  ⌚{recipe.time}
                </span>
                <span
                  className={`text-sm px-2 py-1 rounded-full ${getDifficultyColor(
                    recipe.difficulty
                  )}`}
                >
                  {recipe.difficulty}
                </span>
              </div>
              {/* Ingredients */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Ingredients:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.ingredients.map((ingredients, index) => (
                    <span
                      key={index}
                      className="text-gray-600 text-sm px-2 py-1 bg-gray-100 rounded-full"
                    >
                      {ingredients}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recipe;
