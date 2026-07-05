function greetUser(){

    let username = document.getElementById("name").value;

    document.getElementById("heading").innerText =
    "Hello, " + username;

}

document.getElementById("red").onclick = function(){

    this.style.backgroundColor = "red";

}

document.getElementById("blue").onclick = function(){

    this.style.backgroundColor = "blue";

}

document.getElementById("green").onclick = function(){

    this.style.backgroundColor = "green";

}

document.getElementById("yellow").onclick = function(){

    this.style.backgroundColor = "yellow";

}