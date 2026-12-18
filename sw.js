
importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDlVgk6XsZ6IyEQxufYDROt0wkNKaySf8g",
  authDomain: "efegarage-bc92c.firebaseapp.com",
  projectId: "efegarage-bc92c",
  storageBucket: "efegarage-bc92c.firebasestorage.app",
  messagingSenderId: "969468383645",
  appId: "1:969468383645:web:ecc1a03ed5bd6d79a71f74"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "EFE GARAGE";
  const options = {
    body: payload.notification?.body || "Yeni bir bildirimin var.",
    icon: "./baswash-ikon/icon-192.png",
    badge: "./baswash-ikon/icon-192.png",
    data: payload.data || {}
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./"));
});
