let Class1 = document.getElementById("Class1");
let Class2 = document.getElementById("Class2");
let Class3 = document.getElementById("Class3");
let Class4 = document.getElementById("Class4");
let One = document.getElementById("One");
let Two = document.getElementById("Two");
let Three = document.getElementById("Three");
let Four = document.getElementById("Four");
let ApplyPaint = document.getElementById("ApplyPaint");
let ApplySculpt = document.getElementById("ApplySculpt");
let ApplyPhoto = document.getElementById("ApplyPhoto");
let ApplyDraw = document.getElementById("ApplyDraw");



let savedSlots = JSON.parse(localStorage.getItem("AvailableSlots"));

if (savedSlots) {
  Class1.innerText = savedSlots.painting;
  Class2.innerText = savedSlots.sculpture;
  Class3.innerText = savedSlots.photography;
  Class4.innerText = savedSlots.drawing;
} else {
  savedSlots = {
    painting: Number(Class1.innerText),
    sculpture: (Class2.innerText),
    photography: Number(Class3.innerText),
    drawing: Number(Class4.innerText),
  };
  localStorage.setItem("AvailableSlots", JSON.stringify(savedSlots));
}

function updateLocalStorage() {
  let newSlots = {
    painting: Number(Class1.innerText),
    sculpture: (Class2.innerText),
    photography: Number(Class3.innerText),
    drawing: Number(Class4.innerText),
  };
  localStorage.setItem("AvailableSlots", JSON.stringify(newSlots));
}


ApplyPaint.addEventListener("click", function () {
    let current = Number(Class1.innerText);
    if (current > 0) {
        if(One.value === "") {
            alert("Please select a time and date");
            return;
        }
        Class1.innerText = current - 1;
        updateLocalStorage();
        let select = {
            className: "Painting",
            time: One.value
        };

        localStorage.setItem("SelectedSession", JSON.stringify(select));
        alert("Class successfully chosen");
        window.location.href = "./home.html";
    } else {
        alert("No more slots available");
        window.location.href = "./class.html";
    }
});

ApplySculpt.addEventListener("click", function () {
    let current = (Class2.innerText);
    if (current == "None") {
        alert("No more slots available");
    }
});

ApplyPhoto.addEventListener("click", function () {
    let current = Number(Class3.innerText);
    if (current > 0) {
        if(Three.value === "") {
            alert("Please select a time and date");
            return;
        }
        Class3.innerText = current - 1;
        updateLocalStorage();
        let select = {
            className: "Photography",
            time: Three.value
        };
        localStorage.setItem("SelectedSession", JSON.stringify(select));
        alert("Class successfully chosen");
        window.location.href = "./home.html";
    } else {
        alert("No more slots available");
        window.location.href = "./class.html";
    }
});

ApplyDraw.addEventListener("click", function () {
    let current = Number(Class4.innerText);
    if (current > 0) {
        if(Four.value === "") {
            alert("Please select a time and date");
            return;
        }
        Class4.innerText = current - 1;
        updateLocalStorage();
        let select = {
            className: "Drawing",
            time: Four.value
        };
        localStorage.setItem("SelectedSession", JSON.stringify(select));
        alert("Class successfully chosen");
        window.location.href = "./home.html";
    } else {
        alert("No more slots available");
        window.location.href = "./class.html";
    }
});



