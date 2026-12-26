// Keeps the whole kingdom on this device after the first visit
if ('serviceWorker' in navigator && /^http/.test(location.protocol)) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(r => { if (had) return r.update(); }).catch(e => console.warn('offline copy', e));
  navigator.serviceWorker.ready.then(() => { if (!had) toast(t('Saved on this device. It now opens without internet.', 'Đã lưu vào máy. Giờ mở được cả khi không có mạng.')); });
  if (had) navigator.serviceWorker.addEventListener('controllerchange', () => toast(t('New things have arrived. Reload to see them.', 'Vương quốc có nội dung mới. Tải lại trang để xem nhé.')));
  navigator.storage?.persist?.().catch(() => {});
}
