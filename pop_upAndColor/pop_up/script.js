// Select all four boxes
let boxes = document.querySelectorAll("#boxes button");

// Turn the color ON and OFF
boxes.forEach(function(box) {
    box.addEventListener("click", function() {
        box.classList.toggle("active");
    });
});

// Open the sign-up popup
let popup = document.getElementById("popup");

document.getElementById("signup").addEventListener("click", function() {
    popup.showModal();
});

// Close the popup
document.getElementById("close").addEventListener("click", function() {
    popup.close();
});

// Show a message when the form is submitted
document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Sign up successful!");
    popup.close();
    this.reset();
});
