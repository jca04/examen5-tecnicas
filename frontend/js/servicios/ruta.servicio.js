app.service("RutaServicio", function ($http, URL_API) {
  const url = `${URL_API}/rutas`;

  this.listarPorCiudad = (idCiudad) => $http.get(`${url}/ciudad/${idCiudad}`);

  this.agregar = (ruta) => $http.post(`${url}/`, ruta);

  this.modificar = (id, ruta) => $http.put(`${url}/${id}`, ruta);

  this.eliminar = (id) => $http.delete(`${url}/${id}`);
});
