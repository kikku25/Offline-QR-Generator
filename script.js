(function () {
  'use strict';

  const tabs = document.querySelectorAll('.tab');
  const panelText = document.getElementById('panel-text');
  const panelWifi = document.getElementById('panel-wifi');

  const textInput = document.getElementById('textInput');
  const wifiSsid = document.getElementById('wifiSsid');
  const wifiPass = document.getElementById('wifiPass');
  const wifiSec = document.getElementById('wifiSec');

  const fgColor = document.getElementById('fgColor');
  const bgColor = document.getElementById('bgColor');
  const fgHex = document.getElementById('fgHex');
  const bgHex = document.getElementById('bgHex');
  const sizeSelect = document.getElementById('sizeSelect');
  const eccSelect = document.getElementById('eccSelect');

  const qrCanvas = document.getElementById('qrCanvas');
  const placeholder = document.getElementById('placeholder');
  const errorMsg = document.getElementById('errorMsg');

  const downloadPngBtn = document.getElementById('downloadPngBtn');
  const downloadSvgBtn = document.getElementById('downloadSvgBtn');
  const copyBtn = document.getElementById('copyBtn');

  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  let activeTab = 'text';
  let currentMatrix = null;

  function escapeWifiValue(str) {
    return str.replace(/([\\;,:"])/g, '\\$1');
  }

  function getPayload() {
    if (activeTab === 'wifi') {
      const ssid = wifiSsid.value.trim();
      if (!ssid) return '';
      const sec = wifiSec.value;
      const pass = sec === 'nopass' ? '' : wifiPass.value;
      return `WIFI:T:${sec};S:${escapeWifiValue(ssid)};P:${escapeWifiValue(pass)};;`;
    }
    return textInput.value.trim();
  }

  function setButtonsEnabled(enabled) {
    downloadPngBtn.disabled = !enabled;
    downloadSvgBtn.disabled = !enabled;
    copyBtn.disabled = !enabled;
  }

  function renderQR() {
    fgHex.textContent = fgColor.value;
    bgHex.textContent = bgColor.value;

    const payload = getPayload();
    if (!payload) {
      currentMatrix = null;
      qrCanvas.hidden = true;
      errorMsg.hidden = true;
      placeholder.hidden = false;
      setButtonsEnabled(false);
      return;
    }

    try {
      currentMatrix = OfflineQR.generateMatrix(payload, eccSelect.value);
      OfflineQR.toCanvas(currentMatrix, qrCanvas, {
        size: parseInt(sizeSelect.value, 10),
        fg: fgColor.value,
        bg: bgColor.value,
        quietZone: 4
      });
      placeholder.hidden = true;
      errorMsg.hidden = true;
      qrCanvas.hidden = false;
      setButtonsEnabled(true);
    } catch (err) {
      currentMatrix = null;
      qrCanvas.hidden = true;
      placeholder.hidden = true;
      errorMsg.textContent = err.message || 'Could not generate QR code.';
      errorMsg.hidden = false;
      setButtonsEnabled(false);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.tab;
      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      panelText.hidden = activeTab !== 'text';
      panelWifi.hidden = activeTab !== 'wifi';
      renderQR();
    });
  });

  [textInput, wifiSsid, wifiPass].forEach((el) => el.addEventListener('input', renderQR));
  [wifiSec, fgColor, bgColor, sizeSelect, eccSelect].forEach((el) =>
    el.addEventListener('input', renderQR)
  );

  downloadPngBtn.addEventListener('click', () => {
    if (!currentMatrix) return;
    const link = document.createElement('a');
    link.href = qrCanvas.toDataURL('image/png');
    link.download = 'qrcode.png';
    link.click();
  });

  downloadSvgBtn.addEventListener('click', () => {
    if (!currentMatrix) return;
    const svg = OfflineQR.toSVG(currentMatrix, {
      fg: fgColor.value,
      bg: bgColor.value,
      quietZone: 4
    });
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'qrcode.svg';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  copyBtn.addEventListener('click', async () => {
    if (!currentMatrix) return;
    const originalText = copyBtn.textContent;
    try {
      const blob = await new Promise((resolve) => qrCanvas.toBlob(resolve, 'image/png'));
      if (!navigator.clipboard || !window.ClipboardItem) {
        throw new Error('Clipboard image copy not supported in this browser.');
      }
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      copyBtn.textContent = 'Copied!';
    } catch (_) {
      copyBtn.textContent = 'Use Download';
    }
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1500);
  });

  // Theme handling
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  const savedTheme = localStorage.getItem('qr-theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('qr-theme', next);
  });

  renderQR();
})();
