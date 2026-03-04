const cardsRoot = document.querySelector('#cards');
const searchInput = document.querySelector('#search');
const typeFilter = document.querySelector('#tipoFiltro');
const categoriaFiltro = document.querySelector('#categoriaFiltro');

const countTotal = document.querySelector('#countTotal');
const countJogos = document.querySelector('#countJogos');
const countApps = document.querySelector('#countApps');
const countEmus = document.querySelector('#countEmus');

const modal = document.querySelector('#playerModal');
const modalTitle = document.querySelector('#modalTitle');
const modalDescription = document.querySelector('#modalDescription');
const modalFrame = document.querySelector('#modalFrame');
const modalLink = document.querySelector('#modalLink');
const metaInfo = document.querySelector('#metaInfo');
const closeModalBtn = document.querySelector('#closeModal');

const emulatorControls = document.querySelector('#emulatorControls');
const romInput = document.querySelector('#romInput');
const startRomBtn = document.querySelector('#startRomBtn');
const romHint = document.querySelector('#romHint');

let catalogo = [];
let selectedItem = null;

function tipoLabel(tipo) {
  if (tipo === 'jogo') return 'Jogo';
  if (tipo === 'aplicacao') return 'Aplicação';
  if (tipo === 'emulador') return 'Emulador';
  return 'Item';
}

function atualizarPainel() {
  countTotal.textContent = String(catalogo.length);
  countJogos.textContent = String(catalogo.filter((item) => item.tipo === 'jogo').length);
  countApps.textContent = String(catalogo.filter((item) => item.tipo === 'aplicacao').length);
  countEmus.textContent = String(catalogo.filter((item) => item.tipo === 'emulador').length);
}

function popularCategorias() {
  const categorias = [...new Set(catalogo.map((item) => item.categoria).filter(Boolean))].sort();
  categorias.forEach((categoria) => {
    const option = document.createElement('option');
    option.value = categoria;
    option.textContent = categoria;
    categoriaFiltro.appendChild(option);
  });
}

function resetModal() {
  selectedItem = null;
  modalFrame.src = 'about:blank';
  emulatorControls.classList.add('hidden');
  romInput.value = '';
  romHint.textContent = 'Nenhuma ROM selecionada.';
  metaInfo.innerHTML = '';
}

function getEmulatorUrl(item, fileUrl = '') {
  const base = item?.emulator?.baseUrl || item.url;
  if (!base) return 'about:blank';

  const url = new URL(base);
  const core = item?.emulator?.core;

  if (core) url.searchParams.set('core', core);
  if (fileUrl) url.searchParams.set('rom', fileUrl);

  return url.toString();
}

function montarMeta(item) {
  const meta = [
    `Tipo: ${tipoLabel(item.tipo)}`,
    `Categoria: ${item.categoria || 'geral'}`,
    `Plataforma: ${item.plataforma || 'web'}`,
  ];

  if (item.status) {
    meta.push(`Status: ${item.status}`);
  }

  metaInfo.innerHTML = meta.map((value) => `<span class="meta-pill">${value}</span>`).join('');
}

function abrirModal(item) {
  selectedItem = item;
  modalTitle.textContent = item.nome;
  modalDescription.textContent = item.descricao;
  montarMeta(item);

  const isEmulator = item.tipo === 'emulador';
  emulatorControls.classList.toggle('hidden', !isEmulator);

  if (isEmulator) {
    const defaultUrl = getEmulatorUrl(item);
    modalFrame.src = defaultUrl;
    modalLink.href = defaultUrl;
    modalLink.textContent = `Abrir frontend ${item.nome} em nova aba`;
  } else {
    modalFrame.src = item.url;
    modalLink.href = item.url;
    modalLink.textContent = `Abrir ${item.nome} em nova aba`;
  }

  modal.showModal();
}

function criarCard(item) {
  const card = document.createElement('article');
  card.className = 'item';
  card.innerHTML = `
    <span class="badge">${tipoLabel(item.tipo)}</span>
    <h3>${item.nome}</h3>
    <p>${item.descricao}</p>
    <small>${item.categoria || 'geral'} • ${item.plataforma || 'web'}</small>
    <button type="button">Abrir</button>
  `;

  card.querySelector('button').addEventListener('click', () => abrirModal(item));
  return card;
}

function render() {
  const termo = searchInput.value.toLowerCase().trim();
  const filtroTipo = typeFilter.value;
  const filtroCategoria = categoriaFiltro.value;

  const filtrados = catalogo.filter((item) => {
    const tipoOk = filtroTipo === 'todos' || item.tipo === filtroTipo;
    const categoriaOk = filtroCategoria === 'todas' || item.categoria === filtroCategoria;

    const termoBase = `${item.nome} ${item.descricao} ${item.categoria || ''} ${item.plataforma || ''}`.toLowerCase();
    const termoOk = termoBase.includes(termo);

    return tipoOk && categoriaOk && termoOk;
  });

  cardsRoot.innerHTML = '';
  if (!filtrados.length) {
    cardsRoot.innerHTML = '<p>Nenhum item encontrado com esses filtros.</p>';
    return;
  }

  filtrados.forEach((item) => cardsRoot.appendChild(criarCard(item)));
}

async function init() {
  const response = await fetch('./catalogo.json');
  catalogo = await response.json();
  atualizarPainel();
  popularCategorias();
  render();
}

searchInput.addEventListener('input', render);
typeFilter.addEventListener('change', render);
categoriaFiltro.addEventListener('change', render);

romInput.addEventListener('change', () => {
  if (!romInput.files || !romInput.files[0]) {
    romHint.textContent = 'Nenhuma ROM selecionada.';
    return;
  }
  romHint.textContent = `ROM selecionada: ${romInput.files[0].name}`;
});

startRomBtn.addEventListener('click', () => {
  if (!selectedItem || selectedItem.tipo !== 'emulador') {
    romHint.textContent = 'Abra um item de emulador para iniciar uma ROM.';
    return;
  }
  if (!romInput.files || !romInput.files[0]) {
    romHint.textContent = 'Selecione uma ROM primeiro.';
    return;
  }

  const fileUrl = URL.createObjectURL(romInput.files[0]);
  const launchUrl = getEmulatorUrl(selectedItem, fileUrl);
  modalFrame.src = launchUrl;
  modalLink.href = launchUrl;
  romHint.textContent = 'ROM carregada. Se o frontend suportar, o jogo iniciará.';
});

closeModalBtn.addEventListener('click', () => modal.close());
modal.addEventListener('close', resetModal);

init();
