// Функция для правильного склонения слова "балл"
function getBallWordForm(number) {
    let lastTwoDigits = number % 100;
    let lastDigit = number % 10;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return 'баллов';
    }
    if (lastDigit === 1) {
        return 'балл';
    }
    if (lastDigit >= 2 && lastDigit <= 4) {
        return 'балла';
    }
    return 'баллов';
}


document.addEventListener('DOMContentLoaded', () => {
    const session = JSON.parse(localStorage.getItem('currentUser'));
    const navLinks = document.getElementById('navLinks');

    // Динамическая шапка
    if (session) {
        navLinks.innerHTML = `<a href="tests.html">Тесты</a><a href="profile.html"> ${session.username}</a><button class="btn-logout">Выйти</button>`;
    } else {
        navLinks.innerHTML = `<a href="tests.html">Тесты</a><a href="login.html">Войти</a><a href="register.html" class="btn-nav">Регистрация</a>`;
    }

    // Вопросы Шкалы тревоги Бека (21 симптом)
    const questions = [
        "Онемение или покалывание в теле",
        "Ощущение жара",
        "Дрожь в ногах",
        "Неспособность расслабиться",
        "Страх, что произойдёт что-то плохое",
        "Головокружение или лёгкость в голове",
        "Учащённое сердцебиение",
        "Неустойчивость",
        "Ощущение ужаса",
        "Нервозность",
        "Дрожь в руках",
        "Ощущение удушья",
        "Шаткость при ходьбе",
        "Страх утраты контроля",
        "Затруднённое дыхание",
        "Страх смерти",
        "Испуг",
        "Расстройство пищеварения",
        "Обмороки",
        "Приливы крови к лицу",
        "Повышенная потливость (не от жары)"
    ];

    const container = document.getElementById('questionsContainer');
    const TEST_KEY = 'beck_draft';

    // Генерация вопросов
    questions.forEach((text, index) => {
        const qNum = index + 1;
        const div = document.createElement('div');
        div.className = 'question-item';
        div.innerHTML = `
            <p class="question-text"><strong>${qNum}.</strong> ${text}</p>
            <div class="options-grid">
                ${[0,1,2,3].map(v => `
                    <label class="option-label">
                        <input type="radio" name="q${qNum}" value="${v}" required>
                        <span class="option-value">${v}</span>
                    </label>
                `).join('')}
            </div>
        `;
        container.appendChild(div);
    });

    // Восстановление черновика
    const draft = JSON.parse(localStorage.getItem(TEST_KEY) || '{}');
    if (draft.answers) {
        for (const [qName, val] of Object.entries(draft.answers)) {
            const radio = document.querySelector(`input[name="${qName}"][value="${val}"]`);
            if (radio) radio.checked = true;
        }
    }

    // Автосохранение черновика
    let saveTimer;
    container.addEventListener('change', (e) => {
        if (e.target.type === 'radio') {
            clearTimeout(saveTimer);
            saveTimer = setTimeout(() => {
                const currentAnswers = {};
                document.querySelectorAll('#beckForm input[type="radio"]:checked').forEach(r => {
                    currentAnswers[r.name] = r.value;
                });
                localStorage.setItem(TEST_KEY, JSON.stringify({ answers: currentAnswers }));
            }, 500);
        }
    });

    // Завершение теста
    document.getElementById('beckForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const allAnswered = document.querySelectorAll('#beckForm input[type="radio"]:checked').length === 21;
        if (!allAnswered) return alert('Пожалуйста, ответьте на все вопросы');

        let total = 0;
        
        // Собираем детальные ответы для истории
        let detailedAnswers = [];
        questions.forEach((qText, index) => {
            const qNum = index + 1;
            const selected = document.querySelector(`input[name="q${qNum}"]:checked`);
            const val = selected ? parseInt(selected.value) : 0;
            total += val;
            
            detailedAnswers.push({
                question: qText,
                userScore: val
            });
        });

        let level, colorClass;
        if (total <= 21) { level = 'Низкий уровень тревожности'; colorClass = 'score-low'; }
        else if (total <= 35) { level = 'Средний уровень тревожности'; colorClass = 'score-medium'; }
        else { level = 'Высокий уровень тревожности — рекомендуется обратиться к специалисту'; colorClass = 'score-high'; }

        // 🔥 Выводим число и правильное слово "балл"
        document.getElementById('scoreValue').textContent = total;
        document.getElementById('scoreWord').textContent = getBallWordForm(total);
        
        document.getElementById('scoreText').textContent = level;
        document.getElementById('scoreCircle').className = `score-circle ${colorClass}`;
        document.getElementById('beckForm').style.display = 'none';
        document.getElementById('resultBlock').style.display = 'block';

        const statusEl = document.getElementById('saveStatus');
        if (session?.id) {
            const results = JSON.parse(localStorage.getItem('testResults') || '[]');
            results.push({
                id: Date.now(),
                userId: session.id,
                testName: 'Шкала тревоги Бека (BAI)',
                score: total, 
                maxScore: 63,
                level,
                date: new Date().toLocaleDateString('ru-RU'),
                details: detailedAnswers
            });
            localStorage.setItem('testResults', JSON.stringify(results));
            statusEl.textContent = 'Результат сохранён';
            statusEl.className = 'save-status success';
        } else {
            statusEl.textContent = 'Вы не авторизованы, результат не сохранён.';
            statusEl.className = 'save-status warning';
        }
        statusEl.style.display = 'block';
        localStorage.removeItem(TEST_KEY);
    });

    // Выход
    document.addEventListener('click', (e) => {
        if (e.target.closest('.btn-logout')) {
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        }
    });
});








// //  // Вопросы Шкалы тревоги Бека (21 симптом)
// //     const questions = [
// //         "Онемение или покалывание в теле",
// //         "Ощущение жара",
// //         "Дрожь в ногах",
// //         "Неспособность расслабиться",
// //         "Страх, что произойдёт что-то плохое",
// //         "Головокружение или лёгкость в голове",
// //         "Учащённое сердцебиение",
// //         "Неустойчивость",
// //         "Ощущение ужаса",
// //         "Нервозность",
// //         "Дрожь в руках",
// //         "Ощущение удушья",
// //         "Шаткость при ходьбе",
// //         "Страх утраты контроля",
// //         "Затруднённое дыхание",
// //         "Страх смерти",
// //         "Испуг",
// //         "Расстройство пищеварения",
// //         "Обмороки",
// //         "Приливы крови к лицу",
// //         "Повышенная потливость (не от жары)"
// //     ];

