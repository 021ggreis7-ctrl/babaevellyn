// CONFIGURE AQUI: número do responsável, com código do país e DDD, só dígitos.
// Formato: 55 + DDD + número.
const WHATSAPP = '[WHATSAPP_DO_RESPONSÁVEL]';
const VALOR_HORA = 25;
const MAX_HORAS = 8;

const $ = (id) => document.getElementById(id);
const moeda = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const textoHoras = (h) => `${h} ${h === 1 ? 'hora' : 'horas'}`;
const pagamento = () => document.querySelector('input[name="pagamento"]:checked')?.value;
let horas = 1;

function atualizar() {
  $('quantidade').textContent = textoHoras(horas);
  $('total').textContent = moeda(horas * VALOR_HORA);
  $('menos').disabled = horas === 1;
  $('mais').disabled = horas === MAX_HORAS;
}

function irPara(n, focar = true) {
  if (n === 3 && !pagamento()) n = 2;
  [1, 2, 3].forEach((i) => { $(`etapa${i}`).hidden = i !== n; });
  document.querySelectorAll('.passos li').forEach((li, i) => li.classList.toggle('ativo', i === n - 1));
  if (n === 3) {
    $('r-horas').textContent = textoHoras(horas);
    $('r-total').textContent = moeda(horas * VALOR_HORA);
    $('r-pagamento').textContent = pagamento();
  }
  $('status').textContent = '';
  $('continuar').disabled = !pagamento();
  if (focar) $(`etapa${n}`).querySelector('h3').focus();
}

function montarMensagem() {
  return `Oi! Gostaria de solicitar ${textoHoras(horas)} de cuidado para minha criança.

Quantidade de horas: ${horas}
Valor por hora: ${moeda(VALOR_HORA)}
Valor total: ${moeda(horas * VALOR_HORA)}
Forma de pagamento escolhida: ${pagamento()}

Gostaria de conversar sobre a disponibilidade. Obrigado(a)!`;
}

$('menos').addEventListener('click', () => { horas = Math.max(1, horas - 1); atualizar(); });
$('mais').addEventListener('click', () => { horas = Math.min(MAX_HORAS, horas + 1); atualizar(); });
document.querySelectorAll('[data-ir]').forEach((b) => b.addEventListener('click', () => irPara(Number(b.dataset.ir))));
$('etapa2').addEventListener('change', () => { $('continuar').disabled = !pagamento(); });
$('etapa2').addEventListener('submit', (e) => { e.preventDefault(); if (pagamento()) irPara(3); });

$('confirmar').addEventListener('click', () => {
  if (!pagamento()) return irPara(2);
  if (!/^\d{12,13}$/.test(WHATSAPP)) {
    $('status').textContent = 'O WhatsApp para solicitações ainda não foi configurado.';
    return;
  }
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(montarMensagem())}`;
  window.open(url, '_blank', 'noopener');
  // Link de reserva caso o navegador bloqueie a nova aba
  const link = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener', textContent: 'Toque aqui' });
  $('status').replaceChildren('Revise a mensagem e toque em enviar no WhatsApp. Se ele não abriu: ', link, '.');
});

atualizar();
irPara(1, false);
