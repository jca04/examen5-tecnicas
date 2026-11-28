// Módulo principal de la aplicación AngularJS.
// El nombre debe coincidir con el atributo ng-app del archivo index.html
var app = angular.module("RutasTuristicasApp", []);

// URL base de la API REST (proyecto Spring Boot).
// Si la API corre en otro puerto o servidor, solo se cambia aquí.
app.constant("URL_API", "http://localhost:8080/api");
