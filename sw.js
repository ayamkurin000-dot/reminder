/* Service worker: dibutuhkan Chrome agar aplikasi bisa dipasang, dan menampilkan notifikasi push pengingat. Tidak menyimpan cache apa pun. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(){});

/* Notifikasi push dari server (fungsi kirim-pengingat di Supabase). */
self.addEventListener("push",function(e){
  var d={};
  try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"Pengingat Agenda",{
    body:d.body||"",
    icon:"logo/ikon-192.png",
    badge:"logo/ikon-192.png",
    tag:d.tag||"pengingat",
    data:{url:d.url||"./index.html"}
  }));
});

/* Ketuk notifikasi: fokuskan jendela aplikasi yang sudah terbuka, kalau tidak ada buka yang baru. */
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var u=new URL((e.notification.data&&e.notification.data.url)||"./index.html",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf(self.registration.scope)===0&&"focus" in cs[i])return cs[i].focus()}
    return self.clients.openWindow(u)
  }));
});
