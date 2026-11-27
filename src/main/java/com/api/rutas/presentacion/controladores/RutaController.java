package com.api.rutas.presentacion.controladores;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.api.rutas.aplicacion.servicios.RutaServicio;
import com.api.rutas.dominio.dto.RutaRequestDto;
import com.api.rutas.dominio.entidades.Ruta;

@RestController
@RequestMapping("/api/rutas")
@CrossOrigin(origins = "*")
public class RutaController {

    @Autowired
    private RutaServicio servicio;

    @GetMapping("/")
    public List<Ruta> listar() {
        return servicio.listar();
    }

    @GetMapping("/{id}")
    public Ruta get(@PathVariable int id) {
        return servicio.get(id);
    }

    @GetMapping("/ciudad/{idCiudad}")
    public List<Ruta> listarCiudad(@PathVariable int idCiudad) {
        return servicio.listarCiudad(idCiudad);
    }

    @PostMapping("/")
    public Ruta agregar(@RequestBody RutaRequestDto ruta) {
        return servicio.agregar(ruta);
    }

    @PutMapping("/{id}")
    public Ruta modificar(
            @PathVariable int id,
            @RequestBody RutaRequestDto ruta) {
        return servicio.modificar(id, ruta);
    }

    @DeleteMapping("/{id}")
    public boolean eliminar(@PathVariable int id) {
        return servicio.eliminar(id);
    }
}
