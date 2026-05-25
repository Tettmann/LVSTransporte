// ================= MENU MOBILE =================
const menuToggle = document.getElementById('menuToggle');
const menuEsquerda = document.getElementById('menuEsquerda');

if (menuToggle && menuEsquerda) {
  menuToggle.addEventListener('click', () => {
    const aberto = menuEsquerda.classList.toggle('menu-aberto');
    menuToggle.setAttribute('aria-expanded', aberto);
    menuToggle.querySelector('i').className = aberto ? 'bi bi-x' : 'bi bi-list';
  });

  // Fecha o menu ao clicar em um link
  menuEsquerda.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuEsquerda.classList.remove('menu-aberto');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.querySelector('i').className = 'bi bi-list';
    });
  });
}

// ================= MODAL =================
const abrirModal = (id) => {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.style.display = 'flex';
  modal.querySelector('.close')?.focus();
  document.body.style.overflow = 'hidden';
};

const fecharModal = (modal) => {
  modal.style.display = 'none';
  document.body.style.overflow = '';
};

document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => abrirModal(btn.dataset.modal));
});

document.querySelectorAll('.close').forEach(btn => {
  btn.addEventListener('click', () => fecharModal(btn.closest('.modal')));
});

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) fecharModal(e.target);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal').forEach(m => {
      if (m.style.display === 'flex') fecharModal(m);
    });
  }
});

// ================= MAPA =================
const regioes = {
  norte:          { 'Acre': 22, 'Amapá': 16, 'Amazonas': 62, 'Pará': 144, 'Rondônia': 52, 'Roraima': 15, 'Tocantins': 139 },
  nordeste:       { 'Alagoas': 102, 'Bahia': 417, 'Ceará': 184, 'Maranhão': 217, 'Paraíba': 223, 'Pernambuco': 185, 'Piauí': 224, 'Rio Grande do Norte': 167, 'Sergipe': 75 },
  'centro-oeste': { 'Distrito Federal': 1, 'Goiás': 246, 'Mato Grosso': 141, 'Mato Grosso do Sul': 79 },
  sudeste:        { 'Espírito Santo': 78, 'Minas Gerais': 853, 'Rio de Janeiro': 92, 'São Paulo': 645 },
  sul:            { 'Paraná': 399, 'Rio Grande do Sul': 497, 'Santa Catarina': 295 },
};

const estadosCorrigidos = {
  'Ceará':     'Fortaleza, Ceará, Brasil',
  'São Paulo': 'Estado de São Paulo, Brasil',
};

const botoesRegioes = document.querySelectorAll('.btn-regiao');
const mapaContainer = document.getElementById('mapa-container');
const mapaContatoH4 = document.querySelector('.MapaContatoEsquer h4');

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

botoesRegioes.forEach(botao => {
  botao.addEventListener('click', () => {
    ativarBotao(botao, '.btn-regiao');
    renderEstados(regioes[botao.dataset.regiao], botao.dataset.regiao);
  });
});

function selecionarEstado(container, btn) {
  container.querySelectorAll('.btn-estado').forEach(b => b.classList.remove('ativo'));
  btn.classList.add('ativo');

  const estado = btn.dataset.estado;
  const reg    = btn.dataset.regiao;

  container.querySelector('h2').innerHTML =
    `<i class="bi bi-geo-alt" aria-hidden="true"></i> ${capitalize(reg)} / ${estado}`;

  if (mapaContatoH4) mapaContatoH4.textContent = `Precisa de entrega em ${estado}?`;
  mostrarMapa(estadosCorrigidos[estado] || `${estado}, Brasil`);
}

function renderEstados(estadosObj, regiao) {
  const container = document.getElementById('botoes-estados');
  if (!container) return;

  const regiaoLabel = capitalize(regiao);

  const btns = Object.entries(estadosObj)
    .map(([estado, cidades]) => `
      <button class="btn-estado" data-estado="${estado}" data-regiao="${regiao}">
        <div class="estado-nome">${estado}</div>
        <div class="estado-cidades">${cidades} cidades</div>
      </button>
    `).join('');

  container.innerHTML = `
    <h2><i class="bi bi-geo-alt" aria-hidden="true"></i> Estado — ${regiaoLabel}</h2>
    ${btns}
  `;

  container.querySelectorAll('.btn-estado').forEach(btn => {
    btn.addEventListener('click', () => selecionarEstado(container, btn));
  });

  const primeiro = container.querySelector('.btn-estado');
  if (primeiro) selecionarEstado(container, primeiro);
}

function mostrarMapa(local) {
  if (!mapaContainer) return;
  mapaContainer.classList.remove('mostrar');
  setTimeout(() => {
    const query = encodeURIComponent(local);
    mapaContainer.innerHTML = `
      <iframe
        title="Mapa de ${local}"
        src="https://maps.google.com/maps?q=${query}&output=embed&z=7"
        allowfullscreen
        loading="lazy"
        style="width:100%;height:100%;border:0;">
      </iframe>`;
    mapaContainer.classList.add('mostrar');
  }, 120);
}

function ativarBotao(botao, seletor) {
  document.querySelector(`${seletor}.ativo`)?.classList.remove('ativo');
  botao.classList.add('ativo');
}

// ── Ano dinâmico no rodapé ──
const spanAno = document.getElementById('anoAtual');
if (spanAno) spanAno.textContent = new Date().getFullYear();

// ── Seleciona a 1ª região ao carregar ──
window.addEventListener('DOMContentLoaded', () => {
  botoesRegioes[0]?.click();
});

// ================= FORMULÁRIO DE CONTATO =================
const formContato = document.getElementById('formContato');

formContato?.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome      = formContato.nome.value.trim();
  const email     = formContato.email.value.trim();
  const telefone  = formContato.telefone.value.trim();
  const interesse = formContato.interesse.value;
  const mensagem  = formContato.mensagem.value.trim();

  const texto = encodeURIComponent(
    `Olá! Meu nome é *${nome}*.\n` +
    `📧 E-mail: ${email}\n` +
    `📞 Telefone: ${telefone}\n` +
    `📦 Serviço de interesse: ${interesse}\n\n` +
    `💬 ${mensagem}`
  );

  window.open(`https://wa.me/5511947558301?text=${texto}`, '_blank', 'noopener');
  formContato.reset();
});

// ================= ANIMAÇÃO CARDS =================
const cards = document.querySelectorAll('.cards-info .card');

const observerCards = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visivel');
      observerCards.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observerCards.observe(card));
