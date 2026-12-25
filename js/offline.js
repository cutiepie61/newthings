// Keeps the whole kingdom on this device after the first visit
if ('serviceWorker' in navigator && /^http/.test(location.protocol)) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('offline copy', e));
  navigator.serviceWorker.ready.then(() => { if (!had) toast(t('Saved on this device. It now opens without internet.', 'Đã lưu vào máy. Giờ mở được cả khi không có mạng.')); });
  navigator.storage?.persist?.().catch(() => {});
}
