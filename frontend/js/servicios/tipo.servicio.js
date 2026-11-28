// Servicio que consume los endpoints de /api/tipos
// Se usa para llenar la lista desplegable "Tipo" del formulario de rutas
app.service("TipoServicio", function ($http, URL_API) {

    const url = `${URL_API}/tipos`;

    // GET /api/tipos/
    this.listar = () => $http.get(`${url}/`);
});
