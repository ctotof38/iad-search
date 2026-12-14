document.getElementById('copy-btn')?.addEventListener('click', () => {
  const statusEl = document.getElementById('status');

  chrome.runtime.sendMessage({ action: 'getToken' }, async (response) => {
    if (response && response.token) {
      let copied = false;

      try {
        await navigator.clipboard.writeText(response.token);
        copied = true;
      } catch (err) {
        console.error('Erreur presse-papier :', err);
      }

      const targetUrl = `http://localhost:8000/?token=${encodeURIComponent(response.token)}`;

      chrome.tabs.create({ url: targetUrl }, () => {
        if (chrome.runtime.lastError) {
          if (statusEl) {
            statusEl.textContent = copied
              ? "Clé copiée, mais erreur lors de l'ouverture de l'onglet."
              : "Erreur lors de l'ouverture de l'onglet.";
          }
          return;
        }

        if (statusEl) {
          statusEl.textContent = copied
            ? 'Clé copiée et onglet ouvert !'
            : 'Onglet ouvert (copie presse-papier refusée).';
        }
      });
    } else {
      if (statusEl) {
        statusEl.textContent = 'Aucune clé trouvée, effectue une recherche sur Playiad';
      }
    }
  });
});