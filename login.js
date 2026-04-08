const pwd = document.querySelector("#pwd");
pwd.addEventListener("keyup", (event) => {
  if (event.target.value.length > 3) {
    document.querySelector(".login-message").classList.remove("hid");
  }
});

document.querySelector(".login-btn").addEventListener("click", function () {
  window.open("home.html", false);
});
