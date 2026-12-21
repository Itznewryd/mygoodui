// the web island moved to web/: this one only removes its old copy from phones that had opened it here
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.delete('island-1').then(() => self.registration.unregister())));
