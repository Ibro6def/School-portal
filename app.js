let currentRole = 'student';

// Проверка роли при загрузке
document.addEventListener('DOMContentLoaded', () => {
    const savedRole = localStorage.getItem('userRole');
    if (savedRole) {
        setRole(savedRole);
    }
});

function setRole(role) {
    currentRole = role;
    localStorage.setItem('userRole', role);

    const loginScreen = document.getElementById('login-screen');
    if (loginScreen) loginScreen.style.display = 'none';

    // Элементы интерфейса
    const goals = document.getElementById('goals');
    const rating = document.getElementById('rating'); // Блок Топ-5
    const performance = document.getElementById('academic-performance'); // Блок с предметами
    const roleTitle = document.getElementById('role-title');
    const aiText = document.querySelector('.ai-chat-body .message.ai');

    // Очистка старых мероприятий (чтобы не дублировались)
    const oldEvents = document.getElementById('events-section');
    if (oldEvents) oldEvents.remove();

    // СКРЫВАЕМ УСПЕВАЕМОСТЬ ДЛЯ ВСЕХ, КРОМЕ УЧЕНИКА
    if (role === 'student') {
        if (rating) rating.style.display = 'block';
        if (performance) performance.style.display = 'block';
    } else {
        if (rating) rating.style.display = 'none';
        if (performance) performance.style.display = 'none';
    }

    // Настройка контента под роли
    switch(role) {
        case 'teacher':
            roleTitle.innerText = "Aqbobek Учитель";
            goals.innerHTML = `
                <h3>📝 Инструменты учителя</h3>
                <button class="action-btn" style="background:#27ae60; color:white; border:none; padding:10px; border-radius:5px; cursor:pointer;">➕ Поставить оценку</button>
                <button class="action-btn" style="padding:10px; margin-left:5px;">Создать СОР/СОЧ</button>`;
            aiText.innerText = "Здравствуйте, коллега! Нужна помощь с аналитикой класса?";
            break;

        case 'parent':
            roleTitle.innerText = "Aqbobek Родитель";
            goals.innerHTML = `
                <h3>📉 Аналитика и советы</h3>
                <div style="background: #fff8e1; border-left: 5px solid #f1c40f; padding: 15px;">
                    <b>Совет ИИ:</b> Ибраһим Ж. делает успехи. Рекомендуем поработать с тайм-менеджментом.
                </div>`;
            aiText.innerText = "Ваш ребенок стабилен в учебе. Есть вопросы по оценкам?";
            break;

        case 'admin':
            roleTitle.innerText = "Aqbobek Администратор";
            goals.innerHTML = `
                <h3>📅 Создать мероприятие</h3>
                <input type="text" id="eventName" placeholder="Название" style="padding:8px; width:200px;">
                <input type="date" id="eventDate" style="padding:8px;">
                <button onclick="addEvent()" style="background:#3498db; color:white; border:none; padding:10px; border-radius:5px;">Опубликовать</button>`;
            aiText.innerText = "Все системы школы работают штатно. Качество знаний: 74%.";
            break;

        default: // student
            roleTitle.innerText = "Aqbobek Ученик";
            goals.innerHTML = `<h3>🎯 Мои цели</h3><ul><li>Подготовиться к IELTS</li></ul>`;
            
            // Показываем мероприятия только ученику
            const evSection = document.createElement('section');
            evSection.id = "events-section";
            evSection.className = "card";
            evSection.innerHTML = `<h3>📅 Школьные мероприятия</h3><div id="events-container"></div>`;
            if (performance) performance.after(evSection);
            renderEvents();
            aiText.innerText = "Привет, Ибраһим! Твой GPA: 4.8. Давай к новым целям?";
    }
}

// Вспомогательные функции (Мероприятия, Выход)
function addEvent() {
    const name = document.getElementById('eventName').value;
    const date = document.getElementById('eventDate').value;
    if (!name || !date) return alert("Заполни поля!");
    const events = JSON.parse(localStorage.getItem('schoolEvents') || '[]');
    events.push({ name, date });
    localStorage.setItem('schoolEvents', JSON.stringify(events));
    alert("Добавлено!");
}

function renderEvents() {
    const container = document.getElementById('events-container');
    if (!container) return;
    const events = JSON.parse(localStorage.getItem('schoolEvents') || '[]');
    container.innerHTML = events.map(e => `<div style="border-left:3px solid #3498db; padding:5px 10px; margin:5px 0;">${e.name} — ${e.date}</div>`).join('') || "Нет событий.";
}

function logout() {
    localStorage.removeItem('userRole');
    location.reload();
}