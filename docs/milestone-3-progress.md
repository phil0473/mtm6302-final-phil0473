# Milestone 3 Progress Note — Batch Notes

**Developer:** Kiera Philippe  
**Client:** Abbas Zelzle  
**Date:** December 2, 2026

## 1. Completed Interface Work
- Built complete semantic HTML structure in `index.html` covering the header, Add Baking Experiment form (with dynamic ingredient/note and instruction step rows), recipe cards collection (showing collapsed and expanded card states, status badges, star ratings, and three-dot option menus), standalone shopping list sidebar, and `<dialog>` modal for the larger recipe view.
- Implemented responsive CSS in `css/style.css` using the client's warm baking-notebook palette (cream `#FAF5EE`, light pink `#F4D6DC`, beige `#F3EADC`, dark brown `#3B241C`), visible `:focus-visible` keyboard outlines, and single-column (mobile) to two-column sticky sidebar (desktop) layouts.
- Created hidden-by-default empty, validation error, and save confirmation state elements ready to be toggled by JavaScript.
- Wrote full step-by-step JavaScript implementation pseudocode in `js/script.js` covering state variables, DOM selectors, startup restoration, event delegation, F1–F6 handlers, and Local Storage persistence.

## 2. Changes from Milestone 2 Plan
- Added explicit `<fieldset>` and `<legend>` groupings around dynamic ingredient rows and instruction steps in `index.html` to improve screen-reader clarity and keyboard form navigation.
- Used a native HTML `<dialog>` element for the larger recipe view modal (`#recipe-modal`) so Escape-key dismissal and focus management follow standard browser accessibility behaviour.

## 3. How to Inspect Prepared Interface States
- **Normal Published State:** Open `index.html` (or the GitHub Pages URL) to view representative recipe cards (one collapsed, one expanded) and representative shopping list items.
- **Empty, Error & Success States:** Remove the `.hidden` class via browser DevTools on `#recipes-empty-msg`, `#shopping-empty-msg`, `#recipe-title-error`, `#shopping-error`, or `#recipe-save-feedback` (also captured in `docs/` state screenshots).

## 4. Remaining JavaScript Tasks (in Build Order)
1. Implement `initApp()`, `saveRecipes()`, and `saveShoppingList()` with `localStorage` JSON parsing/serialization.
2. Implement `renderRecipes()` and `renderShoppingList()` to render dynamic DOM elements from state arrays and toggle empty-state messages.
3. Wire F1 (`addIngredientRow`, `addInstructionRow`, and `handleAddRecipe` with title validation and `"Recipe saved."` feedback).
4. Wire F5 card actions (`toggleCardExpand`, `openRecipeModal`, three-dot menu toggle, `editRecipeMeta`, and `deleteRecipe` with `confirm()`).
5. Wire F2 (`updateRecipeRating`) and F3 (`updateRecipeStatus` with colour indicator dot updates).
6. Wire F4 (`handleAddShoppingItem`, `removeShoppingItem`) and F6 (`clearAllRecipes`, `clearShoppingList` with `confirm()`).
7. Execute the full T01–T12 acceptance test suite across narrow and wide viewports.

## 5. Inspection & Quality Checks Performed
- Tested responsive layout at `375px` (mobile) and `1280px` (desktop) widths; confirmed zero horizontal scrolling.
- Verified all form inputs have matching `<label>` elements, all icon-only buttons (`▼`, `⋮`, `✕`, stars) have descriptive `aria-label` attributes, and keyboard tabbing shows visible focus rings.
- Checked browser DevTools Console on page load; confirmed `css/style.css` and `js/script.js` load with zero errors.

## 6. Client Communication Summary
- Client Abbas Zelzle confirmed on November 25, 2026 (3:48 PM) approval of inline card expansion via the arrow, larger recipe modal view via clicking the title, and prioritizing F1–F5 ahead of optional category filters. No additional scope changes were requested.