//Login logic

function login() {
  window.location.href = "login.html";
}

function checker() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let correctUsername = "username";
  let correctPassword = "123456";

  if (username === correctUsername && password === correctPassword) {
    document.getElementById("message").innerHTML = "Login Successful";
    document.getElementById("box4").style.display = "block";

    window.location.href = "index.html";

    document.getElementById("lion-btn").style.display = "block";
    document.getElementById("cat-btn").style.display = "block";
    document.getElementById("dog-btn").style.display = "block";
  } else {
    document.getElementById("message").innerHTML = "Wrong Email or Password";
  }

  // let role = localStorage.getItem("role");

  // if (role === "admin") {
  //   document.getElementById("lion-btn").style.display = "block";
  //   document.getElementById("cat-btn").style.display = "block";
  //   document.getElementById("dog-btn").style.display = "block";
  // } else {
  //   document.getElementById("message").innerHTML = "Wrong Email or Password";
  // }
}

//Wheel logic

const wheel = document.getElementById("wheel-img");

const btnLion = document.getElementById("lion-btn");
const btnCat = document.getElementById("cat-btn");
const btnDog = document.getElementById("dog-btn");

let currentRotation = 0;

// Animal positions in degrees
// (Change these values if your wheel image positions are different)
const animalAngles = {
  lion: 50, // top position
  cat: 0, // 120 degrees
  dog: 310, // 240 degrees
};

function spinToAnimal(angle) {
  // Add extra full spins (for realistic effect)
  const extraSpins = 5 * 360;

  const finalRotation = extraSpins + angle;

  currentRotation += finalRotation;

  wheel.style.transform = `rotate(${currentRotation}deg)`;
}

// Button Click Events
btnLion.addEventListener("click", () => {
  spinToAnimal(animalAngles.lion);
});

btnCat.addEventListener("click", () => {
  spinToAnimal(animalAngles.cat);
});

btnDog.addEventListener("click", () => {
  spinToAnimal(animalAngles.dog);
});
