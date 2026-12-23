let count = 0;
let history = [];

function updateDisplay() {
    document.getElementById("count").innerText = count;

    document.getElementById("history").innerHTML = "";

    history.forEach((value) => {
        let li = document.createElement("li");
        li.innerText = value;

        document.getElementById("history").appendChild(li);
    });
}

function increment() {
    count++;
    history.push(count);
    updateDisplay();
}

function decrement() {
    count--;
    history.push(count);
    updateDisplay();
}

function reset() {
    count = 0;
    history.push(count);
    updateDisplay();
}