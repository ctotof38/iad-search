document.getElementById('copy-btn')?.addEventListener('click', () => {
  const statusEl = document.getElementById('status');

  chrome.runtime.sendMessage({ action: 'getToken' }, (response) => {
    if (response && response.token) {
      const targetUrl = `http://localhost:8000/?token=${encodeURIComponent(response.token)}`;

      chrome.tabs.create({ url: targetUrl }, () => {
        if (chrome.runtime.lastError) {
          if (statusEl) statusEl.textContent = "Erreur lors de l'ouverture de l'onglet.";
          return;
        }
        if (statusEl) statusEl.textContent = 'Onglet ouvert vers localhost:8000 !';
      });
    } else {
      if (statusEl) {
        statusEl.textContent = "Aucune clé trouvée, effectue une recherche sur Playiad";
      }
    }
  });
});