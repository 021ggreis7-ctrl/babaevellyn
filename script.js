const VALOR_HORA = 25;

const horas = document.getElementById('horas');
const quantidade = document.getElementById('quantidade');
const total = document.getElementById('total');
const menos = document.getElementById('menos');
const mais = document.getElementById('mais');
const solicitar = document.getElementById('solicitar');
const aviso = document.getElementById('aviso');

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function atualizar() {
  const h = Number(horas.value);
  quantidade.textContent = h === 1 ? '1 hora' : `${h} horas`;
  total.textContent = moeda.format(h * VALOR_HORA);
  menos.disabled = h <= 1;
  mais.disabled = h >= 8;
  aviso.textContent = '';

  // Reinicia a animação do total
  total.classList.remove('pulo');
  void total.offsetWidth;
  total.classList.add('pulo');
}

function mudar(passo) {
  horas.value = Math.min(8, Math.max(1, Number(horas.value) + passo));
  atualizar();
}

horas.addEventListener('input', atualizar);
menos.addEventListener('click', () => mudar(-1));
mais.addEventListener('click', () => mudar(1));

solicitar.addEventListener('click', () => {
  aviso.textContent = `💗 Simulação de ${quantidade.textContent}: ${total.textContent}. Esta é uma demonstração fictícia: o site não recebe contratações reais e nada foi enviado.`;
  aviso.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});

atualizar();
