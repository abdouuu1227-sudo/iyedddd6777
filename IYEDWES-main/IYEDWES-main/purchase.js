function purchaseCar() {
    document.getElementById("notification").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function closeNotification() {
    document.getElementById("notification").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
}