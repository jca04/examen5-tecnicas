app.controller("RutasTuristicasControlador", function ($scope, $timeout,
    CiudadServicio, TipoServicio, RutaServicio, ParadaServicio, MapaServicio) {

    // =====================================================================
    // ESTADO DE LA VISTA
    // =====================================================================
    $scope.ciudades = [];
    $scope.tipos = [];
    $scope.rutas = [];
    $scope.paradas = [];

    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;

    // Objetos que alimentan los formularios. Si valen null el formulario está oculto
    $scope.rutaEditando = null;
    $scope.paradaEditando = null;

    $scope.filtro = { texto: "" };
    $scope.mensaje = null;          // { tipo: "success" | "danger", texto: "..." }

    // =====================================================================
    // UTILIDADES
    // =====================================================================
    let temporizadorMensaje = null;

    const mostrarMensaje = (tipo, texto) => {
        $scope.mensaje = { tipo: tipo, texto: texto };
        $timeout.cancel(temporizadorMensaje);
        temporizadorMensaje = $timeout(() => $scope.mensaje = null, 4000);
    };

    // Devuelve una función para usar como manejador de error de una petición
    const alFallar = (texto) => (respuesta) => {
        console.error(texto, respuesta);
        mostrarMensaje("danger", texto);
    };

    $scope.cerrarMensaje = () => $scope.mensaje = null;

    // Quita tildes y pasa a minúsculas para que "medellin" encuentre "Medellín"
    const normalizar = (texto) => (texto || "").normalize("NFD")
        .replace(/[̀-ͯ]/g, "").toLowerCase();

    // Filtro del buscador de ciudades: busca por nombre de ciudad o de país
    $scope.filtrarCiudad = (ciudad) => {
        const buscado = normalizar($scope.filtro.texto);
        return normalizar(ciudad.nombre).includes(buscado)
            || normalizar(ciudad.pais.nombre).includes(buscado);
    };

    // =====================================================================
    // CARGA INICIAL
    // =====================================================================
    const iniciar = () => {
        CiudadServicio.listar().then(
            (respuesta) => $scope.ciudades = respuesta.data,
            alFallar("No se pudieron cargar las ciudades. Verifique que la API esté corriendo en http://localhost:8080")
        );

        TipoServicio.listar().then(
            (respuesta) => $scope.tipos = respuesta.data,
            alFallar("No se pudieron cargar los tipos de ruta")
        );

        // $timeout espera a que AngularJS termine de pintar el HTML
        // para que el <div id="mapa"> ya exista cuando Leaflet lo busque
        $timeout(() => MapaServicio.inicializar("mapa", alHacerClicEnMapa));
    };

    // =====================================================================
    // CIUDADES
    // =====================================================================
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

    // =====================================================================
    // RUTAS
    // =====================================================================
    const cargarRutas = () => {
        const idCiudad = $scope.ciudadSeleccionada.id;

        RutaServicio.listarPorCiudad(idCiudad).then((respuesta) => {
            // Si el usuario cambió de ciudad mientras llegaba la respuesta, se ignora
            if (!$scope.ciudadSeleccionada || $scope.ciudadSeleccionada.id !== idCiudad) return;

            $scope.rutas = respuesta.data;

            // Si había una ruta seleccionada, se toma su versión actualizada
            if ($scope.rutaSeleccionada) {
                $scope.rutaSeleccionada = $scope.rutas.find((r) => r.id === $scope.rutaSeleccionada.id) || null;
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

    // $event.stopPropagation() evita que el clic en el botón también seleccione la fila
    $scope.editarRuta = (ruta, $event) => {
        $event.stopPropagation();
        $scope.rutaEditando = {
            id: ruta.id,
            nombre: ruta.nombre,
            idtipo: ruta.tipo.id,
            descripcion: ruta.descripcion
        };
    };

    $scope.cancelarRuta = () => $scope.rutaEditando = null;

    $scope.guardarRuta = () => {
        const ruta = $scope.rutaEditando;

        // Los nombres de las propiedades deben ser iguales a los de RutaRequestDto
        const datos = {
            nombre: ruta.nombre,
            idciudad: $scope.ciudadSeleccionada.id,
            idtipo: ruta.idtipo,
            descripcion: ruta.descripcion
        };

        const peticion = ruta.id
            ? RutaServicio.modificar(ruta.id, datos)
            : RutaServicio.agregar(datos);

        peticion.then(() => {
            mostrarMensaje("success", ruta.id ? "Ruta modificada correctamente" : "Ruta agregada correctamente");
            $scope.rutaEditando = null;
            cargarRutas();
        }, alFallar("No se pudo guardar la ruta. Verifique que no exista otra ruta con el mismo nombre en esta ciudad"));
    };

    $scope.eliminarRuta = (ruta, $event) => {
        $event.stopPropagation();
        if (!confirm(`¿Desea eliminar la ruta "${ruta.nombre}" y todas sus paradas?`)) return;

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

    // =====================================================================
    // PARADAS
    // =====================================================================
    const cargarParadas = () => {
        const idRuta = $scope.rutaSeleccionada.id;

        ParadaServicio.listarPorRuta(idRuta).then((respuesta) => {
            if (!$scope.rutaSeleccionada || $scope.rutaSeleccionada.id !== idRuta) return;

            $scope.paradas = respuesta.data;   // la API ya las devuelve ordenadas por "orden"
            MapaServicio.dibujarParadas($scope.paradas, $scope.ciudadSeleccionada);
        }, alFallar("No se pudieron cargar las paradas de la ruta"));
    };

    $scope.nuevaParada = () => {
        // Se sugiere como orden el siguiente número después del mayor existente
        const siguienteOrden = $scope.paradas.length > 0
            ? Math.max(...$scope.paradas.map((p) => p.orden)) + 1
            : 1;

        $scope.paradaEditando = {
            orden: siguienteOrden,
            nombre: "",
            latitud: null,
            longitud: null,
            tiempo: null,
            descripcion: ""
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
            descripcion: parada.descripcion
        };
        MapaServicio.marcarSeleccion(parada.latitud, parada.longitud);
    };

    $scope.cancelarParada = () => {
        $scope.paradaEditando = null;
        MapaServicio.limpiarSeleccion();
    };

    $scope.guardarParada = () => {
        const parada = $scope.paradaEditando;

        // Los nombres de las propiedades deben ser iguales a los de ParadaRequestDto
        const datos = {
            orden: parada.orden,
            nombre: parada.nombre,
            idRuta: $scope.rutaSeleccionada.id,
            latitud: parada.latitud,
            longitud: parada.longitud,
            tiempo: parada.tiempo,
            descripcion: parada.descripcion
        };

        const peticion = parada.id
            ? ParadaServicio.modificar(parada.id, datos)
            : ParadaServicio.agregar(datos);

        peticion.then(() => {
            mostrarMensaje("success", parada.id ? "Parada modificada correctamente" : "Parada agregada correctamente");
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

    // =====================================================================
    // MAPA
    // =====================================================================
    // Si el formulario de parada está abierto, un clic en el mapa llena latitud y longitud.
    // Leaflet no es parte de AngularJS, por eso se usa $applyAsync para refrescar la vista.
    const alHacerClicEnMapa = (latitud, longitud) => {
        if (!$scope.paradaEditando) return;

        $scope.$applyAsync(() => {
            $scope.paradaEditando.latitud = Number(latitud.toFixed(7));
            $scope.paradaEditando.longitud = Number(longitud.toFixed(7));
        });
        MapaServicio.marcarSeleccion(latitud, longitud);
    };

    iniciar();
});
