// Servicio que encapsula todo el manejo del mapa con Leaflet.
// Así el controlador no necesita saber cómo funciona Leaflet por dentro.
app.service("MapaServicio", function () {

    let mapa = null;            // objeto L.map
    let capaParadas = null;     // grupo con los marcadores y la línea de la ruta
    let capaSeleccion = null;   // grupo con el punto que el usuario marca con un clic

    // Convierte texto a HTML seguro (evita que un nombre con < > rompa el popup)
    const escaparHtml = (texto) => String(texto ?? "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

    // Crea el mapa dentro del <div id="..."> e indica qué hacer cuando se hace clic
    this.inicializar = (idContenedor, alHacerClic) => {
        mapa = L.map(idContenedor).setView([20, 0], 2);

        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(mapa);

        capaParadas = L.layerGroup().addTo(mapa);
        capaSeleccion = L.layerGroup().addTo(mapa);

        mapa.on("click", (evento) => alHacerClic(evento.latlng.lat, evento.latlng.lng));
    };

    // Centra el mapa en una ciudad y borra lo que hubiera dibujado
    this.centrarEnCiudad = (ciudad) => {
        if (!mapa) return;
        capaParadas.clearLayers();
        capaSeleccion.clearLayers();
        mapa.setView([ciudad.latitud, ciudad.longitud], 12);
    };

    // Dibuja las paradas (marcadores numerados) y una línea que las une en orden
    this.dibujarParadas = (paradas, ciudad) => {
        if (!mapa) return;
        capaParadas.clearLayers();
        capaSeleccion.clearLayers();

        if (paradas.length === 0) {
            mapa.setView([ciudad.latitud, ciudad.longitud], 12);
            return;
        }

        const puntos = paradas.map((p) => [p.latitud, p.longitud]);

        paradas.forEach((p) => {
            const icono = L.divIcon({
                className: "",
                html: `<div class="marcador-parada">${escaparHtml(p.orden)}</div>`,
                iconSize: [30, 30],
                iconAnchor: [15, 15]
            });
            L.marker([p.latitud, p.longitud], { icon: icono })
                .bindPopup(`<b>${escaparHtml(p.orden)}. ${escaparHtml(p.nombre)}</b><br>${escaparHtml(p.descripcion)}`)
                .addTo(capaParadas);
        });

        L.polyline(puntos, { color: "#0d6efd", weight: 4, dashArray: "8 8" }).addTo(capaParadas);
        mapa.fitBounds(L.latLngBounds(puntos), { padding: [40, 40], maxZoom: 16 });
    };

    // Acerca el mapa a una parada y abre su popup
    this.enfocarParada = (parada) => {
        if (!mapa) return;
        mapa.setView([parada.latitud, parada.longitud], 16);
        capaParadas.eachLayer((capa) => {
            if (capa.getLatLng && capa.getLatLng().equals([parada.latitud, parada.longitud])) {
                capa.openPopup();
            }
        });
    };

    // Muestra un punto temporal donde el usuario hizo clic (al crear o editar una parada)
    this.marcarSeleccion = (latitud, longitud) => {
        if (!mapa) return;
        capaSeleccion.clearLayers();
        L.circleMarker([latitud, longitud], { radius: 9, color: "#dc3545", fillOpacity: 0.6 })
            .bindTooltip("Nueva ubicación").addTo(capaSeleccion);
    };

    this.limpiarSeleccion = () => {
        if (capaSeleccion) capaSeleccion.clearLayers();
    };
});
