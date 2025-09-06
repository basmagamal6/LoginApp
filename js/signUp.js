var userName = document.getElementById('userName')
var userEmail = document.getElementById('userEmail')
var userPassword = document.getElementById('userPass')
var alert = document.getElementById('alert')
var users = [];
if (JSON.parse(localStorage.getItem('users')) != null) {
    users = JSON.parse(localStorage.getItem('users'));
}

function addUser() {
    if (userName.value == '' || userEmail.value == '' || userPassword.value == '') {
        alert.innerHTML = 'All Inputs Are Required';
        alert.classList.add('text-danger');
    }
    else if (validateName() == false) {
        alert.innerHTML = 'Name MUST start with capilal and 3 digits at least';
        alert.classList.add('text-danger');
    }
    else if (validateEmail() == false) {
        alert.innerHTML = 'Please Validate Your Email';
        alert.classList.add('text-danger');
    }
    else if (validatePassword() == false) {
        alert.innerHTML = 'Password MUST be at least eight characters, one letter and one number';
        alert.classList.add('text-danger');
    }
    else if (checkUser()) {
        alert.innerHTML = 'Already exists';
        alert.classList.add('text-danger');
    }
    else {
        var user = {
            name: userName.value,
            email: userEmail.value,
            password: userPassword.value
        }

        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));

        alert.innerHTML = 'Success';
        alert.classList.remove('text-danger');
        alert.classList.add('text-success');

        clear();

        window.location.href = '../index.html'
    }
}

function validateName() {
    var regex = /^[A-Z][A-Za-z]{2,10}([ ][A-Za-z]{3,10})?$/
    if (regex.test(userName.value)) {
        return true
    }
    else {
        return false
    }
}

function validateEmail() {
    var regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    if (regex.test(userEmail.value)) {
        return true;
    }
    else {
        return false;
    }
}

function validatePassword() {
    var regex = /(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
    if (regex.test(userPassword.value)) {
        return true;
    }
    else {
        return false;
    }
}

function checkUser() {
    for (var i = 0; i < users.length; i++) {
        if (userName.value == users[i].name && userEmail.value == users[i].email && userPassword.value == users[i].password) {
            return true;
        }
        else {
            continue;
        }
    }
    return false;
}

function clear() {
    userName.value = '';
    userEmail.value = '';
    userPassword.value = '';
}
