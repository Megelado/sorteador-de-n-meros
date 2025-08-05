// 🔁 Sincroniza os campos mobile <-> desktop
const campos = ['drawn-number', 'min-number', 'max-number'];
campos.forEach(id => {
  const desktopInput = document.querySelector(`#${id}`);
  const mobileInput = document.querySelector(`#${id}-mobile`);

  if (desktopInput && mobileInput) {
    desktopInput.addEventListener('input', () => {
      mobileInput.value = desktopInput.value;
    });
    mobileInput.addEventListener('input', () => {
      desktopInput.value = mobileInput.value;
    });
  }
});

// 🔁 Sincroniza o toggle de "sem repetição"
const noRepeatDesktop = document.getElementById('no-repeat-desktop');
const noRepeatMobile = document.getElementById('no-repeat-mobile');

if (noRepeatDesktop && noRepeatMobile) {
  noRepeatDesktop.addEventListener('change', () => {
    noRepeatMobile.checked = noRepeatDesktop.checked;
  });
  noRepeatMobile.addEventListener('change', () => {
    noRepeatDesktop.checked = noRepeatMobile.checked;
  });
}

// 🔍 Lê os valores sincronizados
function obterValores() {
  const drawn = parseInt(document.getElementById('drawn-number').value);
  const min = parseInt(document.getElementById('min-number').value);
  const max = parseInt(document.getElementById('max-number').value);
  const noRepeat = document.getElementById('no-repeat-desktop').checked; // já está sincronizado com mobile

  return { drawn, min, max, noRepeat };
}

// 🎲 Sorteia os números
function sortearNumeros(drawn, min, max, noRepeat) {
  const numeros = [];

  if (noRepeat) {
    const totalDisponivel = max - min + 1;
    if (drawn > totalDisponivel) {
      alert('Quantidade de números excede o intervalo disponível sem repetição.');
      return [];
    }

    const pool = Array.from({ length: totalDisponivel }, (_, i) => i + min);
    while (numeros.length < drawn) {
      const index = Math.floor(Math.random() * pool.length);
      numeros.push(pool.splice(index, 1)[0]);
    }
  } else {
    while (numeros.length < drawn) {
      const n = Math.floor(Math.random() * (max - min + 1)) + min;
      numeros.push(n);
    }
  }

  return numeros;
}

// 💡 Exibe com delay
function mostrarNumerosComDelay(numeros) {
  const containerMobile = document.querySelector('.form-result-mobile .result');
  const containerDesktop = document.querySelector('.form-result .result');

  containerMobile.innerHTML = '';
  containerDesktop.innerHTML = '';

  numeros.forEach((numero, i) => {
    setTimeout(() => {
      const el = document.createElement('strong');
      el.textContent = numero;

      containerMobile.appendChild(el.cloneNode(true));
      containerDesktop.appendChild(el.cloneNode(true));
    }, i * 1000);
  });
}

// 🚀 Controla o sorteio
function exibirResultado() {
  const { drawn, min, max, noRepeat } = obterValores();

  if (isNaN(drawn) || isNaN(min) || isNaN(max) || min > max || drawn <= 0) {
    alert('Preencha corretamente os campos!');
    return;
  }

  const numeros = sortearNumeros(drawn, min, max, noRepeat);
  if (numeros.length === 0) return;

  mostrarNumerosComDelay(numeros);

  // Alterna visualização entre formulário e resultado
  document.querySelector('.form-loop').classList.add('disabled');
  document.querySelector('.form-loop').classList.remove('enable');
  document.querySelector('.form-result').classList.add('enable');
  document.querySelector('.form-result').classList.remove('disabled');

  document.querySelector('.form-loop-mobile').classList.add('disabled-mobile');
  document.querySelector('.form-loop-mobile').classList.remove('enable-mobile');
  document.querySelector('.form-result-mobile').classList.add('enable-mobile');
  document.querySelector('.form-result-mobile').classList.remove('disabled-mobile');
}

// 📌 Eventos
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    exibirResultado();
  });
});

document.getElementById('retry').addEventListener('click', exibirResultado);
document.getElementById('retry-mobile').addEventListener('click', exibirResultado);
