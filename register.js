let RegFirstName = document.getElementById("RegFirstName");
let RegLastName = document.getElementById("RegLastName");
let RegAge = document.getElementById("RegAge");
let RegGender = document.getElementById("RegGender");
let RegEmail = document.getElementById("RegEmail");
let RegPhone = document.getElementById("RegPhone");
let RegGuardian = document.getElementById("RegGuardian");
let RegGuardianum = document.getElementById("RegGuardianum");
let RegClass = document.getElementById("RegClass")
let RegBtn = document.getElementById("RegBtn");
let RegCheck = false;
let id = crypto.randomUUID();
let artArr = [];

function registerUser() {
    if (RegFirstName.value == "" || RegFirstName.value == null) {
        RegFirstName.nextElementSibling.innerHTML = "First name required";
        RegCheck = true;
    } else {
        RegFirstName.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegLastName.value == "" || RegLastName.value == null) {
        RegLastName.nextElementSibling.innerHTML = "Last name required";
        RegCheck = true;
    } else {
        RegLastName.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegAge.value == "" || RegAge.value == null) {
        RegAge.nextElementSibling.innerHTML = "Age required";
        RegCheck = true;
        
    } else if (Number(RegAge.value) < 18) {
        RegAge.nextElementSibling.innerHTML = "Student is a minor" || "";
        RegCheck = false;
    }
    if (RegGender.value == "" || RegGender.value == null) {
        RegGender.nextElementSibling.innerHTML = "Required selection";
        RegCheck = true;
    } else {
        RegGender.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegEmail.value == "" || RegEmail.value == null) {
        RegEmail.nextElementSibling.innerHTML = "Email is required";
        RegCheck = true;
    } else {
        RegEmail.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegPhone.value == "" || RegPhone.value == null) {
        RegPhone.nextElementSibling.innerHTML = "Phone number is required";
        RegCheck = true;
    } else {
        RegPhone.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
     if (RegGuardian.value == "" || RegGuardian.value == null) {
        RegGuardian.nextElementSibling.innerHTML = "Guardian's name is required";
        RegCheck = true;
    } else {
        RegGuardian.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
     if (RegGuardianum.value == "" || RegGuardianum.value == null) {
        RegGuardianum.nextElementSibling.innerHTML = "Guardian's phone number is required";
        RegCheck = true;
    } else {
        RegGuardian.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }
    if (RegClass.value == "" || RegClass.value == null) {
        RegClass.nextElementSibling.innerHTML = "Required selection";
        RegCheck = true;
    } else {
        RegClass.nextElementSibling.innerHTML = "";
        RegCheck = false;
    }

    if(RegCheck == false) {
        let user_details = {
            user_id: id,
            first_name: RegFirstName.value,
            last_name: RegLastName.value,
            age: RegAge.value,
            gender: RegGender.value,
            email: RegEmail.value, 
            phone_number: RegPhone.value,
            guardian: RegGuardian.value,
            guardian_number: RegGuardianum.value,
            class: RegClass.value      
        };
        let previousUsers = localStorage.getItem("ArtisteStudents");
        if(previousUsers == null) {
            artArr.push(user_details);
            localStorage.setItem("ArtisteStudents", JSON.stringify(artArr));
            alert("Please proceed");
        } else {
            console.log(previousUsers);
            artArr = JSON.parse(previousUsers); 
            artArr.push(user_details);
            localStorage.setItem("ArtisteStudents", JSON.stringify(artArr));
            alert("Please proceed");
        }
        window.location.href = "./login.html";
    }
}
RegBtn.addEventListener("click", registerUser);