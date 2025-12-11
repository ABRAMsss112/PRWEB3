// ====================================================================
// --- ДОПОМІЖНА ФУНКЦІЯ: ДОДАВАННЯ НУЛЯ ДЛЯ ФОРМАТУВАННЯ ---
// ====================================================================

/**
 * Додає нуль перед числом, якщо воно менше 10.
 * @param {number} value - Числове значення.
 * @returns {string} Відформатований рядок.
 */
function padZero(value) {
    return value < 10 ? '0' + value : String(value);
}


// ====================================================================
// --- ЗАВДАННЯ 1: СТВОРЕННЯ ТА ВИВЕДЕННЯ ДАТИ ---
// ====================================================================

// Створення об'єкта Date: 20 лютого (1) 2021, 3:12 ранку (місцевий час).
const specificDate = new Date(2021, 1, 20, 3, 12); 

// Виведення дати у DOM
document.getElementById('task1Output').textContent = 
    specificDate.toLocaleString();


// ====================================================================
// --- ЗАВДАННЯ 2: ВИЗНАЧЕННЯ ДНЯ ТИЖНЯ ---
// ====================================================================

/**
 * Повертає робочий день у короткому форматі ('ПН', 'ВТ', ...).
 * @param {Date} date - Об'єкт Date.
 * @returns {string} Коротке позначення дня тижня.
 */
function getWeekDay(date) {
    // Масив днів, де індекс 0 відповідає неділі (date.getDay() == 0).
    const days = ['НД', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
    return days[date.getDay()];
}

// Тестування
const testDate2_1 = new Date(2025, 11, 11); // ЧТ
const testDate2_2 = new Date(2025, 11, 14); // НД

// Виведення результатів у DOM
document.getElementById('task2Output').innerHTML = 
    `Поточний день тижня: <strong>${getWeekDay(new Date())}</strong>`;
document.getElementById('task2Example1').textContent = 
    `11.12.2025 (Четвер): ${getWeekDay(testDate2_1)}`;
document.getElementById('task2Example2').textContent = 
    `14.12.2025 (Неділя): ${getWeekDay(testDate2_2)}`;


// ====================================================================
// --- ЗАВДАННЯ 3: ОСТАННІЙ ДЕНЬ МІСЯЦЯ ---
// ====================================================================

/**
 * Повертає останній день місяця (28, 29, 30 або 31).
 * @param {number} year - Чотиризначний рік.
 * @param {number} month - Місяць (0-11).
 * @returns {number} Номер останнього дня місяця.
 */
function getLastDayOfMonth(year, month) {
    // Створення 0-го дня наступного місяця повертає останній день поточного місяця.
    const date = new Date(year, month + 1, 0); 
    return date.getDate();
}

// Тестування
const lastDayFeb = getLastDayOfMonth(2020, 1); // Лютий 2020 (високосний)
const lastDayApr = getLastDayOfMonth(2023, 3); // Квітень 2023

// Виведення результатів у DOM
document.getElementById('task3Output').textContent = 
    `Останній день лютого 2020 року: ${lastDayFeb}`;
document.getElementById('task3Example').textContent = 
    `Останній день квітня 2023 року: ${lastDayApr}`;


// ====================================================================
// --- ЗАВДАННЯ 4: СЕКУНДИ ДО ЗАВТРА ---
// ====================================================================

/**
 * Повертає кількість секунд до наступного дня (00:00:00).
 * @returns {number} Кількість секунд.
 */
function getSecondsToTomorrow() {
    const now = new Date();
    
    // Створюємо об'єкт "Завтра, 00:00:00"
    const tomorrow = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1
    );
    
    // Різниця в мілісекундах / 1000 = секунди
    const diffMs = tomorrow.getTime() - now.getTime();
    
    return Math.round(diffMs / 1000);
}

// Виведення результатів у DOM
document.getElementById('task4Output').textContent = 
    `До завтра залишилось ${getSecondsToTomorrow()} секунд.`;


// ====================================================================
// --- ЗАВДАННЯ 5: ФОРМАТУВАННЯ ДАТИ ---
// ====================================================================

/**
 * Форматує дату залежно від часу, що минув.
 * @param {Date} date - Об'єкт Date.
 * @returns {string} Відформатований рядок.
 */
function formatDate(date) {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    
    const SEC = 1000;
    const MIN = 60 * SEC;
    const HOUR = 60 * MIN;
    
    // 1. Менше 1 секунди
    if (diffMs < SEC) {
        return "прямо зараз";
    }

    // 2. Менше 1 хвилини
    if (diffMs < MIN) {
        const secondsAgo = Math.floor(diffMs / SEC);
        return `${secondsAgo} сек. назад`;
    }
    
    // 3. Менше 1 години
    if (diffMs < HOUR) {
        const minutesAgo = Math.floor(diffMs / MIN);
        return `${minutesAgo} хв. назад`;
    }

    // 4. В іншому випадку: "DD.MM.YY HH:mm"
    const day = padZero(date.getDate());
    const month = padZero(date.getMonth() + 1);
    const year = String(date.getFullYear()).slice(-2);
    const hours = padZero(date.getHours());
    const minutes = padZero(date.getMinutes());
    
    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

// Тестування та виведення результатів у DOM
const now = new Date();
const testDates = [
    { label: "0.5 сек тому", date: new Date(now.getTime() - 500) },
    { label: "45 сек тому", date: new Date(now.getTime() - 45 * 1000) },
    { label: "20 хв тому", date: new Date(now.getTime() - 20 * 60 * 1000) },
    { label: "5 годин тому", date: new Date(now.getTime() - 5 * 60 * 60 * 1000) },
    { label: "Далека дата (31.12.21 10:00)", date: new Date(2021, 11, 31, 10, 0) }
];

let outputHTML = '';
testDates.forEach(item => {
    outputHTML += `<div>${item.label}: <strong>${formatDate(item.date)}</strong></div>`;
});

document.getElementById('task5Output').innerHTML = outputHTML;