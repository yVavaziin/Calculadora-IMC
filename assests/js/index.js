document.addEventListener('DOMContentLoaded', function() {
    const formu = document.querySelector('#formulario');
    const resultado = document.querySelector('#resultado');

    formu.addEventListener('submit', function(event) {
        event.preventDefault();

        const peso = parseFloat(document.querySelector('#peso').value.replace(',', '.'));
        const altura = parseFloat(document.querySelector('#altura').value.replace(',', '.'));

        if (!peso || !altura) {
            setResultado('Por favor, insira valores válidos para peso e altura!');
            return;
        }

        const imc = peso / (altura * altura);

        let classificacao = '';
        if (imc < 18.5) {
            classificacao = 'Abaixo do peso';
        } else if (imc < 25) {
            classificacao = 'Peso normal';
        } else if (imc < 30) {
            classificacao = 'Sobrepeso';
        } else {
            classificacao = 'Obesidade';
        }

        setResultado(`Seu IMC é ${imc.toFixed(2)} (${classificacao})`);
    });

    function setResultado(msg) {
        resultado.innerHTML = '';
        const p = document.createElement('p');
        p.innerHTML = msg;
        resultado.appendChild(p);
    }
});
