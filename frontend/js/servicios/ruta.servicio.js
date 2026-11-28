// Servicio que consume los endpoints de /api/rutas
app.service("RutaServicio", function ($http, URL_API) {

    const url = `${URL_API}/rutas`;

    // GET /api/rutas/ciudad/{idCiudad}  -> rutas de una ciudad
    this.listarPorCiudad = (idCiudad) => $http.get(`${url}/ciudad/${idCiudad}`);

    // POST /api/rutas/  -> body: { nombre, idciudad, idtipo, descripcion }
    this.agregar = (ruta) => $http.post(`${url}/`, ruta);

    // PUT /api/rutas/{id}  -> mismo body que agregar
    this.modificar = (id, ruta) => $http.put(`${url}/${id}`, ruta);

    // DELETE /api/rutas/{id}  -> la API responde true o false
    this.eliminar = (id) => $http.delete(`${url}/${id}`);
});
