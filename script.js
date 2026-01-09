const piese = [
    { id: 1, nume: "Turbină Hibridă Stage 1", pret: 2500, imagine: "https://via.placeholder.com/150" },
    { id: 2, nume: "Injectoare 535d (Set)", pret: 3200, imagine: "https://via.placeholder.com/150" },
    { id: 3, nume: "Intercooler Upgrade XL", pret: 1200, imagine: "https://via.placeholder.com/150" },
    { id: 4, nume: "Downpipe Inox 76mm", pret: 600, imagine: "https://via.placeholder.com/150" },
    { id: 5, nume: "Senzor MAP 4 Bari", pret: 250, imagine: "https://via.placeholder.com/150" },
    { id: 6, nume: "Kit Ambreiaj Kevlar", pret: 1800, imagine: "https://via.placeholder.com/150" }
];

let cos = [];

function afiseazaProduse() {
    const container = document.getElementById('product-grid');
    container.innerHTML = piese.map(piesa => `
        <div class="card">
            <img src="${piesa.imagine}" alt="${piesa.nume}">
            <h3>${piesa.nume}</h3>
            <p class="price">${piesa.pret} RON</p>
            <button class="btn-add" onclick="adaugaInCos(${piesa.id})">Adaugă în coș</button>
        </div>
    `).join('');
}

function adaugaInCos(id) {
    const piesa = piese.find(p => p.id === id);
    cos.push(piesa);
    actualizeazaInterfata();
}

function actualizeazaInterfata() {
    document.getElementById('cart-count').innerText = cos.length;
    const listaCos = document.getElementById('cart-items');
    listaCos.innerHTML = cos.map((item, index) => `
        <li>${item.nume} - ${item.pret} RON <button onclick="stergeProdus(${index})">x</button></li>
    `).join('');
    
    const total = cos.reduce((sum, item) => sum + item.pret, 0);
    document.getElementById('cart-total').innerText = total;
}

function stergeProdus(index) {
    cos.splice(index, 1);
    actualizeazaInterfata();
}

function toggleCart() {
    document.getElementById('cart-modal').classList.toggle('hidden');
}

function checkout() {
    if(cos.length === 0) return alert("Coșul este gol!");
    alert("Comandă trimisă cu succes! Vei fi contactat pentru detalii.");
    cos = [];
    actualizeazaInterfata();
    toggleCart();
}

// Initializare
afiseazaProduse();