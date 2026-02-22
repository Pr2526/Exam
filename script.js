const logoutBtn = document.getElementById("logoutBtn");
const message = document.getElementById("message");

logoutBtn.addEventListener("click", function () {

    message.textContent = "Logging out...";
    logoutBtn.disabled = true;

    // Create Promise with 2-second delay
    const logoutPromise = new Promise((resolve) => {
        setTimeout(() => {
            resolve("You have been logged out.");
        }, 2000);
    });

    logoutPromise.then((result) => {
        message.textContent = result;
        logoutBtn.textContent = "Logged Out";
    });

});