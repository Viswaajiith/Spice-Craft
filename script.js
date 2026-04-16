// SpiceCraft Interactivity

const recipeData = [
    {
        id: 1,
        name: "Royal Hyderabadi Biryani",
        image: "assets/biryani.png",
        description: "A majestic blend of long-grain basmati rice, tender marinated meat, and heirloom spices slow-cooked to perfection.",
        time: "1.5 hrs",
        difficulty: "Hard",
        rating: 5,
        servings: 4,
        calories: "450 kcal",
        ingredients: [
            "500g Basmati Rice",
            "1kg Chicken/Mutton",
            "1 cup Yogurt",
            "1 tsp Saffron threads",
            "2 large Onions, thinly sliced",
            "Whole spices (Cardamom, Cinnamon, Cloves)",
            "Fresh Mint and Coriander"
        ],
        instructions: [
            "Marinate the meat with yogurt, ginger-garlic paste, and spices for at least 4 hours.",
            "Parboil the rice with whole spices until it's 70% cooked.",
            "In a heavy-bottomed pot, layer the meat and rice alternately.",
            "Pour saffron-infused milk over the top layer and seal with dough.",
            "Slow cook (Dum) on low flame for 45 minutes."
        ],
        tips: "Always use aged Basmati rice for the best aroma and non-sticky texture."
    },
    {
        id: 2,
        name: "Paneer Tikka Masala",
        image: "assets/paneer_tikka.png",
        description: "Char-grilled cottage cheese cubes simmered in a rich, velvety tomato and cream gravy with aromatic spices.",
        time: "45 mins",
        difficulty: "Medium",
        rating: 4.8,
        servings: 2,
        calories: "380 kcal",
        ingredients: [
            "250g Paneer cubes",
            "1 large Onion, chopped",
            "2 Tomatoes, pureed",
            "1/2 cup Heavy cream",
            "Kasuri Methi (Dried Fenugreek)",
            "Garam Masala"
        ],
        instructions: [
            "Marinate paneer with yogurt and spices, then grill until charred.",
            "Sauté onions and spices, then add tomato puree and cook until oil separates.",
            "Add grilled paneer and heavy cream.",
            "Finish with a pinch of Kasuri Methi for the restaurant-style aroma."
        ],
        tips: "Soak paneer in warm water for 10 minutes before use to keep it soft."
    },
    {
        id: 3,
        name: "Crispy Masala Dosa",
        image: "assets/dosa.png",
        description: "Fermented rice and lentil crepe stuffed with a spicy tempered potato filling, served with coconut chutney.",
        time: "30 mins",
        difficulty: "Medium",
        rating: 4.9,
        servings: 1,
        calories: "320 kcal",
        ingredients: [
            "Dosa Batter (Fermented)",
            "3 Boiled Potatoes",
            "Mustard seeds & Curry leaves",
            "Turmeric powder",
            "Ghee for roasting"
        ],
        instructions: [
            "Prepare the potato masala by tempering mustard seeds and curry leaves.",
            "Spread a thin layer of batter on a hot griddle.",
            "Add ghee and roast until golden and crispy.",
            "Place the potato filling in the center and fold."
        ],
        tips: "The griddle should be at the right temperature; sprinkle water to check if it sizzles away instantly."
    }
];

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    renderRecipes();
    initTheme();
    initScrollNavbar();

    // Event Listeners for Recipe Clicks
    document.addEventListener('click', (e) => {
        if (e.target.closest('.open-recipe') || e.target.closest('.recipe-card')) {
            const btn = e.target.closest('[data-id]');
            if (btn) {
                const id = btn.getAttribute('data-id');
                openRecipeDetail(parseInt(id));
            }
        }
    });

    document.getElementById('modal-close').addEventListener('click', () => {
        document.getElementById('recipe-modal').classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Scroll Reveal Observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close menu when clicking links
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
});

// Render Recipe Cards
function renderRecipes() {
    const grid = document.getElementById('featured-grid');
    grid.innerHTML = recipeData.map(recipe => `
        <div class="recipe-card glass" data-id="${recipe.id}">
            <div class="recipe-img">
                <img src="${recipe.image}" alt="${recipe.name}">
                <div class="recipe-difficulty difficulty-${recipe.difficulty}">${recipe.difficulty}</div>
            </div>
            <div class="recipe-content">
                <div class="recipe-header">
                    <h3>${recipe.name}</h3>
                    <div class="recipe-rating">
                        ${generateStars(recipe.rating)}
                    </div>
                </div>
                <p class="recipe-desc">${recipe.description}</p>
                <div class="recipe-meta">
                    <div class="meta-item"><i class="far fa-clock"></i> ${recipe.time}</div>
                    <button class="btn btn-primary open-recipe" data-id="${recipe.id}" style="padding: 8px 15px; font-size: 0.8rem;">View Recipe</button>
                </div>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        stars += `<i class="${i < Math.floor(rating) ? 'fas' : 'far'} fa-star"></i>`;
    }
    return stars;
}

// Modal Detail Logic
function openRecipeDetail(id) {
    const recipe = recipeData.find(r => r.id === id);
    if (!recipe) return;

    const modalContent = document.getElementById('modal-content');
    modalContent.innerHTML = `
        <div class="detail-hero">
            <img src="${recipe.image}" alt="${recipe.name}">
        </div>
        <div class="detail-content">
            <div class="detail-header">
                <p style="color: var(--primary); font-weight: 600; margin-bottom: 10px;">${recipe.difficulty} Level · Perfect for Dinner</p>
                <h1>${recipe.name}</h1>
                <div class="detail-stats">
                    <div class="stat-box">
                        <span class="stat-value">${recipe.time}</span>
                        <span class="stat-label">Prep Time</span>
                    </div>
                    <div class="stat-box">
                        <span class="stat-value">${recipe.servings}</span>
                        <span class="stat-label">Servings</span>
                    </div>
                    <div class="stat-box">
                        <span class="stat-value">${recipe.calories}</span>
                        <span class="stat-label">Calories</span>
                    </div>
                    <div class="stat-box">
                        <span class="stat-value">${recipe.rating}</span>
                        <span class="stat-label">Rating</span>
                    </div>
                </div>
            </div>

            <div class="detail-grid">
                <div class="ingredients">
                    <h3>Ingredients</h3>
                    <ul>
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>
                <div class="instructions">
                    <h3>Cooking Steps</h3>
                    ${recipe.instructions.map((step, index) => `
                        <div class="step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-text">${step}</div>
                        </div>
                    `).join('')}
                    <div class="tips-section">
                        <h3>Pro Chef Tip</h3>
                        <p>${recipe.tips}</p>
                    </div>
                    <div class="nutritional-info" style="margin-top: 40px; opacity: 0.7; font-size: 0.9rem;">
                        <p><strong>Note:</strong> Nutritional values are approximate. Spice level can be adjusted by varying the amount of red chili powder.</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('recipe-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Theme Logic
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-toggle i');
    if (theme === 'dark') {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}

// Navbar scroll effect
function initScrollNavbar() {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}
