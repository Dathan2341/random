function scrollToRegister() {
  document.getElementById("register").scrollIntoView({
    behavior: "smooth"
  });
}

document.querySelector(".register-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("🎉 Registration Successful! See you at Arohan!");
  this.reset();
});
