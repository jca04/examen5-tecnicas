app.service("TipoServicio", function ($http, URL_API) {
  const url = `${URL_API}/tipos`;

  this.listar = () => $http.get(`${url}/`);
  this.agregar = (tipo) => $http.post(`${url}/`, tipo);
  this.modificar = (id, tipo) => $http.put(`${url}/${id}`, tipo);
  this.eliminar = (id) => $http.delete(`${url}/${id}`);
});
