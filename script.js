function disableOptions(questionName) {
    let options = document.getElementsByName(questionName);
    options.forEach(option => {
        if (option.checked) {
            options.forEach(option => option.disabled = true);
        }
    });
}

function playSound() {
    let clicksound = document.getElementById("selectionsom");
    clicksound.play();
}

document.getElementById("quiz-form").addEventListener("submit", function (event) {
    event.preventDefault();

    let correto = {
        q1: "B",
        q2: "D",
    };

    let form = event.target;
    let score = 0;

    for (let key in correto) {
      
        if (form.elements[key].value === correto[key]) {
            score++;
        }
    }

    let result = document.getElementById("result");
    result.innerHTML = `Você acertou ${score} de 2 perguntas.`;

    if (score === 2) {
        let somVitoria = document.getElementById("venceuseom");
        somVitoria.play();
    } else {
        let somDerrota = document.getElementById("perdeusom");
        somDerrota.play();
    }
});