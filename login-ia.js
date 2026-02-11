let username;

document.getElementById("button").onclick = function() {
    username = document.getElementById("input").value;
    document.getElementById("h1").textContent = `Olá, ${username}!`;
    document.getElementById("box-h1").style.display = "block";
}