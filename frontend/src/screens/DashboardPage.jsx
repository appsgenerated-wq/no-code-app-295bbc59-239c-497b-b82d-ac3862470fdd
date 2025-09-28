import React, { useEffect, useState } from 'react';
import config from '../constants.js';

const DashboardPage = ({ user, recipes, onLogout, onLoadRecipes, onCreateRecipe }) => {
  const initialState = { title: '', description: '', prepTime: 0, cuisine: 'Italian' };
  const [newRecipe, setNewRecipe] = useState(initialState);

  useEffect(() => {
    if(user) {
      onLoadRecipes();
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRecipe({ ...newRecipe, [name]: value });
  };

  const handleCreateRecipe = async (e) => {
    e.preventDefault();
    await onCreateRecipe({ ...newRecipe, prepTime: Number(newRecipe.prepTime) });
    setNewRecipe(initialState);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FoodieApp</h1>
            <p className="text-gray-500">Welcome, {user?.name || 'Guest'}!</p>
          </div>
          <div className="space-x-4">
             <a 
              href={`${config.BACKEND_URL}/admin`} 
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition"
            >
              Admin
            </a>
            <button 
              onClick={onLogout}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Add a New Recipe</h2>
          <form onSubmit={handleCreateRecipe} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
              <input type="text" name="title" id="title" value={newRecipe.title} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea name="description" id="description" value={newRecipe.description} onChange={handleInputChange} rows="3" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
            </div>
            <div>
              <label htmlFor="prepTime" className="block text-sm font-medium text-gray-700">Prep Time (minutes)</label>
              <input type="number" name="prepTime" id="prepTime" value={newRecipe.prepTime} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" min="0" />
            </div>
             <div>
              <label htmlFor="cuisine" className="block text-sm font-medium text-gray-700">Cuisine</label>
              <select name="cuisine" id="cuisine" value={newRecipe.cuisine} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 bg-white">
                {['Italian', 'Mexican', 'Chinese', 'Indian', 'American', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="md:col-span-2 text-right">
              <button type="submit" className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                Add Recipe
              </button>
            </div>
          </form>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">All Recipes</h2>
          {recipes.length === 0 ? (
            <p className="text-gray-500 bg-white p-6 rounded-lg shadow text-center">No recipes found. Add one above to get started!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recipes.map(recipe => (
                <div key={recipe.id} className="bg-white rounded-lg shadow overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
                  {recipe.photo && <img src={recipe.photo.thumbnail.url} alt={recipe.title} className="w-full h-48 object-cover" />}
                  <div className="p-4">
                    <p className="text-sm text-blue-500 font-semibold">{recipe.cuisine}</p>
                    <h3 className="text-lg font-bold text-gray-900 mt-1">{recipe.title}</h3>
                    <p className="text-gray-600 text-sm mt-2 line-clamp-2">{recipe.description}</p>
                    <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
                      <span>By {recipe.author?.name || 'Unknown'}</span>
                      <span>{recipe.prepTime} min</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
