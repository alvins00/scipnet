function checkPassword() {
    var enteredPassword = document.getElementById('password').value;
    var correctPassword = 'faggot'; // Replace 'your_password' with the actual password

    if (enteredPassword === correctPassword) {
        window.location.href = '9000.html'; // Redirect to success page
    } else {
        alert('INVALID ACCESS KEY');
    }
}
