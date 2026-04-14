document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    alert(`Login attempt with Username: ${username}`);
    // Backend integration needed here for real authentication
});

document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('newUsername').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('newPassword').value;
    alert(`Registration attempt with Username: ${username}, Email: ${email}`);
    // Backend integration needed here for real user registration
});