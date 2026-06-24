function getSaved() {
    return JSON.parse(localStorage.getItem("saved")) || [];
  }
  
  function removeProduct(id) {
    let saved = getSaved().filter(p => p.id !== id);
    localStorage.setItem("saved", JSON.stringify(saved));
    render();
  }
  
  function render() {
    const saved = getSaved();
  
    document.getElementById("favorites").innerHTML = saved.map(p => `
      <div class="card">
        <img src="${p.image}">
        <div class="card-body">
          <h3>${p.name}</h3>
          <div class="price">${p.price} TL</div>
          <p>${p.store}</p>
  
          <button onclick="removeProduct('${p.id}')">Kaldır</button>
        </div>
      </div>
    `).join("");
  }
  
  async function askAI() {
    const products = getSaved();
  
    const res = await fetch("/api/ask-ai", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ products })
    });
  
    const data = await res.json();
    document.getElementById("result").innerText = data.explanation;
  }
  
  render();