
const CACHE = "deutschcards-v1";

const ARCHIVOS = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./manifest.json",
    "./icon.svg"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE).then(cache => {
            return cache.addAll(ARCHIVOS);
        })
    );

    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(claves => {
            return Promise.all(
                claves
                    .filter(clave =>
                        clave.startsWith("deutschcards-")
                        && clave !== CACHE
                    )
                    .map(clave => caches.delete(clave))
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") return;

    if (!event.request.url.startsWith(
        self.registration.scope
    )) return;

    event.respondWith(
        fetch(event.request)
            .then(respuesta => {

                if (respuesta.ok) {
                    const copia = respuesta.clone();

                    caches.open(CACHE).then(cache => {
                        cache.put(event.request, copia);
                    });
                }

                return respuesta;
            })
            .catch(async () => {

                const guardado = await caches.match(
                    event.request
                );

                if (guardado) return guardado;

                if (event.request.mode === "navigate") {
                    return caches.match("./index.html");
                }

                return Response.error();
            })
    );
});
