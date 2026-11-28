app.controller(
  "RutasTuristicasControlador",
  function (
    $scope,
    $timeout,
    CiudadServicio,
    PaisServicio,
    TipoServicio,
    RutaServicio,
    ParadaServicio,
    MapaServicio,
  ) {
    $scope.ciudades = [];
    $scope.paises = [];
    $scope.tipos = [];
    $scope.rutas = [];
    $scope.paradas = [];

    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;

    $scope.ciudadEditando = null;
    $scope.paisEditando = null;
    $scope.tipoEditando = null;
    $scope.rutaEditando = null;
    $scope.paradaEditando = null;

    $scope.filtro = { texto: "" };
    $scope.mensaje = null;

    let temporizadorMensaje = null;

    const mostrarMensaje = (tipo, texto) => {
      $scope.mensaje = { tipo: tipo, texto: texto };
      $timeout.cancel(temporizadorMensaje);
      temporizadorMensaje = $timeout(() => ($scope.mensaje = null), 4000);
    };

    const alFallar = (texto) => (respuesta) => {
      console.error(texto, respuesta);
      mostrarMensaje("danger", texto);
    };

    $scope.cerrarMensaje = () => ($scope.mensaje = null);

    const normalizar = (texto) =>
      (texto || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

    $scope.filtrarCiudad = (ciudad) => {
      const buscado = normalizar($scope.filtro.texto);
      return (
        normalizar(ciudad.nombre).includes(buscado) ||
        normalizar(ciudad.pais.nombre).includes(buscado)
      );
    };

    const cargarCiudades = () => {
      CiudadServicio.listar().then(
        (respuesta) => ($scope.ciudades = respuesta.data),
        alFallar(
          "No se pudieron cargar las ciudades. Verifique que la API esté corriendo en http://localhost:8080",
        ),
      );
    };

    const cargarPaises = () => {
      PaisServicio.listar().then(
        (respuesta) => ($scope.paises = respuesta.data),
        alFallar("No se pudieron cargar los países"),
      );
    };

    const iniciar = () => {
      cargarCiudades();
      cargarPaises();

      TipoServicio.listar().then(
        (respuesta) => ($scope.tipos = respuesta.data),
        alFallar("No se pudieron cargar los tipos de ruta"),
      );

      $timeout(() => MapaServicio.inicializar("mapa", alHacerClicEnMapa));
    };

    $scope.nuevaCiudad = () => {
      $scope.ciudadEditando = {
        nombre: "",
        idPais: null,
        crearPais: false,
        nuevoPais: "",
        codigoAlfa2: "",
        latitud: null,
        longitud: null,
      };
    };

    $scope.editarCiudad = (ciudad, $event) => {
      $event.stopPropagation();
      $scope.ciudadEditando = {
        id: ciudad.id,
        nombre: ciudad.nombre,
        idPais: ciudad.pais.id,
        crearPais: false,
        nuevoPais: "",
        codigoAlfa2: "",
        latitud: ciudad.latitud,
        longitud: ciudad.longitud,
      };
    };

    $scope.cancelarCiudad = () => ($scope.ciudadEditando = null);

    $scope.guardarCiudad = () => {
      const ciudad = $scope.ciudadEditando;
      const guardarConPais = (idPais) => {
        const datos = {
          nombre: ciudad.nombre,
          idPais: idPais,
          latitud: ciudad.latitud,
          longitud: ciudad.longitud,
        };

        const peticion = ciudad.id
          ? CiudadServicio.modificar(ciudad.id, datos)
          : CiudadServicio.agregar(datos);

        peticion.then(() => {
          mostrarMensaje(
            "success",
            ciudad.id
              ? "Ciudad modificada correctamente"
              : "Ciudad agregada correctamente",
          );
          $scope.ciudadEditando = null;
          cargarCiudades();
        }, alFallar("No se pudo guardar la ciudad"));
      };

      if (ciudad.crearPais) {
        const paisExistente = $scope.paises.find(
          (pais) =>
            normalizar(pais.nombre) === normalizar(ciudad.nuevoPais),
        );

        if (paisExistente) {
          guardarConPais(paisExistente.id);
          return;
        }

        PaisServicio.agregar({
          nombre: ciudad.nuevoPais,
          codigoAlfa2: ciudad.codigoAlfa2,
        }).then((respuesta) => {
          cargarPaises();
          guardarConPais(respuesta.data.id);
        }, alFallar("No se pudo crear el país"));
        return;
      }

      guardarConPais(ciudad.idPais);
    };

    $scope.eliminarCiudad = (ciudad, $event) => {
      $event.stopPropagation();
      if (!confirm(`¿Desea eliminar la ciudad "${ciudad.nombre}"?`)) return;

      CiudadServicio.eliminar(ciudad.id).then((respuesta) => {
        if (respuesta.data !== true) {
          mostrarMensaje("danger", "La API no pudo eliminar la ciudad");
          return;
        }
        mostrarMensaje("success", "Ciudad eliminada correctamente");
        if (
          $scope.ciudadSeleccionada &&
          $scope.ciudadSeleccionada.id === ciudad.id
        ) {
          $scope.ciudadSeleccionada = null;
          $scope.rutaSeleccionada = null;
          $scope.rutas = [];
          $scope.paradas = [];
          $scope.cancelarRuta();
          $scope.cancelarParada();
        }
        if ($scope.ciudadEditando && $scope.ciudadEditando.id === ciudad.id) {
          $scope.cancelarCiudad();
        }
        cargarCiudades();
      }, alFallar("No se pudo eliminar la ciudad"));
    };

    $scope.nuevoPais = () => {
      $scope.paisEditando = { nombre: "", codigoAlfa2: "" };
    };

    $scope.editarPais = (pais) => {
      $scope.paisEditando = {
        id: pais.id,
        nombre: pais.nombre,
        codigoAlfa2: pais.codigoAlfa2,
      };
    };

    $scope.cancelarPais = () => ($scope.paisEditando = null);

    $scope.guardarPais = () => {
      const pais = $scope.paisEditando;
      const datos = {
        nombre: pais.nombre,
        codigoAlfa2: pais.codigoAlfa2,
      };
      const peticion = pais.id
        ? PaisServicio.modificar(pais.id, datos)
        : PaisServicio.agregar(datos);

      peticion.then(() => {
        mostrarMensaje(
          "success",
          pais.id
            ? "País modificado correctamente"
            : "País agregado correctamente",
        );
        $scope.paisEditando = null;
        cargarPaises();
      }, alFallar("No se pudo guardar el país"));
    };

    $scope.eliminarPais = (pais) => {
      if (!confirm(`¿Desea eliminar el país "${pais.nombre}"?`)) return;

      PaisServicio.eliminar(pais.id).then((respuesta) => {
        if (respuesta.data !== true) {
          mostrarMensaje("danger", "La API no pudo eliminar el país");
          return;
        }
        mostrarMensaje("success", "País eliminado correctamente");
        if ($scope.paisEditando && $scope.paisEditando.id === pais.id) {
          $scope.cancelarPais();
        }
        cargarPaises();
      }, alFallar("No se pudo eliminar el país"));
    };

    $scope.nuevoTipo = () => {
      $scope.tipoEditando = { nombre: "" };
    };

    $scope.editarTipo = (tipo) => {
      $scope.tipoEditando = { id: tipo.id, nombre: tipo.nombre };
    };

    $scope.cancelarTipo = () => ($scope.tipoEditando = null);

    $scope.guardarTipo = () => {
      const tipo = $scope.tipoEditando;
      const peticion = tipo.id
        ? TipoServicio.modificar(tipo.id, { nombre: tipo.nombre })
        : TipoServicio.agregar({ nombre: tipo.nombre });

      peticion.then(() => {
        mostrarMensaje(
          "success",
          tipo.id
            ? "Tipo modificado correctamente"
            : "Tipo agregado correctamente",
        );
        $scope.tipoEditando = null;
        TipoServicio.listar().then(
          (respuesta) => ($scope.tipos = respuesta.data),
          alFallar("No se pudieron cargar los tipos de ruta"),
        );
      }, alFallar("No se pudo guardar el tipo"));
    };

    $scope.eliminarTipo = (tipo) => {
      if (!confirm(`¿Desea eliminar el tipo "${tipo.nombre}"?`)) return;

      TipoServicio.eliminar(tipo.id).then((respuesta) => {
        if (respuesta.data !== true) {
          mostrarMensaje("danger", "La API no pudo eliminar el tipo");
          return;
        }
        mostrarMensaje("success", "Tipo eliminado correctamente");
        if ($scope.tipoEditando && $scope.tipoEditando.id === tipo.id) {
          $scope.cancelarTipo();
        }
        TipoServicio.listar().then(
          (respuesta) => ($scope.tipos = respuesta.data),
          alFallar("No se pudieron cargar los tipos de ruta"),
        );
      }, alFallar("No se pudo eliminar el tipo"));
    };

    $scope.seleccionarCiudad = (ciudad) => {
      $scope.ciudadSeleccionada = ciudad;
      $scope.rutaSeleccionada = null;
      $scope.rutas = [];
      $scope.paradas = [];
      $scope.cancelarRuta();
      $scope.cancelarParada();
      MapaServicio.centrarEnCiudad(ciudad);
      cargarRutas();
    };

    const cargarRutas = () => {
      const idCiudad = $scope.ciudadSeleccionada.id;

      RutaServicio.listarPorCiudad(idCiudad).then((respuesta) => {
        if (
          !$scope.ciudadSeleccionada ||
          $scope.ciudadSeleccionada.id !== idCiudad
        )
          return;

        $scope.rutas = respuesta.data;

        if ($scope.rutaSeleccionada) {
          $scope.rutaSeleccionada =
            $scope.rutas.find((r) => r.id === $scope.rutaSeleccionada.id) ||
            null;
        }
      }, alFallar("No se pudieron cargar las rutas de la ciudad"));
    };

    $scope.seleccionarRuta = (ruta) => {
      $scope.rutaSeleccionada = ruta;
      $scope.paradas = [];
      $scope.cancelarParada();
      cargarParadas();
    };

    $scope.nuevaRuta = () => {
      $scope.rutaEditando = { nombre: "", idtipo: null, descripcion: "" };
    };

    $scope.editarRuta = (ruta, $event) => {
      $event.stopPropagation();
      $scope.rutaEditando = {
        id: ruta.id,
        nombre: ruta.nombre,
        idtipo: ruta.tipo.id,
        descripcion: ruta.descripcion,
      };
    };

    $scope.cancelarRuta = () => ($scope.rutaEditando = null);

    $scope.guardarRuta = () => {
      const ruta = $scope.rutaEditando;

      const datos = {
        nombre: ruta.nombre,
        idciudad: $scope.ciudadSeleccionada.id,
        idtipo: ruta.idtipo,
        descripcion: ruta.descripcion,
      };

      const peticion = ruta.id
        ? RutaServicio.modificar(ruta.id, datos)
        : RutaServicio.agregar(datos);

      peticion.then(() => {
        mostrarMensaje(
          "success",
          ruta.id
            ? "Ruta modificada correctamente"
            : "Ruta agregada correctamente",
        );
        $scope.rutaEditando = null;
        cargarRutas();
      }, alFallar("No se pudo guardar la ruta. Verifique que no exista otra ruta con el mismo nombre en esta ciudad"));
    };

    $scope.eliminarRuta = (ruta, $event) => {
      $event.stopPropagation();
      if (
        !confirm(
          `¿Desea eliminar la ruta "${ruta.nombre}" y todas sus paradas?`,
        )
      )
        return;

      RutaServicio.eliminar(ruta.id).then((respuesta) => {
        if (respuesta.data !== true) {
          mostrarMensaje("danger", "La API no pudo eliminar la ruta");
          return;
        }
        mostrarMensaje("success", "Ruta eliminada correctamente");

        if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === ruta.id) {
          $scope.rutaSeleccionada = null;
          $scope.paradas = [];
          $scope.cancelarParada();
          MapaServicio.centrarEnCiudad($scope.ciudadSeleccionada);
        }
        if ($scope.rutaEditando && $scope.rutaEditando.id === ruta.id) {
          $scope.cancelarRuta();
        }
        cargarRutas();
      }, alFallar("No se pudo eliminar la ruta"));
    };

    const cargarParadas = () => {
      const idRuta = $scope.rutaSeleccionada.id;

      ParadaServicio.listarPorRuta(idRuta).then((respuesta) => {
        if (!$scope.rutaSeleccionada || $scope.rutaSeleccionada.id !== idRuta)
          return;

        $scope.paradas = respuesta.data;
        MapaServicio.dibujarParadas($scope.paradas, $scope.ciudadSeleccionada);
      }, alFallar("No se pudieron cargar las paradas de la ruta"));
    };

    $scope.nuevaParada = () => {
      const siguienteOrden =
        $scope.paradas.length > 0
          ? Math.max(...$scope.paradas.map((p) => p.orden)) + 1
          : 1;

      $scope.paradaEditando = {
        orden: siguienteOrden,
        nombre: "",
        latitud: null,
        longitud: null,
        tiempo: null,
        descripcion: "",
      };
    };

    $scope.editarParada = (parada, $event) => {
      $event.stopPropagation();
      $scope.paradaEditando = {
        id: parada.id,
        orden: parada.orden,
        nombre: parada.nombre,
        latitud: parada.latitud,
        longitud: parada.longitud,
        tiempo: parada.tiempo,
        descripcion: parada.descripcion,
      };
      MapaServicio.marcarSeleccion(parada.latitud, parada.longitud);
    };

    $scope.cancelarParada = () => {
      $scope.paradaEditando = null;
      MapaServicio.limpiarSeleccion();
    };

    $scope.guardarParada = () => {
      const parada = $scope.paradaEditando;

      const datos = {
        orden: parada.orden,
        nombre: parada.nombre,
        idRuta: $scope.rutaSeleccionada.id,
        latitud: parada.latitud,
        longitud: parada.longitud,
        tiempo: parada.tiempo,
        descripcion: parada.descripcion,
      };

      const peticion = parada.id
        ? ParadaServicio.modificar(parada.id, datos)
        : ParadaServicio.agregar(datos);

      peticion.then(() => {
        mostrarMensaje(
          "success",
          parada.id
            ? "Parada modificada correctamente"
            : "Parada agregada correctamente",
        );
        $scope.cancelarParada();
        cargarParadas();
      }, alFallar("No se pudo guardar la parada. Verifique que no exista otra parada con el mismo nombre en esta ruta"));
    };

    $scope.eliminarParada = (parada, $event) => {
      $event.stopPropagation();
      if (!confirm(`¿Desea eliminar la parada "${parada.nombre}"?`)) return;

      ParadaServicio.eliminar(parada.id).then((respuesta) => {
        if (respuesta.data !== true) {
          mostrarMensaje("danger", "La API no pudo eliminar la parada");
          return;
        }
        mostrarMensaje("success", "Parada eliminada correctamente");
        if ($scope.paradaEditando && $scope.paradaEditando.id === parada.id) {
          $scope.cancelarParada();
        }
        cargarParadas();
      }, alFallar("No se pudo eliminar la parada"));
    };

    $scope.verEnMapa = (parada) => MapaServicio.enfocarParada(parada);

    const alHacerClicEnMapa = (latitud, longitud) => {
      if (!$scope.paradaEditando) return;

      $scope.$applyAsync(() => {
        $scope.paradaEditando.latitud = Number(latitud.toFixed(7));
        $scope.paradaEditando.longitud = Number(longitud.toFixed(7));
      });
      MapaServicio.marcarSeleccion(latitud, longitud);
    };

    iniciar();
  },
);
