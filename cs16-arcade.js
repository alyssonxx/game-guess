// Piloto CS 1.6: serviço separado do EmulatorJS-Netplay/KOF e do Firebase.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  async function setup() {
    const card = byId('cs16ArcadeCard');
    const join = byId('cs16JoinButton');
    const copy = byId('cs16CopyButton');
    const status = byId('cs16PilotStatus');
    if (!card || !join || !copy || !status) return;
    let url = '';
    try {
      const response = await fetch('/api/cs16-config', { cache: 'no-store' });
      if (!response.ok) return;
      const cfg = await response.json();
      if (!cfg?.enabled || typeof cfg.url !== 'string') return;
      const parsed = new URL(cfg.url);
      if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return;
      url = parsed.origin;
    } catch (error) {
      console.warn('CS 1.6 indisponível:', error);
      return;
    }
    card.style.display = '';
    join.addEventListener('click', () => {
      // Usa clique direto (não execução automática) para evitar bloqueador de pop-ups.
      const newTab = window.open(url, '_blank', 'noopener,noreferrer');
      status.textContent = 'Servidor aberto em outra aba. Se não abrir, habilite pop-ups deste site.';
      // Alguns navegadores retornam null para no-opener mesmo quando a aba abriu.
      void newTab;
    });
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = 'Link do servidor copiado. Envie apenas aos amigos convidados.';
      } catch (error) {
        status.textContent = `Copie e compartilhe: ${url}`;
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
