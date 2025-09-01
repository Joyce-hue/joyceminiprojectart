let navUser = document.getElementById("navUser");


function ViewUser1() {
    let user = JSON.parse(localStorage.getItem("ArtisteLoggedUser"));
    let session = JSON.parse(localStorage.getItem("SelectedSession"));

    if (user) {
        let welcomeMsg = document.createElement("h3");
        welcomeMsg.innerText = "Welcome";

        let studentName = document.createElement("h4");
        studentName.innerText = `${user.first_name} ${user.last_name}`;

        let ageInfo = document.createElement("h4");
        if (user.age < 18) {
            ageInfo.innerText = `Age: ${user.age} (Minor)`;
        } else {
            ageInfo.innerText = `Age: ${user.age}`;
        }

        navUser.appendChild(welcomeMsg);
        navUser.appendChild(studentName);
        navUser.appendChild(ageInfo);

        if (session) {
            let sessionInfo = document.createElement("h4");
            sessionInfo.innerText = `Class: ${session.className}
            Time:${session.time}`;
            navUser.appendChild(sessionInfo);
        }
    }
}
ViewUser1();



