let users = JSON.parse(localStorage.getItem('users')) || [];

localStorage.removeItem('isLoggedIn');
localStorage.removeItem('userRole');
localStorage.removeItem('currentUser');


document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    const user = users.find(u => u.email === email.trim() && u.password === pass.trim());

    console.log(users);

    // Simple hardcoded check
    if (user) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userRole', user.role);
        localStorage.setItem('currentUser', email);
        window.location.href = 'index.html';
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
 });