app.service("MapaServicio", function () {
  let mapa = null;
  let capaParadas = null;
  let capaSeleccion = null;

  const escaparHtml = (texto) =>
    String(texto ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  this.inicializar = (idContenedor, alHacerClic) => {
    mapa = L.map(idContenedor).setView([20, 0], 2);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(mapa);

    capaParadas = L.layerGroup().addTo(mapa);
    capaSeleccion = L.layerGroup().addTo(mapa);

    mapa.on("click", (evento) =>
      alHacerClic(evento.latlng.lat, evento.latlng.lng),
    );
  };

  this.centrarEnCiudad = (ciudad) => {
    if (!mapa) return;
    capaParadas.clearLayers();
    capaSeleccion.clearLayers();
    mapa.setView([ciudad.latitud, ciudad.longitud], 12);
  };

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
        iconAnchor: [15, 15],
      });
      L.marker([p.latitud, p.longitud], { icon: icono })
        .bindPopup(
          `<b>${escaparHtml(p.orden)}. ${escaparHtml(p.nombre)}</b><br>${escaparHtml(p.descripcion)}`,
        )
        .addTo(capaParadas);
    });

    L.polyline(puntos, { color: "#0d6efd", weight: 4, dashArray: "8 8" }).addTo(
      capaParadas,
    );
    mapa.fitBounds(L.latLngBounds(puntos), { padding: [40, 40], maxZoom: 16 });
  };

  this.enfocarParada = (parada) => {
    if (!mapa) return;
    mapa.setView([parada.latitud, parada.longitud], 16);
    capaParadas.eachLayer((capa) => {
      if (
        capa.getLatLng &&
        capa.getLatLng().equals([parada.latitud, parada.longitud])
      ) {
        capa.openPopup();
      }
    });
  };

  this.marcarSeleccion = (latitud, longitud) => {
    if (!mapa) return;
    capaSeleccion.clearLayers();
    L.circleMarker([latitud, longitud], {
      radius: 9,
      color: "#dc3545",
      fillOpacity: 0.6,
    })
      .bindTooltip("Nueva ubicación")
      .addTo(capaSeleccion);
  };

  this.limpiarSeleccion = () => {
    if (capaSeleccion) capaSeleccion.clearLayers();
  };
});
