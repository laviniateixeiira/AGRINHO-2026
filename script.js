function responderQuiz(respostaCorreta) {
    const resultado = document.getElementById('resultado-quiz');
    if (respostaCorreta) {
        resultado.textContent = "Correto! A tecnologia aliada às boas práticas agrícolas garante o crescimento sustentável.";
        resultado.style.color = "green";
    } else {
        resultado.textContent = "Incorreto. É possível produzir com sustentabilidade adotando novas tecnologias e conservação.";
        resultado.style.color = "red";
    }
}

document.getElementById('form-contato').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Mensagem enviada com sucesso! Obrigado por contribuir para o futuro do agro.');
});
