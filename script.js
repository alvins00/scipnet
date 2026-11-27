function checkPassword() {
    var enteredPassword = document.getElementById('password').value;
    var correctPassword = 'password123'; 

    if (enteredPassword === correctPassword) {
        window.location.href = 'cihome.htm'; 
    } else {
        alert('ACCESS DENIED');
    }
}
