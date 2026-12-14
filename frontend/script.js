let workerLoaded = false;

async function registerWorker() {
  if (!('serviceWorker' in navigator)) {
    throw new Error('Service Workers not supported');
  }
  const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/service/' });
  await navigator.serviceWorker.ready;
  workerLoaded = true;
  return reg;
}

function prependHttps(url) {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return 'https://' + url;
  }
  return url;
}

function isUrl(val = "") {
  const urlPattern = /^(http(s)?:\/\/)?([\w-]+\.)+[\w]{2,}(\/.*)?$/;
  return urlPattern.test(val);
}

document.addEventListener('DOMContentLoaded', async () => {
  const status = document.getElementById('status');
  try {
    status.textContent = 'Registering service worker...';
    await registerWorker();
    status.textContent = 'Ready';
  } catch (e) {
    status.textContent = 'SW error: ' + e.message;
    console.error(e);
  }
});

document.getElementById('proxy-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = document.getElementById('url-input').value.trim();
  const status = document.getElementById('status');

  if (!workerLoaded) {
    status.textContent = 'Waiting for service worker...';
    try { await registerWorker(); } catch { return; }
  }

  const url = isUrl(input) ? prependHttps(input) : `https://www.google.com/search?q=${encodeURIComponent(input)}`;
  status.textContent = 'Connecting...';
  // Dynamic routes via the prefix defined in config (usually /service/)
  location.href = `/service/${encodeURIComponent(url)}`;
});
