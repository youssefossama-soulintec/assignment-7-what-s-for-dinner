// Array of Objects: every recipe is an Object, and its details are Arrays
// (ingredients, instructions, tips) + an Array of Objects (nutrition)
const recipes = [
    {
        title: "Honey Garlic Salmon",
        desc: "Pan-seared salmon fillets glazed with sweet and savory honey garlic sauce",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
        rating: "4.9",
        reviews: "(342 reviews)",
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "2 people",
        difficulty: "Easy",
        category: "Seafood",
        ingredients: [
            "2 salmon fillets (6 oz each), skin-on or skinless",
            "3 tablespoons pure honey",
            "2 tablespoons low-sodium soy sauce",
            "4 cloves garlic, freshly minced",
            "1 tablespoon fresh lemon juice",
            "1 tablespoon olive oil",
            "1/2 teaspoon salt and 1/4 teaspoon black pepper",
            "Chopped fresh parsley and sesame seeds for garnish"
        ],
        instructions: [
            "Pat the salmon fillets dry with paper towels and season both sides generously with salt and black pepper.",
            "In a small bowl, whisk together the honey, soy sauce, minced garlic, and fresh lemon juice until well combined.",
            "Heat olive oil in a large skillet over medium-high heat. Place salmon skin-side up and sear for 4 minutes until golden brown.",
            "Flip the salmon, pour the honey garlic sauce into the skillet, and baste the fillets continuously for 3-4 minutes until cooked through and glazed.",
            "Garnish with sesame seeds and chopped parsley before serving immediately."
        ],
        nutrition: [
            { label: "Calories", value: "420 kcal" },
            { label: "Protein", value: "34g" },
            { label: "Carbohydrates", value: "24g" },
            { label: "Fat", value: "21g" },
            { label: "Fiber", value: "2g" },
            { label: "Sodium", value: "540mg" }
        ],
        tips: [
            "Ensure the pan is hot before adding the salmon to achieve a crispy golden crust.",
            "Do not overcook salmon; pull it off the heat when internal temperature reaches 145°F (63°C).",
            "Serve alongside steamed jasmine rice and roasted asparagus to soak up the extra glaze."
        ]
    },
    {
        title: "Creamy Tuscan Chicken",
        desc: "Juicy pan-seared chicken breasts simmered in a rich sun-dried tomato and spinach parmesan cream sauce",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
        rating: "4.8",
        reviews: "(415 reviews)",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        difficulty: "Easy",
        category: "Poultry",
        ingredients: [
            "4 boneless, skinless chicken breasts",
            "1 cup heavy whipping cream",
            "1/2 cup chicken broth",
            "1 teaspoon garlic powder",
            "1 teaspoon Italian seasoning",
            "1/2 cup freshly grated Parmesan cheese",
            "1 cup fresh baby spinach",
            "1/2 cup oil-packed sun-dried tomatoes, drained and chopped"
        ],
        instructions: [
            "Season chicken breasts with salt, pepper, garlic powder, and Italian seasoning.",
            "Heat 1 tablespoon of oil from the sun-dried tomato jar in a skillet over medium-high heat. Sear chicken for 5-6 minutes per side until golden and cooked through. Remove and set aside.",
            "In the same skillet, pour in chicken broth, heavy cream, and Parmesan cheese. Whisk gently until the sauce begins to simmer and thicken.",
            "Stir in the sun-dried tomatoes and baby spinach until the spinach wilts.",
            "Return the chicken breasts to the skillet, spoon the creamy sauce over top, and simmer for 2 minutes."
        ],
        nutrition: [
            { label: "Calories", value: "490 kcal" },
            { label: "Protein", value: "42g" },
            { label: "Carbohydrates", value: "8g" },
            { label: "Fat", value: "32g" },
            { label: "Fiber", value: "2g" },
            { label: "Sodium", value: "610mg" }
        ],
        tips: [
            "Slice thick chicken breasts horizontally into cutlets so they cook evenly and stay tender.",
            "Use freshly grated Parmesan rather than pre-shredded for a smoother, lump-free cream sauce."
        ]
    },
    {
        title: "Classic Beef Tacos",
        desc: "Seasoned ground beef loaded into crispy corn tortillas with fresh salsa, avocado, and cheddar",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=80",
        rating: "4.7",
        reviews: "(512 reviews)",
        prepTime: "15 min",
        cookTime: "15 min",
        servings: "4 people",
        difficulty: "Easy",
        category: "Mexican",
        ingredients: [
            "1 lb lean ground beef",
            "8 crunchy corn taco shells",
            "1 tablespoon chili powder",
            "1 teaspoon ground cumin",
            "1/2 teaspoon smoked paprika",
            "1/2 cup tomato sauce",
            "1 cup shredded sharp cheddar cheese",
            "1 cup shredded romaine lettuce and diced tomatoes"
        ],
        instructions: [
            "Brown the ground beef in a skillet over medium heat, breaking it apart with a wooden spoon until no pink remains. Drain excess fat.",
            "Add chili powder, cumin, paprika, salt, and tomato sauce. Stir well and simmer for 5 minutes until thickened.",
            "Warm the taco shells in the oven at 350°F (175°C) for 3-4 minutes for extra crispness.",
            "Fill each shell with seasoned beef and top with shredded lettuce, diced tomatoes, and cheddar cheese."
        ],
        nutrition: [
            { label: "Calories", value: "440 kcal" },
            { label: "Protein", value: "27g" },
            { label: "Carbohydrates", value: "28g" },
            { label: "Fat", value: "24g" },
            { label: "Fiber", value: "6g" },
            { label: "Sodium", value: "720mg" }
        ],
        tips: [
            "Place a layer of shredded cheese at the bottom of the warm shell before adding hot beef so it melts and prevents the shell from breaking.",
            "Finish with a squeeze of fresh lime juice and chopped cilantro."
        ]
    },
    {
        title: "Mediterranean Quinoa Bowl",
        desc: "Wholesome protein-packed quinoa topped with cucumber, feta, olives, and lemon herb dressing",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
        rating: "4.6",
        reviews: "(289 reviews)",
        prepTime: "15 min",
        cookTime: "25 min",
        servings: "4 people",
        difficulty: "Easy",
        category: "Mediterranean",
        ingredients: [
            "1 cup uncooked quinoa, rinsed",
            "2 cups vegetable broth",
            "1 cup cherry tomatoes, halved",
            "1 English cucumber, diced",
            "1/2 cup Kalamata olives, pitted and sliced",
            "1/2 cup crumbled feta cheese",
            "1/4 cup red onion, finely diced",
            "3 tablespoons extra virgin olive oil & juice of 1 lemon"
        ],
        instructions: [
            "Combine rinsed quinoa and vegetable broth in a saucepan. Bring to a boil, then cover and simmer on low for 15 minutes until liquid is absorbed.",
            "Remove from heat, let stand covered for 5 minutes, then fluff with a fork and allow to cool slightly.",
            "Whisk together olive oil, lemon juice, dried oregano, salt, and pepper to make the dressing.",
            "Divide quinoa into 4 bowls and arrange tomatoes, cucumber, olives, red onion, and feta on top. Drizzle with dressing."
        ],
        nutrition: [
            { label: "Calories", value: "365 kcal" },
            { label: "Protein", value: "12g" },
            { label: "Carbohydrates", value: "44g" },
            { label: "Fat", value: "16g" },
            { label: "Fiber", value: "7g" },
            { label: "Sodium", value: "480mg" }
        ],
        tips: [
            "Always rinse quinoa in a fine-mesh strainer before cooking to remove its natural bitter coating.",
            "This bowl stores great in the fridge for up to 3 days for meal prep."
        ]
    },
    {
        title: "Margherita Pizza",
        desc: "Classic Italian pizza with fresh mozzarella and basil",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
        rating: "4.9",
        reviews: "(512 reviews)",
        prepTime: "90 min",
        cookTime: "12 min",
        servings: "2 people",
        difficulty: "Intermediate",
        category: "Italian",
        ingredients: [
            "500g pizza dough",
            "200g canned San Marzano tomatoes",
            "200g fresh mozzarella",
            "Fresh basil leaves",
            "2 tablespoons olive oil",
            "2 cloves garlic",
            "Salt",
            "Semolina flour for dusting"
        ],
        instructions: [
            "Let the dough rest and rise for about 90 minutes until doubled in size.",
            "Preheat the oven to its highest temperature with a baking stone or tray inside.",
            "Crush the tomatoes with garlic, olive oil and a pinch of salt to make the sauce.",
            "Stretch the dough, spread the sauce and top with torn mozzarella.",
            "Bake for 10-12 minutes until the crust is charred and the cheese is bubbling, then add fresh basil."
        ],
        nutrition: [
            {
                label: "Calories",
                value: "580 kcal"
            },
            {
                label: "Protein",
                value: "24g"
            },
            {
                label: "Carbohydrates",
                value: "68g"
            },
            {
                label: "Fat",
                value: "22g"
            },
            {
                label: "Fiber",
                value: "4g"
            },
            {
                label: "Sodium",
                value: "920mg"
            }
        ],
        tips: [
            "Use a very hot oven for a crisp crust with soft, airy edges.",
            "Drain the mozzarella well so the pizza does not turn soggy.",
            "Add the basil after baking to keep its fresh flavor."
        ]
    },
    {
        title: "Greek Moussaka",
        desc: "Traditional layered eggplant casserole with lamb",
        image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=900&q=80",
        rating: "4.8",
        reviews: "(234 reviews)",
        prepTime: "30 min",
        cookTime: "60 min",
        servings: "4 people",
        difficulty: "Intermediate",
        category: "Mediterranean",
        ingredients: [
            "3 large eggplants, sliced",
            "500g ground lamb",
            "400g canned tomatoes",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "500ml béchamel sauce",
            "100g parmesan cheese",
            "Cinnamon and oregano",
            "Olive oil"
        ],
        instructions: [
            "Salt the eggplant slices, rest 15 minutes, then pat dry and brown in olive oil.",
            "Cook the onion and garlic, add the lamb and brown it well.",
            "Stir in the tomatoes, cinnamon and oregano and simmer for 20 minutes.",
            "Layer eggplant and meat sauce in a baking dish and cover with béchamel and parmesan.",
            "Bake at 180°C for 40 minutes until golden, then rest 15 minutes before slicing."
        ],
        nutrition: [
            {
                label: "Calories",
                value: "540 kcal"
            },
            {
                label: "Protein",
                value: "32g"
            },
            {
                label: "Carbohydrates",
                value: "38g"
            },
            {
                label: "Fat",
                value: "28g"
            },
            {
                label: "Fiber",
                value: "6g"
            },
            {
                label: "Sodium",
                value: "760mg"
            }
        ],
        tips: [
            "Let the moussaka rest before cutting so the layers hold together.",
            "Roast the eggplant instead of frying to use less oil.",
            "A pinch of cinnamon in the meat sauce gives the classic flavor."
        ]
    },
    {
        title: "Chicken Tikka Masala",
        desc: "Rich and creamy Indian curry with tender chicken pieces",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
        rating: "4.7",
        reviews: "(389 reviews)",
        prepTime: "20 min",
        cookTime: "30 min",
        servings: "4 people",
        difficulty: "Intermediate",
        category: "Asian",
        ingredients: [
            "600g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala paste",
            "400ml coconut cream",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "2 tablespoons ginger, grated",
            "400g canned tomatoes",
            "Fresh cilantro for garnish"
        ],
        instructions: [
            "Marinate the chicken in yogurt and half of the tikka paste for at least 20 minutes.",
            "Sear the chicken in a hot pan until browned, then set aside.",
            "Cook the onion, garlic and ginger, then add the remaining paste and the tomatoes.",
            "Pour in the coconut cream, add the chicken and simmer for 15 minutes.",
            "Garnish with fresh cilantro and serve with rice or naan."
        ],
        nutrition: [
            {
                label: "Calories",
                value: "510 kcal"
            },
            {
                label: "Protein",
                value: "38g"
            },
            {
                label: "Carbohydrates",
                value: "22g"
            },
            {
                label: "Fat",
                value: "28g"
            },
            {
                label: "Fiber",
                value: "4g"
            },
            {
                label: "Sodium",
                value: "890mg"
            }
        ],
        tips: [
            "Marinate the chicken longer for deeper flavor and more tender meat.",
            "Simmer gently and do not boil after adding the cream.",
            "Serve with warm naan to soak up the sauce."
        ]
    },
    {
        title: "BBQ Pulled Pork",
        desc: "Slow-cooked tender pork in smoky barbecue sauce",
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=900&q=80",
        rating: "4.7",
        reviews: "(412 reviews)",
        prepTime: "15 min",
        cookTime: "240 min",
        servings: "4 people",
        difficulty: "Easy",
        category: "American",
        ingredients: [
            "1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving"
        ],
        instructions: [
            "Mix the paprika, garlic powder and brown sugar and rub it all over the pork.",
            "Place the pork in a slow cooker or covered pot with the vinegar.",
            "Cook on low for about 4 hours until the meat falls apart.",
            "Shred the pork with two forks and toss it with the BBQ sauce.",
            "Pile onto buns and top with coleslaw."
        ],
        nutrition: [
            {
                label: "Calories",
                value: "620 kcal"
            },
            {
                label: "Protein",
                value: "48g"
            },
            {
                label: "Carbohydrates",
                value: "52g"
            },
            {
                label: "Fat",
                value: "22g"
            },
            {
                label: "Fiber",
                value: "3g"
            },
            {
                label: "Sodium",
                value: "1180mg"
            }
        ],
        tips: [
            "Cook low and slow, the meat should shred with no resistance.",
            "Save a little cooking liquid to keep the shredded pork juicy.",
            "Toast the buns so they hold up to the sauce."
        ]
    },
    {
        title: "Vegetable Curry",
        desc: "Hearty vegetarian curry with coconut milk",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
        rating: "4.6",
        reviews: "(289 reviews)",
        prepTime: "20 min",
        cookTime: "30 min",
        servings: "4 people",
        difficulty: "Easy",
        category: "Asian",
        ingredients: [
            "2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach"
        ],
        instructions: [
            "Sauté the onion and garlic in oil until soft.",
            "Add the curry powder and toast for 1 minute.",
            "Add the potatoes, carrots and cauliflower with the coconut milk and 1 cup of water.",
            "Simmer for 20 minutes until the vegetables are tender, then add the chickpeas.",
            "Stir in the spinach until wilted and serve with rice."
        ],
        nutrition: [
            {
                label: "Calories",
                value: "380 kcal"
            },
            {
                label: "Protein",
                value: "12g"
            },
            {
                label: "Carbohydrates",
                value: "52g"
            },
            {
                label: "Fat",
                value: "14g"
            },
            {
                label: "Fiber",
                value: "11g"
            },
            {
                label: "Sodium",
                value: "640mg"
            }
        ],
        tips: [
            "Toast the curry powder briefly to bring out its aroma.",
            "Add the spinach at the very end so it stays bright green.",
            "A squeeze of lime juice lifts the whole dish."
        ]
    }
];

const nutritionMeta = {
    "Calories":      { icon: "fa-fire",       cls: "nut-calories" },
    "Protein":       { icon: "fa-dumbbell",   cls: "nut-protein" },
    "Carbohydrates": { icon: "fa-wheat-awn",  cls: "nut-carbs" },
    "Fat":           { icon: "fa-droplet",    cls: "nut-fat" },
    "Fiber":         { icon: "fa-seedling",   cls: "nut-fiber" },
    "Sodium":        { icon: "fa-cube",       cls: "nut-sodium" }
};

var currentIndex = 0;


function setText(id, value) {
    document.getElementById(id).textContent = value;
}

function isLongRecipe(recipe) {
    return parseInt(recipe.prepTime) + parseInt(recipe.cookTime) > 45;
}

function getRandomIndex() {
    let nextIndex;
    do {
        nextIndex = Math.floor(Math.random() * recipes.length);
    } while (nextIndex === currentIndex && recipes.length > 1);
    return nextIndex;
}

function renderRecipeInfo(recipe) {
    const recipeImg = document.getElementById("recipeImg");
    recipeImg.onerror = () => {
        recipeImg.onerror = null;
        recipeImg.src = "https://placehold.co/900x900?text=" + encodeURIComponent(recipe.title);
    };
    recipeImg.src = recipe.image;

    setText("recipeRating", recipe.rating);
    setText("recipeReviews", recipe.reviews);
    setText("prepTime", recipe.prepTime);
    setText("cookTime", recipe.cookTime);
    setText("servings", recipe.servings);
    setText("recipeDifficulty", recipe.difficulty);
    setText("recipeCategory", recipe.category);
    setText("recipeTitle", recipe.title);
    setText("recipeDesc", recipe.desc);
}

function renderPrepAlert(recipe) {
    const isLong = isLongRecipe(recipe);
    const prepAlert = document.getElementById("prepAlert");
    prepAlert.classList.toggle("d-flex", isLong);
    prepAlert.classList.toggle("d-none", !isLong);
}

function renderIngredients(recipe) {
    document.getElementById("ingredientsList").innerHTML = recipe.ingredients.map((item, i) => `
        <li class="d-flex align-items-center text-dark ingredient-text">
            <span class="ingredient-number rounded-circle text-white fw-bold d-inline-flex align-items-center justify-content-center me-3 flex-shrink-0">${i + 1}</span>
            <span>${item}</span>
        </li>
    `).join("");
}

function renderInstructions(recipe) {
    document.getElementById("instructionsList").innerHTML = recipe.instructions.map((step, i) => `
        <div class="d-flex align-items-start gap-3">
            <span class="step-badge rounded-3 text-white fw-bold d-inline-flex align-items-center justify-content-center flex-shrink-0">${i + 1}</span>
            <p class="mb-0 text-dark step-text">${step}</p>
        </div>
    `).join("");
}

function renderNutrition(recipe) {
    document.getElementById("nutritionGrid").innerHTML = recipe.nutrition.map(nut => {
        const meta = nutritionMeta[nut.label] || { icon: "fa-circle", cls: "nut-calories" };
        return `
        <div class="col-12 col-sm-6">
            <div class="nutrition-box rounded-3 p-3 d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center gap-3">
                    <span class="nutrition-icon ${meta.cls} rounded-3 d-inline-flex align-items-center justify-content-center">
                        <i class="fa-solid ${meta.icon}"></i>
                    </span>
                    <span class="text-secondary nutrition-label">${nut.label}</span>
                </div>
                <span class="fw-bold text-dark nutrition-value">${nut.value}</span>
            </div>
        </div>`;
    }).join("");
}

function renderTips(recipe) {
    document.getElementById("tipsList").innerHTML = recipe.tips.map(tip => `
        <div class="tip-box rounded-3 py-2 px-3">
            <p class="mb-0 text-dark tip-text">
                <i class="fa-solid fa-circle-info text-warning me-2"></i>${tip}
            </p>
        </div>
    `).join("");
}

function renderRecipe(index) {
    const recipe = recipes[index];
    renderRecipeInfo(recipe);
    renderPrepAlert(recipe);
    renderIngredients(recipe);
    renderInstructions(recipe);
    renderNutrition(recipe);
    renderTips(recipe);
}

function showAnotherRecipe() {
    currentIndex = getRandomIndex();
    renderRecipe(currentIndex);
}

function toggleBookmark() {
    this.classList.toggle("bg-warning");
    this.classList.toggle("text-white");
}

document.getElementById("tryAnotherBtn").addEventListener("click", showAnotherRecipe);
document.getElementById("bookmarkBtn").addEventListener("click", toggleBookmark);

renderRecipe(currentIndex);
