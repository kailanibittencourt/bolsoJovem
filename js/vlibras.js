function initVLibras() {
  if (document.querySelector('[vw]')) return;

  const widgetContainer = document.createElement('div');
  widgetContainer.setAttribute('vw', '');
  widgetContainer.className = 'enabled';

  widgetContainer.innerHTML = `
    <div vw-access-button class="active"></div>
    <div vw-plugin-wrapper>
      <div class="vw-plugin-top-wrapper"></div>
    </div>
  `;

  document.body.appendChild(widgetContainer);

  const vlibrasScript = document.createElement('script');
  vlibrasScript.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';

  vlibrasScript.onload = () => {
    if (window.VLibras) {
      new window.VLibras.Widget('https://vlibras.gov.br/app');
    }
  };

  document.body.appendChild(vlibrasScript);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initVLibras);
} else {
  initVLibras();
}
