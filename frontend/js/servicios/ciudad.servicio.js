app.service("CiudadServicio", function ($http, URL_API) {
  const url = `${URL_API}/ciudades`;
  this.listar = () => $http.get(`${url}/`);
  this.agregar = (ciudad) => $http.post(`${url}/`, ciudad);
  this.modificar = (id, ciudad) => $http.put(`${url}/${id}`, ciudad);
  this.eliminar = (id) => $http.delete(`${url}/${id}`);
});
