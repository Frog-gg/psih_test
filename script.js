document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registerForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMsg = document.getElementById('successMessage');

    const inputs = {
        username: document.getElementById('username'),
        email: document.getElementById('email'),
        password: document.getElementById('password'),
        confirm: document.getElementById('confirmPassword')
    };
    const errorEls = {
        username: document.getElementById('usernameError'),
        email: document.getElementById('emailError'),
        password: document.getElementById('passwordError'),
        confirm: document.getElementById('confirmError')
    };

    // Очистка ошибки при вводе
    Object.keys(inputs).forEach(key => {
        inputs[key].addEventListener('input', () => {
            inputs[key].classList.remove('error');
            errorEls[key].textContent = '';
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();
        if (!validate()) return;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Регистрация...';

        const email = inputs.email.value.trim();
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Проверка на дубликат
        if (users.some(u => u.email === email)) {
            showError('email', 'Этот email уже зарегистрирован');
            resetBtn();
            return;
        }

        // Сохранение нового пользователя
        const newUser = {
            id: Date.now(),
            username: inputs.username.value.trim(),
            email: email,
            password: inputs.password.value,
            createdAt: new Date().toLocaleString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        
        //  Показываем сообщение и перенаправляем на страницу входа
        successMsg.textContent = ' Регистрация успешна! Переход на страницу входа...';
        successMsg.style.display = 'block';
        form.reset();

        successMsg.textContent = ' Регистрация успешна! Переход в кабинет...';
        successMsg.style.display = 'block';

        setTimeout(() => {
            window.location.href = 'login.html';
        }, 800);
    });

    function validate() {
        let isValid = true;
        if (inputs.username.value.trim().length < 3) {
            showError('username', 'Минимум 3 символа'); isValid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputs.email.value.trim())) {
            showError('email', 'Введите корректный email'); isValid = false;
        }
        if (inputs.password.value.length < 6) {
            showError('password', 'Минимум 6 символов'); isValid = false;
        }
        if (inputs.password.value !== inputs.confirm.value) {
            showError('confirm', 'Пароли не совпадают'); isValid = false;
        }
        return isValid;
    }

    function showError(field, msg) {
        inputs[field].classList.add('error');
        errorEls[field].textContent = msg;
    }

    function clearErrors() {
        Object.keys(inputs).forEach(k => {
            inputs[k].classList.remove('error');
            errorEls[k].textContent = '';
        });
    }

    function resetBtn() {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Зарегистрироваться';
    }
});