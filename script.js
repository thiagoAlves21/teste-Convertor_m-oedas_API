// Elementos
const selectMoeda = document.getElementById("Bandera");
const botao = document.getElementById("converter");
const input = document.getElementById("input");
const moedaOriginal = document.getElementById("valor_Real");
const moedaConvertida = document.getElementById("valor_Converter");
const nomeMoeda = document.getElementById("moeda_dolar");
const imgBandeira = document.getElementById("mudar_bandeira");
// Evento
selectMoeda.addEventListener("change", trocar);
botao.addEventListener("click", converter);

// Objeto de moedas
const MOEDAS = {
    dolar: { nome: "Dólar", locale: "en-US", currency: "USD", taxa: 0, img: "./img/EUA.png" },
    euro: { nome: "Euro", locale: "de-DE", currency: "EUR", taxa: 0, img: "./img/euro.png" },
    libra: { nome: "Libra", locale: "en-GB", currency: "GBP", taxa: 0, img: "./img/libra.png" },
    bitcoin: { nome: "Bitcoin", locale: "en-US", currency: "BTC", taxa: 0, img: "./img/biticoin.png" }
};

// Buscar cotação da API
async function buscarCotacoes() {
    try {
        const resposta = await fetch(
            "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL"
        );

        const dados = await resposta.json();

        MOEDAS.dolar.taxa = Number(dados.USDBRL.bid);
        MOEDAS.euro.taxa = Number(dados.EURBRL.bid);
        MOEDAS.libra.taxa = Number(dados.GBPBRL.bid);
        MOEDAS.bitcoin.taxa = Number(dados.BTCBRL.bid);

    } catch (erro) {
        console.error("Erro ao buscar API:", erro);
    }
}

// Converter valores
function converter() {
    const valor = parseFloat(input.value);
    const moedaSelecionada = selectMoeda.value;

    if (!valor || valor <= 0) {
        alert("Digite um valor válido");
        return;
    }

    const moeda = MOEDAS[moedaSelecionada];

    if (!moeda || moeda.taxa === 0) {
        alert("Aguarde carregar as cotações...");
        return;
    }

    // Mostrar valor em real
    moedaOriginal.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(valor);

    const resultado = valor / moeda.taxa;

    // Bitcoin separado (não usa Intl)
    if (moedaSelecionada === "bitcoin") {
        moedaConvertida.innerHTML = resultado.toFixed(8) + " BTC";
    } else {
        moedaConvertida.innerHTML = new Intl.NumberFormat(
            moeda.locale,
            {
                style: "currency",
                currency: moeda.currency
            }
        ).format(resultado);
    }
}

// Trocar bandeira e nome
function trocar() {
    const moedaSelecionada = selectMoeda.value;
    const moeda = MOEDAS[moedaSelecionada];

    if (!moeda) return;

    nomeMoeda.innerHTML = moeda.nome;
    imgBandeira.src = moeda.img;

    converter();
}

// Inicialização
buscarCotacoes();
setInterval(buscarCotacoes, 60000);