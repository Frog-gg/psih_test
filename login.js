document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const submitBtn = document.getElementById('submitBtn');
    const globalMsg = document.getElementById('globalMessage');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    // Очистка ошибок при вводе
    emailInput.addEventListener('input', () => clearField(emailInput, emailError));
    passwordInput.addEventListener('input', () => {
        clearField(passwordInput, passwordError);
        globalMsg.style.display = 'none';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearField(emailInput, emailError);
        clearField(passwordInput, passwordError);
        globalMsg.style.display = 'none';

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Валидация
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showFieldError('Введите корректный email', emailInput, emailError);
            return;
        }
        if (password.length === 0) {
            showFieldError('Введите пароль', passwordInput, passwordError);
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Вход...';

        // Проверка в localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email);

        if (!user) {
            showMsg(' Пользователь с таким email не найден', 'error');
        } else if (user.password !== password) {
            showMsg(' Неверный пароль', 'error');
        } else {
            //  Успешный вход
            localStorage.setItem('currentUser', JSON.stringify({
                id: user.id,
                username: user.username,
                email: user.email
            }));
            showMsg(' Вход выполнен! Переход...', 'success');
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 800);
            return;
        }

        submitBtn.disabled = false;
        submitBtn.textContent = 'Войти';
    });

    function showFieldError(msg, inputEl, errorEl) {
        inputEl.classList.add('error');
        errorEl.textContent = msg;
    }

    function clearField(inputEl, errorEl) {
        inputEl.classList.remove('error');
        errorEl.textContent = '';
    }

    function showMsg(text, type) {
        globalMsg.textContent = text;
        globalMsg.className = `message ${type}`;
        globalMsg.style.display = 'block';
    }
});