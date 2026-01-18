const user = [
    {
        email: 'admin@gmail.com',
        password: '123',
        role: 'admin'
    },
    {
        email: 'user@gmail.com',
        password: '12345',
        role: 'user'
    },
];

localStorage.setItem('users', JSON.stringify(user));

const isLoggedIn = localStorage.getItem('isLoggedIn');

console.log(isLoggedIn);

// Check if user is logged in
if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
}

// Global Logout function
window.logout = () => {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
};