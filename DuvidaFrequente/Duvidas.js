// ── ABAS ──
const abas = document.querySelectorAll('.aba');
const conteudos = document.querySelectorAll('.conteudo-aba');

abas.forEach(aba => {
  aba.addEventListener('click', () => {
    abas.forEach(a => a.classList.remove('ativa'));
    conteudos.forEach(c => c.classList.remove('ativa'));
    aba.classList.add('ativa');
    const alvo = aba.getAttribute('data-aba');
    document.getElementById(alvo)?.classList.add('ativa');
  });
});

// ── ACCORDION ──
document.querySelectorAll('.pergunta').forEach(botao => {
  botao.addEventListener('click', () => {
    const resposta = botao.nextElementSibling;
    const seta = botao.querySelector('.seta i');
    const estaAberto = resposta.classList.contains('ativa');

    // Fecha todos
    document.querySelectorAll('.resposta.ativa').forEach(r => {
      r.classList.remove('ativa');
      r.style.maxHeight = '0';
    });
    document.querySelectorAll('.seta i.girar').forEach(s => s.classList.remove('girar'));

    if (!estaAberto) {
      resposta.classList.add('ativa');
      resposta.style.maxHeight = resposta.scrollHeight + 'px';
      seta.classList.add('girar');
    }
  });
});