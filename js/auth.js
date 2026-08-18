// LOGIN FORM
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        // VALIDATION
        if (!email || !password) {
            showError('email-error', 'Email va parol majburiy!');
            return;
        }

        // USERS-NI STORAGE-DAN OLISH
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            showNotification('✅ Xush kelibsiz!');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            showError('email-error', 'Email yoki parol noto\'g\'ri!');
        }
    });
}

// REGISTER FORM
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const phone = document.getElementById('register-phone').value;
        const password = document.getElementById('register-password').value;
        const confirm = document.getElementById('register-confirm').value;

        // VALIDATION
        if (!name || !email || !phone || !password || !confirm) {
            showError('name-error', 'Barcha maydonlar to\'ldirish majburiy!');
            return;
        }

        if (password.length < 6) {
            showError('register-password-error', 'Parol kamita 6 ta belgi bo\'lishi kerak!');
            return;
        }

        if (password !== confirm) {
            showError('confirm-error', 'Parollar mos kelmadi!');
            return;
        }

        // EMAIL TEKSHIRISH
        const users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.find(u => u.email === email)) {
            showError('register-email-error', 'Bu email allaqachon ro\'yxatdan o\'tgan!');
            return;
        }

        // YANGI FOYDALANUVCHI QOSHISH
        const newUser = { id: Date.now(), name, email, phone, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        showNotification('✅ Ro\'yxatdan o\'tdiniz! Endi kiring.');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    });
}

// ERROR SHOW
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

// NOTIFICATION
function showNotification(message) {
    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.textContent = message;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

// LOGOUT
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}