// Servicio que consume los endpoints de /api/ciudades
app.service("CiudadServicio", function ($http, URL_API) {

    const url = `${URL_API}/ciudades`;

    // GET /api/ciudades/  -> lista de ciudades (cada una trae su país)
    this.listar = () => $http.get(`${url}/`);
});
