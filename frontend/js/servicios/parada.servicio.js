app.service("ParadaServicio", function ($http, URL_API) {
  const url = `${URL_API}/paradas`;

  this.listarPorRuta = (idRuta) => $http.get(`${url}/ruta/${idRuta}`);

  this.agregar = (parada) => $http.post(`${url}/`, parada);

  this.modificar = (id, parada) => $http.put(`${url}/${id}`, parada);

  this.eliminar = (id) => $http.delete(`${url}/${id}`);
});
