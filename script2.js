function checkPassword() {
    var enteredPassword = document.getElementById('password').value;
    var correctPassword = '12345'; // Replace 'your_password' with the actual password

    if (enteredPassword === correctPassword) {
        window.location.href = '9000.html'; // Redirect to success page
    } else {
        alert('ACCESS DENIED');
    }
}
