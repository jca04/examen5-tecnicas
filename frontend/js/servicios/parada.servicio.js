// Servicio que consume los endpoints de /api/paradas
app.service("ParadaServicio", function ($http, URL_API) {

    const url = `${URL_API}/paradas`;

    // GET /api/paradas/ruta/{idRuta}  -> paradas de una ruta, ordenadas por "orden"
    this.listarPorRuta = (idRuta) => $http.get(`${url}/ruta/${idRuta}`);

    // POST /api/paradas/
    // body: { orden, nombre, idRuta, latitud, longitud, tiempo, descripcion }
    this.agregar = (parada) => $http.post(`${url}/`, parada);

    // PUT /api/paradas/{id}  -> mismo body que agregar
    this.modificar = (id, parada) => $http.put(`${url}/${id}`, parada);

    // DELETE /api/paradas/{id}  -> la API responde true o false
    this.eliminar = (id) => $http.delete(`${url}/${id}`);
});
