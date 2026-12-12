// ==========================================================================
// 1. SELEÇÃO DE ELEMENTOS DO DOM & ESTADO GLOBAL
// ==========================================================================
const contador = document.querySelector('#contador-pedido');
const totalPedidoElemento = document.querySelector('#total-pedido');
const listaCarrinho = document.querySelector('#lista-carrinho');

// Modal de Foto do Produto (1:1)
const modalFotoProduto = document.querySelector('#foto-produto-modal');
const btnFecharFoto = document.querySelector('#btn-fechar-foto');
const fotoModalImg = document.querySelector('#foto-modal-img');
const fotoModalNome = document.querySelector('#foto-modal-nome');
const fotoModalPreco = document.querySelector('#foto-modal-preco');

// Modal e Botões de Navegação entre Etapas
const btnAbrirCarrinho = document.querySelector('#btn-abrir-carrinho');
const btnFecharModal = document.querySelector('#btn-fechar-modal');
const modalCarrinho = document.querySelector('#carrinho-modal');
const btnLimpar = document.querySelector('#btn-limpar-pedido');
const btnVoltarEtapa = document.querySelector('#btn-voltar-etapa');
const btnAvancarEtapa = document.querySelector('#btn-avancar-etapa');
const btnEnviarWhatsapp = document.querySelector('#btn-enviar-whatsapp');

// Abas e Painéis das Etapas
const tabsEtapas = document.querySelectorAll('.etapa-tab');
const tabEtapa3 = document.querySelector('#tab-etapa-3');
const sepEtapa3 = document.querySelector('#sep-etapa-3');
const paineisEtapas = {
  1: document.querySelector('#painel-etapa-1'),
  2: document.querySelector('#painel-etapa-2'),
  3: document.querySelector('#painel-etapa-3')
};

// Etapa 1: Tortas
const blocoOpcaoTorta = document.querySelector('#bloco-opcao-torta');
const radiosTorta = document.querySelectorAll('input[name="opcao-torta"]');
const avisoTortaObrigatoria = document.querySelector('#aviso-torta-obrigatoria');

// Etapa 2: Nome, Data, Modalidade e Observações (Retirada)
const inputNomeCliente = document.querySelector('#nome-cliente');
const avisoNomeObrigatorio = document.querySelector('#aviso-nome-obrigatorio');
const inputDataRetirada = document.querySelector('#data-retirada');
const avisoDataObrigatoria = document.querySelector('#aviso-data-obrigatoria');
const avisoPrazoCurto = document.querySelector('#aviso-prazo-curto');
const radiosModalidade = document.querySelectorAll('input[name="modalidade-entrega"]');
const blocoObsRetirada = document.querySelector('#bloco-obs-retirada');
const inputObservacoes = document.querySelector('#observacoes-pedido');

// Etapa 3: Endereço de Entrega
const inputNomeRecebedor = document.querySelector('#nome-recebedor');
const inputEnderecoEntrega = document.querySelector('#endereco-entrega');
const avisoEnderecoObrigatorio = document.querySelector('#aviso-endereco-obrigatorio');
const inputObservacoesEntrega = document.querySelector('#observacoes-entrega');

// Balões de Feedback do Carrinho
const tooltipLembrete = document.querySelector('#tooltip-carrinho');
const balaoItemAdicionado = document.querySelector('#toast-adicionado');

// Estado Global
let carrinho = carregarCarrinho();
let opcaoTortaSelecionada = localStorage.getItem('opcaoTortaSantoForno') || '';
let modalidadeSelecionada = localStorage.getItem('modalidadeSantoForno') || 'retirada';
let etapaAtual = 1;

// ==========================================================================
// 2. MODAL DE FOTO 1:1 DO PRODUTO (CLIQUE NO ÍCONE CAMERA)
// ==========================================================================
function fecharModalFoto() {
  if (modalFotoProduto) {
    modalFotoProduto.classList.add('escondido');
    if (fotoModalImg) fotoModalImg.src = '';
  }
}

document.addEventListener('click', (event) => {
  const botaoFoto = event.target.closest('.btn-ver-foto');
  if (!botaoFoto) return;

  const produto = botaoFoto.closest('.produto');
  if (!produto || !modalFotoProduto) return;

  const caminhoFoto = botaoFoto.getAttribute('data-foto') || '';
  const nome = produto.querySelector('.nome-produto')?.textContent.trim() || '';
  const preco = produto.querySelector('.preco')?.textContent.trim() || '';

  if (fotoModalImg) {
    fotoModalImg.src = caminhoFoto;
    fotoModalImg.alt = nome;
  }
  if (fotoModalNome) fotoModalNome.textContent = nome;
  if (fotoModalPreco) fotoModalPreco.textContent = preco;

  modalFotoProduto.classList.remove('escondido');
});

if (btnFecharFoto) {
  btnFecharFoto.addEventListener('click', fecharModalFoto);
}

if (modalFotoProduto) {
  modalFotoProduto.addEventListener('click', (event) => {
    if (event.target === modalFotoProduto) {
      fecharModalFoto();
    }
  });
}

// ==========================================================================
// 3. PERSISTÊNCIA DE DADOS (LOCALSTORAGE)
// ==========================================================================
function salvarCarrinho() {
  localStorage.setItem('carrinhoSantoForno', JSON.stringify(carrinho));
  localStorage.setItem('opcaoTortaSantoForno', opcaoTortaSelecionada);
  localStorage.setItem('modalidadeSantoForno', modalidadeSelecionada);
}

function carregarCarrinho() {
  const carrinhoSalvo = localStorage.getItem('carrinhoSantoForno');
  return carrinhoSalvo ? JSON.parse(carrinhoSalvo) : {};
}

// ==========================================================================
// 4. CONTROLE DE ETAPAS (1: CARRINHO | 2: AGENDAMENTO | 3: ENTREGA)
// ==========================================================================
function irParaEtapa(numeroEtapa) {
  const ehEntrega = modalidadeSelecionada === 'entrega';
  if (numeroEtapa === 3 && !ehEntrega) numeroEtapa = 2;
  etapaAtual = numeroEtapa;

  Object.keys(paineisEtapas).forEach((num) => {
    if (paineisEtapas[num]) {
      paineisEtapas[num].classList.toggle('escondido', Number(num) !== etapaAtual);
    }
  });

  tabsEtapas.forEach((tab) => {
    tab.classList.toggle('ativa', Number(tab.dataset.etapa) === etapaAtual);
  });

  if (tabEtapa3) tabEtapa3.classList.toggle('escondido', !ehEntrega);
  if (sepEtapa3) sepEtapa3.classList.toggle('escondido', !ehEntrega);
  if (blocoObsRetirada) blocoObsRetirada.classList.toggle('escondido', ehEntrega);

  if (btnLimpar) btnLimpar.classList.toggle('escondido', etapaAtual !== 1);
  if (btnVoltarEtapa) btnVoltarEtapa.classList.toggle('escondido', etapaAtual === 1);

  if (etapaAtual === 1) {
    if (btnAvancarEtapa) {
      btnAvancarEtapa.classList.remove('escondido');
      btnAvancarEtapa.textContent = 'Continuar →';
    }
    if (btnEnviarWhatsapp) btnEnviarWhatsapp.classList.add('escondido');
  } else if (etapaAtual === 2) {
    if (ehEntrega) {
      if (btnAvancarEtapa) {
        btnAvancarEtapa.classList.remove('escondido');
        btnAvancarEtapa.textContent = 'Ir para Entrega →';
      }
      if (btnEnviarWhatsapp) btnEnviarWhatsapp.classList.add('escondido');
    } else {
      if (btnAvancarEtapa) btnAvancarEtapa.classList.add('escondido');
      if (btnEnviarWhatsapp) btnEnviarWhatsapp.classList.remove('escondido');
    }
  } else if (etapaAtual === 3) {
    if (btnAvancarEtapa) btnAvancarEtapa.classList.add('escondido');
    if (btnEnviarWhatsapp) btnEnviarWhatsapp.classList.remove('escondido');
    if (inputNomeRecebedor && !inputNomeRecebedor.value.trim() && inputNomeCliente) {
      inputNomeRecebedor.value = inputNomeCliente.value.trim();
    }
  }
}

function validarEtapa1() {
  const nomesProdutos = Object.keys(carrinho);
  if (nomesProdutos.length === 0) {
    alert('Seu carrinho está vazio! Adicione pelo menos um item do cardápio para continuar.');
    return false;
  }
  const temTorta = nomesProdutos.some((nome) => carrinho[nome].categoria === 'tortas');
  if (temTorta && !opcaoTortaSelecionada) {
    if (avisoTortaObrigatoria) avisoTortaObrigatoria.classList.remove('escondido');
    alert('Por favor, selecione como deseja retirar sua(s) torta(s): Congelada ou Pronta para consumo.');
    return false;
  }
  return true;
}

function validarEtapa2() {
  let valido = true;
  if (!inputNomeCliente || !inputNomeCliente.value.trim()) {
    if (avisoNomeObrigatorio) avisoNomeObrigatorio.classList.remove('escondido');
    if (inputNomeCliente) inputNomeCliente.classList.add('input-invalido');
    valido = false;
  }
  if (!inputDataRetirada || !inputDataRetirada.value) {
    if (avisoDataObrigatoria) avisoDataObrigatoria.classList.remove('escondido');
    if (inputDataRetirada) inputDataRetirada.classList.add('input-invalido');
    valido = false;
  }
  if (!valido) {
    alert('Por favor, preencha seu nome e a data desejada para continuar.');
  }
  return valido;
}

tabsEtapas.forEach((tab) => {
  tab.addEventListener('click', () => {
    const destino = Number(tab.dataset.etapa);
    if (destino === 1) irParaEtapa(1);
    if (destino === 2 && validarEtapa1()) irParaEtapa(2);
    if (destino === 3 && validarEtapa1() && validarEtapa2()) irParaEtapa(3);
  });
});

if (btnAvancarEtapa) {
  btnAvancarEtapa.addEventListener('click', () => {
    if (etapaAtual === 1 && validarEtapa1()) {
      irParaEtapa(2);
    } else if (etapaAtual === 2 && validarEtapa2()) {
      irParaEtapa(3);
    }
  });
}

if (btnVoltarEtapa) {
  btnVoltarEtapa.addEventListener('click', () => {
    if (etapaAtual > 1) irParaEtapa(etapaAtual - 1);
  });
}

// ==========================================================================
// 5. CONTROLE DOS MODAIS & MENU MOBILE
// ==========================================================================
if (btnAbrirCarrinho) {
  btnAbrirCarrinho.addEventListener('click', () => {
    irParaEtapa(1);
    if (modalCarrinho) modalCarrinho.classList.remove('escondido');
  });
}

if (btnFecharModal) {
  btnFecharModal.addEventListener('click', () => {
    if (modalCarrinho) modalCarrinho.classList.add('escondido');
  });
}

if (modalCarrinho) {
  modalCarrinho.addEventListener('click', (event) => {
    if (event.target === modalCarrinho) {
      modalCarrinho.classList.add('escondido');
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    fecharModalFoto();
    if (modalCarrinho) modalCarrinho.classList.add('escondido');
  }
});

const menuToggle = document.querySelector('#menu-toggle');
document.querySelectorAll('.menu-navegacao a').forEach((link) => {
  link.addEventListener('click', () => {
    if (menuToggle) menuToggle.checked = false;
  });
});

// ==========================================================================
// 6. FEEDBACK VISUAL DO CARRINHO FLUTUANTE
// ==========================================================================
let timerEsconderLembrete;
let timerEsconderAdicionado;

function dispararAvisoItemAdicionado() {
  if (btnAbrirCarrinho) {
    btnAbrirCarrinho.classList.remove('carrinho-pulsando');
    void btnAbrirCarrinho.offsetWidth;
    btnAbrirCarrinho.classList.add('carrinho-pulsando');
  }

  if (balaoItemAdicionado) {
    balaoItemAdicionado.classList.remove('escondido');
    clearTimeout(timerEsconderAdicionado);
    timerEsconderAdicionado = setTimeout(() => {
      balaoItemAdicionado.classList.add('escondido');
    }, 1500);
  }
}

function mostrarLembretePeriodico() {
  if (!tooltipLembrete) return;
  tooltipLembrete.classList.remove('escondido');
  clearTimeout(timerEsconderLembrete);
  timerEsconderLembrete = setTimeout(() => {
    tooltipLembrete.classList.add('escondido');
  }, 5000);
}

if (tooltipLembrete) {
  setTimeout(mostrarLembretePeriodico, 3000);
  setInterval(mostrarLembretePeriodico, 60000);
  if (btnAbrirCarrinho) {
    btnAbrirCarrinho.addEventListener('click', () => {
      clearTimeout(timerEsconderLembrete);
      tooltipLembrete.classList.add('escondido');
    });
  }
}

// ==========================================================================
// 7. RENDERIZAÇÃO DOS ITENS E CÁLCULO DE TOTAIS
// ==========================================================================
function atualizarCarrinho() {
  salvarCarrinho();
  if (!listaCarrinho) return;

  listaCarrinho.innerHTML = '';

  let totalItens = 0;
  let valorTotal = 0;
  let temTortaNoCarrinho = false;

  const nomesProdutos = Object.keys(carrinho);

  if (nomesProdutos.length === 0) {
    listaCarrinho.innerHTML = '<li class="item-vazio">Nenhum item adicionado ainda.</li>';
    if (contador) contador.textContent = 0;
    if (totalPedidoElemento) totalPedidoElemento.textContent = 'R$ 0,00';
    if (blocoOpcaoTorta) blocoOpcaoTorta.classList.add('escondido');
    return;
  }

  nomesProdutos.forEach((nome) => {
    const item = carrinho[nome];
    if (item.categoria === 'tortas') temTortaNoCarrinho = true;

    const adicionalCorte = (item.categoria === 'paes' && item.cortado) ? (5 * item.quantidade) : 0;
    const subtotal = (item.preco * item.quantidade) + adicionalCorte;

    totalItens += item.quantidade;
    valorTotal += subtotal;

    const precoUnitarioFormatado = 'R$ ' + item.preco.toFixed(2).replace('.', ',');
    const subtotalFormatado = 'R$ ' + subtotal.toFixed(2).replace('.', ',');

    const htmlCortePao = item.categoria === 'paes'
      ? `<label class="opcao-corte-pao">
           <input type="checkbox" class="checkbox-cortar-pao" data-nome="${nome}" ${item.cortado ? 'checked' : ''} />
           <span>Pão cortado (+R$ 5,00/un.)</span>
         </label>`
      : '';

    const li = document.createElement('li');
    li.className = 'item-carrinho-linha';
    li.innerHTML = `
      <div class="item-coluna-detalhes">
        <span class="nome-produto-carrinho item-info-nome">${nome}</span>
        <span class="item-info-unitario">${precoUnitarioFormatado} un. × ${item.quantidade}</span>
        ${htmlCortePao}
      </div>

      <div class="item-coluna-acoes">
        <span class="item-info-subtotal">${subtotalFormatado}</span>
        <div class="item-controles">
          <button class="btn-qtd btn-diminuir" data-nome="${nome}">-</button>
          <span class="qtd-numero">${item.quantidade}</span>
          <button class="btn-qtd btn-aumentar" data-nome="${nome}">+</button>
          <button class="btn-remover-item" data-nome="${nome}">✕</button>
        </div>
      </div>
    `;

    listaCarrinho.appendChild(li);
  });

  if (blocoOpcaoTorta) {
    if (temTortaNoCarrinho) {
      blocoOpcaoTorta.classList.remove('escondido');
      radiosTorta.forEach((radio) => {
        radio.checked = (radio.value === opcaoTortaSelecionada);
      });
      if (avisoTortaObrigatoria) {
        avisoTortaObrigatoria.classList.toggle('escondido', Boolean(opcaoTortaSelecionada));
      }
    } else {
      blocoOpcaoTorta.classList.add('escondido');
      opcaoTortaSelecionada = '';
    }
  }

  if (modalidadeSelecionada === 'entrega') {
    valorTotal += 5;
  }

  if (contador) contador.textContent = totalItens;
  if (totalPedidoElemento) {
    totalPedidoElemento.textContent = 'R$ ' + valorTotal.toFixed(2).replace('.', ',');
  }
}

// ==========================================================================
// 8. EVENTOS DE INTERAÇÃO COM PRODUTOS, CAMPOS E LIMPEZA
// ==========================================================================
document.addEventListener('click', (event) => {
  const botaoAdicionar = event.target.closest('.btn-adicionar');
  if (!botaoAdicionar) return;

  const produto = botaoAdicionar.closest('.produto');
  if (!produto) return;

  const nome = produto.querySelector('.nome-produto').textContent.trim();
  const precoTexto = produto.querySelector('.preco').textContent;
  const precoNumerico = parseFloat(precoTexto.replace('R$', '').replace(',', '.').trim());

  const secaoPai = produto.closest('.secao-cardapio');
  const categoria = secaoPai ? secaoPai.id : '';

  if (carrinho[nome]) {
    carrinho[nome].quantidade += 1;
  } else {
    carrinho[nome] = {
      preco: precoNumerico,
      quantidade: 1,
      categoria: categoria,
      cortado: false
    };
  }

  atualizarCarrinho();
  dispararAvisoItemAdicionado();
});

if (listaCarrinho) {
  listaCarrinho.addEventListener('click', (event) => {
    const alvo = event.target;
    const nome = alvo.getAttribute('data-nome');
    if (!nome || !carrinho[nome]) return;

    if (alvo.classList.contains('btn-aumentar')) {
      carrinho[nome].quantidade += 1;
      atualizarCarrinho();
    } else if (alvo.classList.contains('btn-diminuir')) {
      carrinho[nome].quantidade -= 1;
      if (carrinho[nome].quantidade <= 0) delete carrinho[nome];
      atualizarCarrinho();
    } else if (alvo.classList.contains('btn-remover-item')) {
      delete carrinho[nome];
      atualizarCarrinho();
    }
  });

  listaCarrinho.addEventListener('change', (event) => {
    const alvo = event.target;
    if (alvo.classList.contains('checkbox-cortar-pao')) {
      const nome = alvo.getAttribute('data-nome');
      if (nome && carrinho[nome]) {
        carrinho[nome].cortado = alvo.checked;
        atualizarCarrinho();
      }
    }
  });
}

radiosTorta.forEach((radio) => {
  radio.addEventListener('change', (event) => {
    opcaoTortaSelecionada = event.target.value;
    atualizarCarrinho();
  });
});

radiosModalidade.forEach((radio) => {
  if (radio.value === modalidadeSelecionada) radio.checked = true;
  radio.addEventListener('change', (event) => {
    modalidadeSelecionada = event.target.value;
    atualizarCarrinho();
    irParaEtapa(etapaAtual);
  });
});

function vincularCampoSalvo(input, chaveStorage, avisoEl) {
  if (!input) return;
  const salvo = localStorage.getItem(chaveStorage);
  if (salvo) input.value = salvo;

  input.addEventListener('input', () => {
    localStorage.setItem(chaveStorage, input.value);
    if (input.value.trim()) {
      input.classList.remove('input-invalido');
      if (avisoEl) avisoEl.classList.add('escondido');
    }
  });
}

vincularCampoSalvo(inputNomeCliente, 'nomeClienteSantoForno', avisoNomeObrigatorio);
vincularCampoSalvo(inputNomeRecebedor, 'nomeRecebedorSantoForno');
vincularCampoSalvo(inputEnderecoEntrega, 'enderecoSantoForno', avisoEnderecoObrigatorio);
vincularCampoSalvo(inputObservacoes, 'observacoesSantoForno');
vincularCampoSalvo(inputObservacoesEntrega, 'observacoesEntregaSantoForno');

function obterDataHojeISO() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

function verificarPrazoData(dataSelecionadaStr) {
  if (!avisoPrazoCurto) return;
  if (!dataSelecionadaStr) {
    avisoPrazoCurto.classList.add('escondido');
    return;
  }
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const [ano, mes, dia] = dataSelecionadaStr.split('-').map(Number);
  const dataEscolhida = new Date(ano, mes - 1, dia);
  dataEscolhida.setHours(0, 0, 0, 0);
  const diferencaDias = Math.round((dataEscolhida - hoje) / (1000 * 60 * 60 * 24));
  avisoPrazoCurto.classList.toggle('escondido', !(diferencaDias >= 0 && diferencaDias < 3));
}

if (inputDataRetirada) {
  inputDataRetirada.min = obterDataHojeISO();
  inputDataRetirada.addEventListener('click', () => {
    if (typeof inputDataRetirada.showPicker === 'function') inputDataRetirada.showPicker();
  });

  const dataSalva = localStorage.getItem('dataRetiradaSantoForno');
  if (dataSalva && dataSalva >= inputDataRetirada.min) {
    inputDataRetirada.value = dataSalva;
    verificarPrazoData(dataSalva);
  }

  inputDataRetirada.addEventListener('change', (event) => {
    const valorData = event.target.value;
    localStorage.setItem('dataRetiradaSantoForno', valorData);
    verificarPrazoData(valorData);
    if (valorData) {
      if (avisoDataObrigatoria) avisoDataObrigatoria.classList.add('escondido');
      inputDataRetirada.classList.remove('input-invalido');
    }
  });
}

if (btnLimpar) {
  btnLimpar.addEventListener('click', () => {
    carrinho = {};
    opcaoTortaSelecionada = '';
    modalidadeSelecionada = 'retirada';

    [
      'carrinhoSantoForno', 'opcaoTortaSantoForno', 'modalidadeSantoForno',
      'nomeClienteSantoForno', 'dataRetiradaSantoForno', 'nomeRecebedorSantoForno',
      'enderecoSantoForno', 'observacoesSantoForno', 'observacoesEntregaSantoForno'
    ].forEach((chave) => localStorage.removeItem(chave));

    radiosTorta.forEach((r) => { r.checked = false; });
    radiosModalidade.forEach((r) => { r.checked = (r.value === 'retirada'); });
    [inputNomeCliente, inputDataRetirada, inputNomeRecebedor, inputEnderecoEntrega, inputObservacoes, inputObservacoesEntrega]
      .forEach((el) => { if (el) el.value = ''; });

    if (avisoPrazoCurto) avisoPrazoCurto.classList.add('escondido');
    atualizarCarrinho();
    irParaEtapa(1);
  });
}

// ==========================================================================
// 9. ENVIAR PEDIDO FORMATADO PARA O WHATSAPP
// ==========================================================================
function formatarDataBR(dataISO) {
  if (!dataISO) return '';
  const [ano, mes, dia] = dataISO.split('-');
  return `${dia}/${mes}/${ano}`;
}

if (btnEnviarWhatsapp) {
  btnEnviarWhatsapp.addEventListener('click', () => {
    if (!validarEtapa1()) { irParaEtapa(1); return; }
    if (!validarEtapa2()) { irParaEtapa(2); return; }

    const ehEntrega = modalidadeSelecionada === 'entrega';
    if (ehEntrega && (!inputEnderecoEntrega || !inputEnderecoEntrega.value.trim())) {
      if (avisoEnderecoObrigatorio) avisoEnderecoObrigatorio.classList.remove('escondido');
      if (inputEnderecoEntrega) {
        inputEnderecoEntrega.classList.add('input-invalido');
        inputEnderecoEntrega.focus();
      }
      alert('Por favor, informe o endereço completo para entrega.');
      return;
    }

    const nomeCliente = inputNomeCliente.value.trim();
    const nomesProdutos = Object.keys(carrinho);
    const temTorta = nomesProdutos.some((nome) => carrinho[nome].categoria === 'tortas');

    let mensagem = `Olá, Santo Forno! Meu nome é *${nomeCliente}* e gostaria de fazer o seguinte pedido:\n\n`;
    mensagem += '🛒 *ITENS DO PEDIDO:*\n';

    let valorTotal = 0;

    nomesProdutos.forEach((nome) => {
      const item = carrinho[nome];
      const adicionalCorte = (item.categoria === 'paes' && item.cortado) ? (5 * item.quantidade) : 0;
      const subtotal = (item.preco * item.quantidade) + adicionalCorte;
      valorTotal += subtotal;

      const subtotalFormatado = 'R$ ' + subtotal.toFixed(2).replace('.', ',');
      const detalheCorte = (item.categoria === 'paes' && item.cortado) ? ' _(Pão cortado)_' : '';

      mensagem += `• ${item.quantidade}x ${nome}${detalheCorte} — ${subtotalFormatado}\n`;
    });

    if (temTorta && opcaoTortaSelecionada) {
      mensagem += `\n🥧 *Preparo da Torta:* ${opcaoTortaSelecionada}\n`;
    }

    mensagem += `\n📅 *Data desejada:* ${formatarDataBR(inputDataRetirada.value)}\n`;

    if (ehEntrega) {
      valorTotal += 5;
      const recebedor = inputNomeRecebedor?.value.trim() || nomeCliente;
      const endereco = inputEnderecoEntrega.value.trim();

      mensagem += `\n🚚 *Entrega:* Frete Serra Negra (+R$ 5,00)\n`;
      mensagem += `• *Recebedor:* ${recebedor}\n`;
      mensagem += `• *Endereço:* ${endereco}\n`;

      if (inputObservacoesEntrega && inputObservacoesEntrega.value.trim()) {
        mensagem += `📝 *Observações:* ${inputObservacoesEntrega.value.trim()}\n`;
      }
    } else {
      mensagem += `\n🏠 *Modalidade:* Retirada no local (ou frete a consultar)\n`;
      if (inputObservacoes && inputObservacoes.value.trim()) {
        mensagem += `📝 *Observações:* ${inputObservacoes.value.trim()}\n`;
      }
    }

    const totalGeralFormatado = 'R$ ' + valorTotal.toFixed(2).replace('.', ',');
    mensagem += `\n💰 *TOTAL ESTIMADO:* ${totalGeralFormatado}\n\n`;
    mensagem += '_Aguardo a confirmação da disponibilidade e chave Pix!_';

    const numeroWhatsapp = '5519999213704';
    const urlWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`;
    window.open(urlWhatsapp, '_blank');
  });
}

// ==========================================================================
// 10. INICIALIZAÇÃO
// ==========================================================================
atualizarCarrinho();
irParaEtapa(1);