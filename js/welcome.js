var currentUser = JSON.parse(localStorage.getItem('currentUser'));
document.getElementById('welcome').innerHTML = `Welcome ${currentUser}`;

function logOut(){
    localStorage.removeItem('currentUser');
    window.location.href = '../index.html';
}