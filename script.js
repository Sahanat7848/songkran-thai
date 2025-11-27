document.addEventListener('DOMContentLoaded', () => {
    console.log('Songkran Website Loaded');

    // Simple form validation example
    const loginForm = document.querySelector('form[action="login"]');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Login functionality would go here!');
        });
    }
});
