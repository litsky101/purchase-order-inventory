document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const role = document.getElementById('signup-role').value;
    const message = document.getElementById('signup-message');

    // Get existing users or empty array
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user already exists
    if (users.find(u => u.email === email)) {
        message.style.color = 'red';
        message.innerText = 'User already exists!';
        message.style.display = 'block';
        return;
    }

    // Save new user
    users.push({ email, password, role });
    localStorage.setItem('users', JSON.stringify(users));

    message.style.color = 'green';
    message.innerText = 'Account created! Redirecting to login...';
    message.style.display = 'block';

    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
});