let LoginEmail = document.getElementById("LoginEmail");
let LoginClass = document.getElementById("LoginClass");
let LoginBtn = document.getElementById("LoginBtn");

function LoginUser() {
    let registeredUsers = localStorage.getItem("ArtisteStudents");
    if (registeredUsers == null) {
        alert("User not Found");
        return;
    }
    let allUsers = JSON.parse(registeredUsers);
    let artObj = {};
    console.log(allUsers)
    for (let i = 0; i < allUsers.length; i++) {
        if (allUsers[i].email == LoginEmail.value && allUsers[i].class == LoginClass.value) {
            artObj = allUsers[i];
            break;
        } else {
            artObj = {};
        }
    }
    console.log(artObj)
    if (artObj.email) {
        alert("Login Successful");
        localStorage.setItem("ArtisteLoggedUser", JSON.stringify(artObj));
        window.location.href = "./class.html";
    } else {
        alert("Invalid email address or class");
    }
    console.log(allUsers);
}
LoginBtn.addEventListener("click", LoginUser)