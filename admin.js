const correctPassword = "1234";

function login() {

    const pass = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (pass === correctPassword) {
        document.getElementById("panel").style.display = "block";
        error.innerText = "";
    } else {
        error.innerText = "Hatalı şifre";
    }
}function setCancelled() {
    alert("08:30 iptal edildi (şimdilik sadece demo)");
}

function setDelayed() {
    alert("09:00 gecikme (şimdilik sadece demo)");
}