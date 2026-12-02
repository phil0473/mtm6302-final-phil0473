/* ==========================================================================
   Batch Notes — JavaScript Implementation Plan (Milestone 3)
   Status: Planned pseudocode steps (interactive logic to be implemented for Final)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. STATE VARIABLES & STORAGE KEYS
// --------------------------------------------------------------------------
// Define Local Storage keys for recipes and shopping list items:
// const RECIPES_STORAGE_KEY = "mtm6302-batch-notes-recipes";
// const SHOPPING_STORAGE_KEY = "mtm6302-batch-notes-shopping";
//
// Define in-memory application state arrays (strictly separate from DOM nodes):
// let recipes = [];
//   -> Each object: { id, title, description, ingredients: [{ name, amount, note }],
//      instructions: [string], generalNotes, rating (1-5 | null), status (string | null) }
// let shoppingList = [];
//   -> Each object: { id, name, quantity }

// --------------------------------------------------------------------------
// 2. DOM ELEMENT SELECTIONS
// --------------------------------------------------------------------------
// Select main form, dynamic row containers, feedback banners, and lists:
// const recipeForm = document.querySelector("#recipe-form");
// const recipeTitleInput = document.querySelector("#recipe-title");
// const recipeTitleError = document.querySelector("#recipe-title-error");
// const recipeSaveFeedback = document.querySelector("#recipe-save-feedback");
// const ingredientsContainer = document.querySelector("#ingredients-container");
// const instructionsContainer = document.querySelector("#instructions-container");
// const addIngredientBtn = document.querySelector("#add-ingredient-btn");
// const addStepBtn = document.querySelector("#add-step-btn");
// const recipeListEl = document.querySelector("#recipe-list");
// const recipesEmptyMsg = document.querySelector("#recipes-empty-msg");
// const clearRecipesBtn = document.querySelector("#clear-recipes-btn");
//
// Select shopping list form, error message, list container, and clear button:
// const shoppingForm = document.querySelector("#shopping-form");
// const shoppingNameInput = document.querySelector("#shopping-item-name");
// const shoppingQtyInput = document.querySelector("#shopping-item-qty");
// const shoppingError = document.querySelector("#shopping-error");
// const shoppingListEl = document.querySelector("#shopping-list");
// const shoppingEmptyMsg = document.querySelector("#shopping-empty-msg");
// const clearShoppingBtn = document.querySelector("#clear-shopping-btn");
//
// Select larger recipe modal elements:
// const recipeModal = document.querySelector("#recipe-modal");
// const modalTitleEl = document.querySelector("#modal-recipe-title");
// const modalBodyEl = document.querySelector("#modal-recipe-body");
// const closeModalBtn = document.querySelector("#close-modal-btn");

// --------------------------------------------------------------------------
// 3. STARTUP & LOCAL STORAGE RESTORATION
// --------------------------------------------------------------------------
// Function initApp():
// 1. Read RECIPES_STORAGE_KEY from localStorage.
// 2. If saved JSON exists, parse into recipes array inside a try/catch block (default to [] on error).
// 3. Read SHOPPING_STORAGE_KEY from localStorage and parse into shoppingList array (default to []).
// 4. Call renderRecipes() and renderShoppingList() to display restored data or empty-state messages.
// 5. Attach all DOM event listeners.

// Helper functions saveRecipes() and saveShoppingList():
// 1. Convert recipes (or shoppingList) to JSON string via JSON.stringify().
// 2. Write to the corresponding localStorage key.

// --------------------------------------------------------------------------
// 4. CORE INTERACTIONS (F1 – F6)
// --------------------------------------------------------------------------

// F1: Dynamic Form Rows (addIngredientRow & addInstructionRow)
// When "+ Add Ingredient" is clicked:
// 1. Create a new .ingredient-row wrapper with labelled inputs for ingredient name, amount, and note.
// 2. Append the row to ingredientsContainer and focus the new ingredient name input.
// When "+ Add Step" is clicked:
// 1. Count existing .instruction-row elements to set the next step label number.
// 2. Append a new labelled step input to instructionsContainer.

// F1: Create and Save a Recipe (handleAddRecipe)
// When recipeForm is submitted:
// 1. Call event.preventDefault() to stop page reload.
// 2. Read and trim recipeTitleInput.value.
// 3. If title is empty:
//    - Remove .hidden from recipeTitleError and focus recipeTitleInput.
//    - Stop execution without saving or altering existing recipes.
// 4. Hide recipeTitleError if previously visible.
// 5. Collect trimmed description, non-empty ingredient rows ({ name, amount, note }),
//    non-empty instruction steps, and generalNotes.
// 6. Construct a new recipe object with a unique id ("rec_" + Date.now()), rating: null, and status: null.
// 7. Add the new recipe object to the recipes array.
// 8. Call renderRecipes() and saveRecipes().
// 9. Reset recipeForm inputs (restoring single default ingredient and step rows).
// 10. Show recipeSaveFeedback ("Recipe saved.") and hide it after 3 seconds.

// F2: Rate the Result (updateRecipeRating)
// When a .star-btn inside recipeListEl is clicked:
// 1. Find the parent .recipe-card and read its data-id attribute.
// 2. Read the clicked button's data-star integer (1 to 5).
// 3. Locate the matching recipe object in recipes and set recipe.rating = starValue.
// 4. Call renderRecipes() and saveRecipes().

// F3: Baking Status (updateRecipeStatus)
// When a .status-select dropdown inside recipeListEl changes:
// 1. Find the parent .recipe-card and read its data-id.
// 2. Read the selected value ("In Progress", "Successful", "Needs Improvement", or "").
// 3. Update recipe.status on the matching object in recipes (set to null if empty).
// 4. Call renderRecipes() (which applies .status-in-progress, .status-successful, or .status-needs-improvement)
//    and call saveRecipes().

// F5: Manage Recipe Cards — Expand, Larger Modal View, Edit, Delete
// Using delegated click events on recipeListEl:
// A) Expand Arrow (.expand-btn):
//    1. Toggle .hidden on the card's .card-details drawer and toggle .is-expanded on the card.
//    2. Update aria-expanded ("true"/"false") and arrow icon ("▲"/"▼").
// B) Recipe Title (.title-modal-trigger):
//    1. Locate matching recipe by data-id.
//    2. Populate modalTitleEl and modalBodyEl with full description, ingredients, steps, notes, rating, and status.
//    3. Open modal via recipeModal.showModal(). (Close on closeModalBtn click or Escape key.)
// C) Three-Dot Menu (.menu-btn):
//    1. Close any other open .card-dropdown menus, then toggle .hidden on this card's .card-dropdown.
// D) Edit Title / Description (.edit-card-btn):
//    1. Prompt or display inline inputs pre-filled with current title and description.
//    2. Trim new title; if empty, show validation message and keep existing title/description unchanged.
//    3. Otherwise update recipe.title and recipe.description, call renderRecipes(), and call saveRecipes().
// E) Delete Recipe (.delete-card-btn):
//    1. Call window.confirm("Delete this recipe card?").
//    2. If confirmed, filter the recipe out of recipes by id, call renderRecipes(), and call saveRecipes().

// F4: Shopping List (handleAddShoppingItem & removeShoppingItem)
// When shoppingForm is submitted:
// 1. Call event.preventDefault().
// 2. Read and trim shoppingNameInput.value and shoppingQtyInput.value.
// 3. If ingredient name is empty:
//    - Show shoppingError ("Please enter an ingredient name.") and stop.
// 4. Hide shoppingError, create item object { id: "shop_" + Date.now(), name, quantity }, and push to shoppingList.
// 5. Clear both shopping inputs, call renderShoppingList(), and call saveShoppingList().
// When a .remove-item-btn inside shoppingListEl is clicked:
// 1. Read the parent .shopping-item data-id.
// 2. Filter that item out of shoppingList, call renderShoppingList(), and call saveShoppingList().

// F6: Clear Saved Data (clearAllRecipes & clearShoppingList)
// When clearRecipesBtn is clicked:
// 1. Call window.confirm("Clear all saved recipes? This cannot be undone.").
// 2. If confirmed, set recipes = [], remove/overwrite RECIPES_STORAGE_KEY in localStorage,
//    and call renderRecipes() (which displays #recipes-empty-msg).
// When clearShoppingBtn is clicked:
// 1. Call window.confirm("Clear your entire shopping list?").
// 2. If confirmed, set shoppingList = [], remove/overwrite SHOPPING_STORAGE_KEY in localStorage,
//    and call renderShoppingList() (which displays #shopping-empty-msg).