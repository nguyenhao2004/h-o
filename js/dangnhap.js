document.addEventListener('DOMContentLoaded', function () {
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginFormContainer = document.getElementById('login-form-container');
    const registerFormContainer = document.getElementById('register-form-container');

    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // --- Tab Switching ---
    loginTab.addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });

    registerTab.addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterForm();
    });

    function showLoginForm() {
        loginFormContainer.classList.remove('hidden');
        registerFormContainer.classList.add('hidden');
        loginTab.classList.add('border-b-primary', 'dark:text-white');
        loginTab.classList.remove('border-b-transparent', 'dark:text-[#c9ad92]');
        registerTab.classList.add('border-b-transparent', 'dark:text-[#c9ad92]');
        registerTab.classList.remove('border-b-primary', 'dark:text-white');
    }

    function showRegisterForm() {
        registerFormContainer.classList.remove('hidden');
        loginFormContainer.classList.add('hidden');
        registerTab.classList.add('border-b-primary', 'dark:text-white');
        registerTab.classList.remove('border-b-transparent', 'dark:text-[#c9ad92]');
        loginTab.classList.add('border-b-transparent', 'dark:text-[#c9ad92]');
        loginTab.classList.remove('border-b-primary', 'dark:text-white');
    }

    // --- Form Submission ---

    // Registration Logic
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;

            if (password !== confirmPassword) {
                alert('Mật khẩu xác nhận không khớp!');
                return;
            }

            // In a real app, you'd send this to a server. Here, we use localStorage.
            let users = JSON.parse(localStorage.getItem('users')) || [];
            const userExists = users.some(user => user.email === email);

            if (userExists) {
                alert('Email đã được sử dụng. Vui lòng chọn email khác.');
                return;
            }

            const newUser = { 
                name, 
                email, 
                password
            };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            // Automatically log in the new user
            localStorage.setItem('loggedInUser', JSON.stringify(newUser));
            localStorage.setItem('userName', name); // Also save name for easy access
            localStorage.setItem('userEmail', email); // Save user email

            alert('Đăng ký thành công! Bạn sẽ được chuyển đến trang chủ.');
            window.location.href = '../index.html';
        });
    }

    // Login Logic
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            const users = JSON.parse(localStorage.getItem('users')) || [];
            const foundUser = users.find(user => user.email === email && user.password === password);

            if (foundUser) {
                localStorage.setItem('loggedInUser', JSON.stringify(foundUser));
                localStorage.setItem('userName', foundUser.name);
                localStorage.setItem('userEmail', foundUser.email); // Save user email
                // If user has a saved avatar, load it into the session
                if (foundUser.avatar) {
                    localStorage.setItem('userAvatar', foundUser.avatar);
                }

                alert('Đăng nhập thành công!');
                window.location.href = '../index.html';
            } else {
                alert('Email hoặc mật khẩu không chính xác.');
            }
        });
    }

    // --- Password Visibility Toggle ---
    const togglePasswordButtons = document.querySelectorAll('button[type="button"]');
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('span');
            if (input.type === 'password') {
                input.type = 'text';
                icon.textContent = 'visibility_off';
            } else {
                input.type = 'password';
                icon.textContent = 'visibility';
            }
        });
    });
});