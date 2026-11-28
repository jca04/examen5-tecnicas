app.service("PaisServicio", function ($http, URL_API) {
  const url = `${URL_API}/paises`;
  this.listar = () => $http.get(`${url}/`);
  this.agregar = (pais) => $http.post(`${url}/`, pais);
  this.modificar = (id, pais) => $http.put(`${url}/${id}`, pais);
  this.eliminar = (id) => $http.delete(`${url}/${id}`);
});
