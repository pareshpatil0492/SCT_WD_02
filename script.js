let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.innerText;

        if (value === "AC") {
            display.value = "";
        } else if (value === "⌫") {
            display.value = display.value.slice(0, -1);
        } else if (value === "=") {

            try {

                let expression = display.value
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/−/g, "-");

                display.value = eval(expression);

            } catch {
                display.value = "Error";
            }

        } else {
            display.value += value;
        }

    });

});


document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (!isNaN(key) || "+-*/().".includes(key)) {
        display.value += key;
    }

    if (key === "Enter") {
        event.preventDefault();

        try {

            let expression = display.value
                .replace(/×/g, "*")
                .replace(/÷/g, "/")
                .replace(/−/g, "-");

            display.value = eval(expression);

        } catch {
            display.value = "Error";
        }

    }

    if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    if (key === "Escape") {
        display.value = "";
    }

});