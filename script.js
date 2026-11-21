function checkPassword() {
    var enteredPassword = document.getElementById('password').value;
    var correctPassword = 'nigger'; // Replace 'your_password' with the actual password

    if (enteredPassword === correctPassword) {
        window.location.href = 'cihome.htm'; // Redirect to success page
    } else {
        alert('INVALID ACCESS KEY');
    }
}
