/**
 * Cal AI Nutrition Dashboard - Main Application
 * Handles data visualization, user interaction, and API integration
 */

// ========================================
// Application State
// ========================================
const AppState = {
    currentView: 'dashboard',
    goals: {
        calories: 2000,
        protein: 150,
        carbs: 250,
        fats: 65
    },
    currentData: {
        todayCalories: 0,
        todayProtein: 0,
        todayCarbs: 0,
        todayFats: 0,
        meals: []
    },
    editingMeal: null,
    goalType: null
};

// ========================================
// Sample Data (Simulates Google Sheets Data)
// ========================================
const SampleData = {
    user: {
        name: 'John Silva',
        userId: '123456789',
        goals: {
            calories: 2000,
            protein: 150
        }
    },
    meals: [
        {
            id: 1,
            title: 'Chicken Breast with Rice',
            description: 'Grilled chicken breast with white rice and vegetables',
            time: '08:30 AM',
            date: new Date().toISOString().split('T')[0],
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop',
            calories: 485,
            protein: 42,
            carbs: 55,
            fats: 8
        },
        {
            id: 2,
            title: 'Greek Yogurt & Berries',
            description: 'Plain Greek yogurt with mixed berries and honey',
            time: '11:15 AM',
            date: new Date().toISOString().split('T')[0],
            image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop',
            calories: 220,
            protein: 18,
            carbs: 28,
            fats: 4
        },
        {
            id: 3,
            title: 'Salmon Salad',
            description: 'Baked salmon with mixed green salad and avocado',
            time: '2:30 PM',
            date: new Date().toISOString().split('T')[0],
            image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300&h=300&fit=crop',
            calories: 520,
            protein: 35,
            carbs: 12,
            fats: 38
        },
        {
            id: 4,
            title: 'Protein Shake',
            description: 'Whey protein shake with banana',
            time: '5:00 PM',
            date: new Date().toISOString().split('T')[0],
            image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=300&h=300&fit=crop',
            calories: 280,
            protein: 30,
            carbs: 25,
            fats: 3
        },
        {
            id: 5,
            title: 'Oatmeal with Almonds',
            description: 'Rolled oats with almond butter and banana',
            time: 'Yesterday',
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=300&h=300&fit=crop',
            calories: 380,
            protein: 12,
            carbs: 48,
            fats: 14
        },
        {
            id: 6,
            title: 'Turkey Wrap',
            description: 'Whole wheat wrap with turkey, lettuce, and cheese',
            time: 'Yesterday',
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=300&fit=crop',
            calories: 420,
            protein: 28,
            carbs: 35,
            fats: 16
        }
    ],
    weeklyData: [
        { day: 'Mon', calories: 1850, protein: 142, goal: true },
        { day: 'Tue', calories: 2100, protein: 158, goal: true },
        { day: 'Wed', calories: 1950, protein: 135, goal: false },
        { day: 'Thu', calories: 0, protein: 0, goal: false, today: true },
        { day: 'Fri', calories: 0, protein: 0, goal: false },
        { day: 'Sat', calories: 0, protein: 0, goal: false },
        { day: 'Sun', calories: 0, protein: 0, goal: false }
    ]
};

// ========================================
// DOM Elements
// ========================================
const DOM = {
    currentDate: document.getElementById('currentDate'),
    calorieGoal: document.getElementById('calorieGoal'),
    proteinGoal: document.getElementById('proteinGoal'),
    caloriesValue: document.querySelector('.calories-value'),
    proteinValue: document.querySelector('.protein-value'),
    carbsValue: document.getElementById('carbsValue'),
    fatsValue: document.getElementById('fatsValue'),
    remainingCalories: document.getElementById('remainingCalories'),
    remainingProtein: document.getElementById('remainingProtein'),
    recentMealsList: document.getElementById('recentMealsList'),
    mealsGallery: document.getElementById('mealsGallery'),
    weekGrid: document.getElementById('weekGrid'),
    calorieChart: document.getElementById('calorieChart'),
    macroPieChart: document.getElementById('macroPieChart'),
    syncBtn: document.getElementById('syncBtn'),
    toast: document.getElementById('toast'),
    // Modals
    goalModal: document.getElementById('goalModal'),
    mealModal: document.getElementById('mealModal'),
    // Settings
    userName: document.getElementById('userName'),
    userId: document.getElementById('userId'),
    settingCalorieGoal: document.getElementById('settingCalorieGoal'),
    settingProteinGoal: document.getElementById('settingProteinGoal')
};

// ========================================
// Chart Instances
// ========================================
let calorieChart = null;
let macroPieChart = null;

// ========================================
// Initialization
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    updateDate();
    loadData();
});

function initializeApp() {
    // Load goals from localStorage or use defaults
    const savedGoals = localStorage.getItem('calAI_goals');
    if (savedGoals) {
        AppState.goals = JSON.parse(savedGoals);
    }

    // Update UI with goals
    updateGoalDisplays();

    // Initialize charts
    initializeCharts();
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item, .sidebar-item').forEach(item => {
        item.addEventListener('click', () => {
            const view = item.dataset.view;
            switchView(view);
        });
    });

    // Sync button
    DOM.syncBtn.addEventListener('click', syncData);

    // View all button
    document.querySelectorAll('.view-all-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            switchView(view);
        });
    });

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            filterMeals(tab.dataset.filter);
        });
    });

    // Period select
    document.getElementById('periodSelect')?.addEventListener('change', updateCharts);

    // Goal preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const calories = parseInt(btn.dataset.calories);
            const protein = parseInt(btn.dataset.protein);
            updateGoals(calories, protein);

            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            showToast('Goals updated successfully');
        });
    });

    // Goal modal presets
    document.querySelectorAll('.modal-presets .preset-value').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal-presets .preset-value').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('goalInput').value = btn.dataset.value;
        });
    });

    // Close modals on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
}

// ========================================
// View Management
// ========================================
function switchView(viewName) {
    // Update nav items
    document.querySelectorAll('.nav-item, .sidebar-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.view === viewName) {
            item.classList.add('active');
        }
    });

    // Update views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(viewName)?.classList.add('active');

    AppState.currentView = viewName;

    // Trigger chart animations when switching to analytics
    if (viewName === 'analytics') {
        setTimeout(() => {
            updateCharts();
        }, 100);
    }
}

// ========================================
// Data Management
// ========================================
function loadData() {
    // Simulate loading from Google Sheets
    const todayMeals = SampleData.meals.filter(m => m.date === new Date().toISOString().split('T')[0]);

    AppState.currentData.meals = SampleData.meals;
    AppState.currentData.todayMeals = todayMeals;

    // Calculate totals
    let totals = { calories: 0, protein: 0, carbs: 0, fats: 0 };
    todayMeals.forEach(meal => {
        totals.calories += meal.calories;
        totals.protein += meal.protein;
        totals.carbs += meal.carbs;
        totals.fats += meal.fats;
    });

    AppState.currentData.todayCalories = totals.calories;
    AppState.currentData.todayProtein = totals.protein;
    AppState.currentData.todayCarbs = totals.carbs;
    AppState.currentData.todayFats = totals.fats;

    // Update UI
    updateDashboard(totals);
    renderRecentMeals(todayMeals);
    renderMealsGallery(SampleData.meals);
    renderWeekGrid();
}

function syncData() {
    const btn = DOM.syncBtn;
    btn.classList.add('syncing');
    btn.querySelector('span').textContent = 'Syncing...';

    // Simulate API call
    setTimeout(() => {
        loadData();
        btn.classList.remove('syncing');
        btn.querySelector('span').textContent = 'Sync';
        showToast('Data synced successfully');
    }, 1500);
}

// ========================================
// Dashboard Updates
// ========================================
function updateDashboard(totals) {
    const { calories, protein, carbs, fats } = totals;
    const calorieGoal = AppState.goals.calories;
    const proteinGoal = AppState.goals.protein;

    // Update calorie ring
    const calorieProgress = Math.min(calories / calorieGoal, 1);
    const calorieOffset = 597 * (1 - calorieProgress);
    document.querySelector('.calories-fill').style.strokeDashoffset = calorieOffset;
    document.querySelector('.calories-fill').setAttribute('data-progress', Math.round(calorieProgress * 100));

    // Color based on progress
    const calorieCircle = document.querySelector('.calories-fill');
    if (calorieProgress >= 1) {
        calorieCircle.style.stroke = '#EF4444';
    } else if (calorieProgress >= 0.9) {
        calorieCircle.style.stroke = '#F59E0B';
    } else {
        calorieCircle.style.stroke = '#10B981';
    }

    DOM.caloriesValue.textContent = calories;

    // Update protein ring
    const proteinProgress = Math.min(protein / proteinGoal, 1);
    const proteinOffset = 490 * (1 - proteinProgress);
    document.querySelector('.protein-fill').style.strokeDashoffset = proteinOffset;

    DOM.proteinValue.textContent = protein;

    // Update macros
    DOM.carbsValue.textContent = carbs;
    DOM.fatsValue.textContent = fats;

    // Update macro bars (assuming reference values)
    const carbsBar = document.querySelector('.carbs-fill');
    const fatsBar = document.querySelector('.fats-fill');
    carbsBar.style.width = Math.min((carbs / 250) * 100, 100) + '%';
    fatsBar.style.width = Math.min((fats / 65) * 100, 100) + '%';

    // Update remaining budget
    const remainingCal = Math.max(calorieGoal - calories, 0);
    const remainingProt = Math.max(proteinGoal - protein, 0);
    DOM.remainingCalories.textContent = remainingCal;
    DOM.remainingProtein.textContent = remainingProt;

    // Change color if over budget
    if (calories > calorieGoal) {
        DOM.remainingCalories.textContent = calories - calorieGoal;
        DOM.remainingCalories.parentElement.querySelector('.budget-value').style.color = '#EF4444';
    } else {
        DOM.remainingCalories.parentElement.querySelector('.budget-value').style.color = '#10B981';
    }
}

function updateGoalDisplays() {
    const { calories, protein } = AppState.goals;
    DOM.calorieGoal.textContent = calories;
    DOM.proteinGoal.textContent = protein;
    DOM.settingCalorieGoal.textContent = calories;
    DOM.settingProteinGoal.textContent = protein;
}

function updateGoals(calories, protein) {
    AppState.goals.calories = calories;
    AppState.goals.protein = protein;

    // Save to localStorage
    localStorage.setItem('calAI_goals', JSON.stringify(AppState.goals));

    updateGoalDisplays();
    loadData();
}

// ========================================
// Meal Rendering
// ========================================
function renderRecentMeals(meals) {
    if (meals.length === 0) {
        DOM.recentMealsList.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                </svg>
                <p>No meals logged today.<br>Start tracking via Telegram!</p>
            </div>
        `;
        return;
    }

    const recentMeals = meals.slice(0, 4);
    DOM.recentMealsList.innerHTML = recentMeals.map(meal => `
        <div class="meal-item" onclick="openMealEdit(${meal.id})">
            <img class="meal-image" src="${meal.image}" alt="${meal.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23f3f4f6%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%239ca3af%22 font-size=%2240%22>🍽️</text></svg>'">
            <div class="meal-info">
                <span class="meal-title">${meal.title}</span>
                <span class="meal-meta">${meal.time}</span>
                <div class="meal-macros">
                    <span class="macro-tag calories">🔥 ${meal.calories} kcal</span>
                    <span class="macro-tag protein">💪 ${meal.protein}g</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderMealsGallery(meals) {
    DOM.mealsGallery.innerHTML = meals.map(meal => `
        <div class="meal-card" onclick="openMealEdit(${meal.id})">
            <img class="meal-card-image" src="${meal.image}" alt="${meal.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23f3f4f6%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%239ca3af%22 font-size=%2240%22>🍽️</text></svg>'">
            <div class="meal-card-content">
                <span class="meal-card-title">${meal.title}</span>
                <div class="meal-card-meta">
                    <span>${meal.date === new Date().toISOString().split('T')[0] ? 'Today' : meal.date}</span>
                    <span>${meal.time}</span>
                </div>
                <div class="meal-card-macros">
                    <span style="color: #10B981">🔥 ${meal.calories}</span>
                    <span style="color: #3B82F6">💪 ${meal.protein}g</span>
                </div>
            </div>
        </div>
    `).join('');
}

function filterMeals(filter) {
    let filteredMeals = SampleData.meals;
    const today = new Date().toISOString().split('T')[0];
    const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];

    switch (filter) {
        case 'today':
            filteredMeals = SampleData.meals.filter(m => m.date === today);
            break;
        case 'week':
            filteredMeals = SampleData.meals.filter(m => m.date >= weekAgo);
            break;
        default:
            filteredMeals = SampleData.meals;
    }

    renderMealsGallery(filteredMeals);
}

// ========================================
// Week Grid
// ========================================
function renderWeekGrid() {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date().getDay();

    DOM.weekGrid.innerHTML = SampleData.weeklyData.map((data, index) => {
        const isToday = index === today;
        const isOver = data.calories > AppState.goals.calories;
        const displayCalories = data.calories || '-';

        return `
            <div class="week-day ${isToday ? 'today' : ''}">
                <div class="week-day-name">${days[index]}</div>
                <div class="week-day-value ${isOver ? 'over' : ''}">${displayCalories}</div>
            </div>
        `;
    }).join('');
}

// ========================================
// Charts
// ========================================
function initializeCharts() {
    // Calorie Chart
    const calorieCtx = DOM.calorieChart.getContext('2d');
    calorieChart = new Chart(calorieCtx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Calories',
                data: SampleData.weeklyData.map(d => d.calories),
                backgroundColor: SampleData.weeklyData.map(d =>
                    d.calories > AppState.goals.calories ? '#EF4444' : '#10B981'
                ),
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#E5E7EB'
                    },
                    ticks: {
                        font: {
                            family: 'JetBrains Mono'
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Macro Pie Chart
    const pieCtx = DOM.macroPieChart.getContext('2d');
    macroPieChart = new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: ['Protein', 'Carbs', 'Fats'],
            datasets: [{
                data: [30, 45, 25],
                backgroundColor: ['#3B82F6', '#F59E0B', '#EF4444'],
                borderWidth: 0,
                cutout: '70%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    // Update macro totals
    document.getElementById('totalProtein').textContent = '30';
    document.getElementById('totalCarbs').textContent = '45';
    document.getElementById('totalFats').textContent = '25';

    // Update goal achievement circles
    updateGoalAchievement();
}

function updateCharts() {
    const period = parseInt(document.getElementById('periodSelect').value);

    // Update calorie chart
    if (calorieChart) {
        calorieChart.data.datasets[0].data = SampleData.weeklyData.map(d => d.calories);
        calorieChart.data.datasets[0].backgroundColor = SampleData.weeklyData.map(d =>
            d.calories > AppState.goals.calories ? '#EF4444' : '#10B981'
        );
        calorieChart.update();
    }

    // Update pie chart with current data
    if (macroPieChart) {
        const totalProtein = AppState.currentData.todayProtein || 30;
        const totalCarbs = AppState.currentData.todayCarbs || 45;
        const totalFats = AppState.currentData.todayFats || 25;

        macroPieChart.data.datasets[0].data = [totalProtein, totalCarbs, totalFats];
        macroPieChart.update();

        // Update totals display
        document.getElementById('totalProtein').textContent = totalProtein;
        document.getElementById('totalCarbs').textContent = totalCarbs;
        document.getElementById('totalFats').textContent = totalFats;
    }

    updateGoalAchievement();
}

function updateGoalAchievement() {
    const days = SampleData.weeklyData.filter(d => d.calories > 0).length;
    const calorieGoalsMet = SampleData.weeklyData.filter(d => d.goal && d.calories > 0).length;
    const proteinGoalsMet = SampleData.weeklyData.filter(d => d.goal && d.protein > 0).length;

    const caloriePercent = days > 0 ? Math.round((calorieGoalsMet / days) * 100) : 0;
    const proteinPercent = days > 0 ? Math.round((proteinGoalsMet / days) * 100) : 0;

    // Update calorie circle
    const calorieCircle = document.getElementById('calorieGoalCircle');
    calorieCircle.style.background = `conic-gradient(#10B981 ${caloriePercent * 3.6}deg, #E5E7EB 0deg)`;
    calorieCircle.querySelector('.goal-percent').textContent = caloriePercent + '%';

    // Update protein circle
    const proteinCircle = document.getElementById('proteinGoalCircle');
    proteinCircle.style.background = `conic-gradient(#3B82F6 ${proteinPercent * 3.6}deg, #E5E7EB 0deg)`;
    proteinCircle.querySelector('.goal-percent').textContent = proteinPercent + '%';
}

// ========================================
// Modal Functions
// ========================================
function openGoalModal(type) {
    AppState.goalType = type;
    const modal = DOM.goalModal;
    const input = document.getElementById('goalInput');
    const title = document.getElementById('modalTitle');
    const label = document.getElementById('modalLabel');
    const unit = document.getElementById('modalUnit');

    if (type === 'calories') {
        title.textContent = 'Edit Calorie Goal';
        label.textContent = 'Daily Calorie Target';
        unit.textContent = 'kcal';
        input.value = AppState.goals.calories;
    } else {
        title.textContent = 'Edit Protein Goal';
        label.textContent = 'Daily Protein Target';
        unit.textContent = 'g';
        input.value = AppState.goals.protein;
    }

    modal.classList.add('active');
}

function closeGoalModal() {
    DOM.goalModal.classList.remove('active');
    AppState.goalType = null;
}

function saveGoal() {
    const value = parseInt(document.getElementById('goalInput').value);

    if (AppState.goalType === 'calories') {
        AppState.goals.calories = value;
    } else {
        AppState.goals.protein = value;
    }

    // Save to localStorage
    localStorage.setItem('calAI_goals', JSON.stringify(AppState.goals));

    updateGoalDisplays();
    loadData();
    closeGoalModal();
    showToast('Goal updated successfully');
}

function openMealEdit(mealId) {
    const meal = SampleData.meals.find(m => m.id === mealId);
    if (!meal) return;

    AppState.editingMeal = meal;

    document.getElementById('mealEditImage').src = meal.image;
    document.getElementById('mealEditTitle').textContent = meal.title;
    document.getElementById('mealEditTime').textContent = meal.time;
    document.getElementById('editCalories').value = meal.calories;
    document.getElementById('editProtein').value = meal.protein;
    document.getElementById('editCarbs').value = meal.carbs;
    document.getElementById('editFats').value = meal.fats;

    DOM.mealModal.classList.add('active');
}

function closeMealModal() {
    DOM.mealModal.classList.remove('active');
    AppState.editingMeal = null;
}

function saveMeal() {
    if (!AppState.editingMeal) return;

    // Update local data
    AppState.editingMeal.calories = parseInt(document.getElementById('editCalories').value);
    AppState.editingMeal.protein = parseInt(document.getElementById('editProtein').value);
    AppState.editingMeal.carbs = parseInt(document.getElementById('editCarbs').value);
    AppState.editingMeal.fats = parseInt(document.getElementById('editFats').value);

    // TODO: Send update to n8n webhook

    loadData();
    closeMealModal();
    showToast('Meal updated successfully');
}

function deleteMeal() {
    if (!AppState.editingMeal) return;

    // Remove from local data
    const index = SampleData.meals.findIndex(m => m.id === AppState.editingMeal.id);
    if (index > -1) {
        SampleData.meals.splice(index, 1);
    }

    // TODO: Send delete to n8n webhook

    loadData();
    closeMealModal();
    showToast('Meal deleted');
}

// ========================================
// Utility Functions
// ========================================
function updateDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    DOM.currentDate.textContent = new Date().toLocaleDateString('en-US', options);
}

function showToast(message) {
    const toast = DOM.toast;
    toast.querySelector('.toast-message').textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Make functions globally accessible
window.openGoalModal = openGoalModal;
window.closeGoalModal = closeGoalModal;
window.saveGoal = saveGoal;
window.openMealEdit = openMealEdit;
window.closeMealModal = closeMealModal;
window.saveMeal = saveMeal;
window.deleteMeal = deleteMeal;
