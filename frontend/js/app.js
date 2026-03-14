document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initLucide();
    renderMeals();
    renderWorkouts();
    initCharts();
});

// Navigation Controller
const initNavigation = () => {
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    const sections = document.querySelectorAll('.page-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const pageId = item.getAttribute('data-page');
            
            // Update Active Nav
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Switch sections
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === pageId) {
                    section.classList.add('active');
                    if (pageId === 'analytics') initAnalyticsCharts();
                }
            });
        });
    });
};

// Theme Controller
const initTheme = () => {
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    
    // Check saved theme
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeUI(currentTheme);

    themeBtn.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeUI(newTheme);
    });
};

const updateThemeUI = (theme) => {
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    if (theme === 'dark') {
        themeIcon.setAttribute('data-lucide', 'sun');
        themeText.innerText = 'Light Mode';
    } else {
        themeIcon.setAttribute('data-lucide', 'moon');
        themeText.innerText = 'Dark Mode';
    }
    lucide.createIcons();
};

// Render Nutrition Data
const renderMeals = () => {
    const mealList = document.getElementById('meal-list');
    if (!mealList) return;

    mealList.innerHTML = window.mockData.meals.map(meal => `
        <div class="glass-card animate-fade">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                    <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">${meal.name}</h4>
                    <span class="badge" style="background: rgba(16, 185, 129, 0.1); color: var(--primary); padding: 4px 10px; border-radius: 8px; font-size: 0.75rem;">${meal.type}</span>
                </div>
                <i data-lucide="${meal.icon}" style="color: var(--primary);"></i>
            </div>
            <div style="margin-top: 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div style="text-align: center; background: rgba(0,0,0,0.03); padding: 0.5rem; border-radius: 12px;">
                    <p style="font-size: 0.7rem; opacity: 0.7;">Protein</p>
                    <p style="font-weight: 700; color: var(--primary);">${meal.protein}g</p>
                </div>
                <div style="text-align: center; background: rgba(0,0,0,0.03); padding: 0.5rem; border-radius: 12px;">
                    <p style="font-size: 0.7rem; opacity: 0.7;">Calories</p>
                    <p style="font-weight: 700;">${meal.calories}</p>
                </div>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
};

// Render Workout Data
const renderWorkouts = () => {
    const workoutList = document.getElementById('workout-list');
    if (!workoutList) return;

    workoutList.innerHTML = window.mockData.exercises.map(ex => `
        <div class="glass-card animate-fade">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h4 style="font-size: 1.1rem;">${ex.name}</h4>
                <i data-lucide="${ex.icon}" style="color: var(--primary);"></i>
            </div>
            <div style="margin-top: 1.5rem; display: flex; gap: 1rem; font-size: 0.85rem; color: var(--text-muted);">
                ${ex.duration ? `<span><i data-lucide="clock" size="14"></i> ${ex.duration}</span>` : ''}
                ${ex.sets ? `<span><i data-lucide="layers" size="14"></i> ${ex.sets}</span>` : ''}
                <span><i data-lucide="flame" size="14"></i> ${ex.calories}kcal</span>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
};

// Charts Initialization
const initCharts = () => {
    const weightCtx = document.getElementById('weightChart').getContext('2d');
    new Chart(weightCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Weight',
                data: [78.5, 78.2, 78.0, 77.8, 77.5, 77.3, 77.1],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: 'rgba(0,0,0,0.05)' } },
                x: { grid: { display: false } }
            }
        }
    });
};

// Wellness Analytics Charts
let activityChart, calorieChart;
const initAnalyticsCharts = () => {
    if (activityChart) activityChart.destroy();
    if (calorieChart) calorieChart.destroy();

    const actCtx = document.getElementById('activityChart').getContext('2d');
    activityChart = new Chart(actCtx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Vigor',
                data: [45, 60, 30, 90, 45, 120, 60],
                backgroundColor: 'rgba(16, 185, 129, 0.6)',
                borderRadius: 8
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: 'rgba(0,0,0,0.05)' } },
                x: { grid: { display: false } }
            }
        }
    });

    const calCtx = document.getElementById('calorieBreakdownChart').getContext('2d');
    calorieChart = new Chart(calCtx, {
        type: 'doughnut',
        data: {
            labels: ['Protein', 'Carbs', 'Fats'],
            datasets: [{
                data: [35, 40, 25],
                backgroundColor: ['#10b981', '#3b82f6', '#f59e0b'],
                borderWidth: 0
            }]
        },
        options: {
            plugins: { legend: { position: 'bottom' } }
        }
    });
};

// Meditation Timer
let meditationInterval;
let isMeditationRunning = false;
let timeLeft = 300;

window.toggleMeditation = () => {
    const btn = document.getElementById('med-btn');
    const circle = document.getElementById('breathe-circle');
    const timerDisplay = document.getElementById('med-timer');

    if (isMeditationRunning) {
        clearInterval(meditationInterval);
        btn.innerText = 'Start Session';
        circle.classList.remove('active');
        isMeditationRunning = false;
    } else {
        isMeditationRunning = true;
        btn.innerText = 'Stop Session';
        circle.classList.add('active');
        
        meditationInterval = setInterval(() => {
            if (timeLeft <= 0) {
                clearInterval(meditationInterval);
                alert("Deep breath complete. You are restored.");
                resetMeditation();
                return;
            }
            timeLeft--;
            const mins = Math.floor(timeLeft / 60);
            const secs = timeLeft % 60;
            timerDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            
            if (timeLeft % 8 >= 4) circle.innerText = 'Exhale';
            else circle.innerText = 'Inhale';
        }, 1000);
    }
};

const resetMeditation = () => {
    timeLeft = 300;
    document.getElementById('med-timer').innerText = '05:00';
    document.getElementById('med-btn').innerText = 'Start Session';
    document.getElementById('breathe-circle').classList.remove('active');
    isMeditationRunning = false;
};

// Lucide Icons Helper
const initLucide = () => {
    lucide.createIcons();
};
