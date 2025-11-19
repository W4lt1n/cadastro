const form = document.getElementById("form-cadastro");

// Buscar endereço automaticamente via CEP
document.getElementById("cep").addEventListener("blur", () => {
    let cep = document.getElementById("cep").value;

    if (cep.length === 8) {
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(res => res.json())
            .then(dados => {
                document.getElementById("logradouro").value = dados.logradouro;
                document.getElementById("bairro").value = dados.bairro;
                document.getElementById("cidade").value = dados.localidade;
                document.getElementById("estado").value = dados.uf;
            });
    }
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const cliente = {
        nome: nome.value,
        email: email.value,
        telefone: telefone.value,
        cep: cep.value,
        logradouro: logradouro.value,
        bairro: bairro.value,
        cidade: cidade.value,
        estado: estado.value
    };

    localStorage.setItem("cliente", JSON.stringify(cliente));

    buscarClima(cliente.cidade);
});

async function buscarClima(cidade) {
    const geo = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${cidade}`
    );
    const dadosGeo = await geo.json();

    const lat = dadosGeo[0].lat;
    const lon = dadosGeo[0].lon;

    // Busca clima via Open-Meteo (sem chave)
    const climaRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
    );

    const clima = await climaRes.json();

    const temperatura = clima.current_weather.temperature;
    const hora = clima.current_weather.time;

    const tempEl = document.getElementById("temp");
    const horaEl = document.getElementById("hora");

    // Exibe hora
    horaEl.textContent = "Hora local: " + hora;

    // Exibe temperatura com cor
    if (temperatura < 15) {
        tempEl.className = "temp-frio";
    } else if (temperatura >= 15 && temperatura <= 30) {
        tempEl.className = "temp-ameno";
    } else {
        tempEl.className = "temp-quente";
    }

    tempEl.textContent = `Temperatura: ${temperatura}°C`;
}