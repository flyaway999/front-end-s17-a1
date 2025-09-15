// Chave da API do OpenWeather
const API_KEY = "7beeff8381a5a1f75ca3b256874ed52a";

// === 3.1: Requisição com FETCH ===
async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Cidade não encontrada ou erro na API");
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        displayError(error.message);
    }
}

// === 3.2: Requisição com AXIOS ===
async function axiosWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`;

    try {
        const response = await axios.get(url);
        displayWeather(response.data);

    } catch (error) {
        if (error.response) {
            displayError("Erro: " + (error.response.data.message || "Cidade não encontrada"));
        } else {
            displayError(error.message);
        }
    }
}

// === 4.1: Exibir resultados na tela ===
function displayWeather(data) {
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `
        <h2>🌍 Clima em ${data.name}</h2>
        <p>🌡️ Temperatura: ${data.main.temp}°C</p>
        <p>💧 Umidade: ${data.main.humidity}%</p>
        <p>☁️ Descrição: ${data.weather[0].description}</p>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="${data.weather[0].description}" />
    `;
    document.getElementById("error").innerHTML = "";
}

// === 4.2: Exibir erro na tela ===
function displayError(message) {
    const errorDiv = document.getElementById("error");
    errorDiv.innerHTML = `<p style="color: red;">❌ ${message}</p>`;
    document.getElementById("result").innerHTML = "";
}

// === 5: Função principal chamada pelo botão ===
function getWeather() {
    const city = document.getElementById("city").value.trim();
    const method = document.getElementById("method").value;

    if (!city) {
        displayError("⚠️ Por favor, insira o nome de uma cidade");
        return;
    }

    if (method === "fetch") {
        fetchWeather(city);
    } else {
        axiosWeather(city);
    }
}
