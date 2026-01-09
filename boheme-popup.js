(function () {
  // No ejecutar en admin
  if (location.pathname.startsWith('/epages')) return;

  function initBohemePopup() {
    // Evitar duplicados
    if (document.getElementById('boheme-popup')) return;

    const popup = document.createElement('div');
    popup.id = 'boheme-popup';

    popup.innerHTML = `
      <style>
        #boheme-popup {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: sans-serif;
        }
        #boheme-popup .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,.6);
        }
        #boheme-popup .modal {
          position: relative;
          width: 300px;
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          z-index: 1;
          box-shadow: 0 15px 40px rgba(0,0,0,.4);
        }
        #boheme-popup img {
          width: 100%;
          display: block;
        }
        #boheme-popup .body {
          padding: 18px;
          text-align: center;
        }
        #boheme-popup h2 {
          font-family: 'Great Vibes', cursive;
          font-size: 32px;
          margin: 0 0 6px;
        }
        #boheme-popup p {
          font-size: 14px;
          margin-bottom: 14px;
        }
        #boheme-popup a.btn {
          display: inline-block;
          background: #000;
          color: #fff;
          padding: 9px 22px;
          border-radius: 20px;
          text-decoration: none;
        }
        #boheme-popup button.close {
          position: absolute;
          top: 6px;
          right: 8px;
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
        }
      </style>

      <div class="overlay"></div>
      <div class="modal">
        <button class="close" aria-label="Cerrar">×</button>
        <img src="https://assets.zyrosite.com/Y4LPvar7wruQe9PG/rebajas-enero-web-popup-5P2TJQjkpwQnJiZ7.png" alt="Rebajas Bohème">
        <div class="body">
          <h2>Primeras Rebajas</h2>
          <p>Hasta -30% en prendas seleccionadas</p>
          <a class="btn" href="https://bohememoda.store/c/productos">Descubrir</a>
        </div>
      </div>
    `;

    document.body.appendChild(popup);

    const close = () => popup.remove();
    popup.querySelector('.close').addEventListener('click', close);
    popup.querySelector('.overlay').addEventListener('click', close);
  }

  // 🔁 Reintentar hasta que ePages termine de montar el DOM
  let tries = 0;
  const timer = setInterval(() => {
    tries++;
    if (document.body) {
      initBohemePopup();
      clearInterval(timer);
    }
    if (tries > 20) clearInterval(timer);
  }, 300);
})();
