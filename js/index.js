var userEmail = document.getElementById('userEmail')
var userPassword = document.getElementById('userPass')
var loginBtn = document.getElementById('loginBtn')
var alert = document.getElementById('alert')
var users = [];
if (JSON.parse(localStorage.getItem('users')) != null) {
    users = JSON.parse(localStorage.getItem('users'));
}
else {
    alert.innerHTML = 'No Users Found ...Please SIGN UP first';
    alert.classList.add('text-danger');
    
    loginBtn.setAttribute('disabled' , true);
}

function login() {
    for (var i = 0; i < users.length; i++) {
        if (userEmail.value == '' || userPassword.value == '') {
            alert.innerHTML = 'All Inputs Are Required';
            alert.classList.add('text-danger');
        }
        else if (userEmail.value == users[i].email && userPassword.value == users[i].password) {
            var currentUser = users[i].name;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            window.location.href = 'html/welcome.html';
        }
        else {
            alert.innerHTML = 'Incorrect Password or Email';
            alert.classList.add('text-danger');
        }
    }
}
