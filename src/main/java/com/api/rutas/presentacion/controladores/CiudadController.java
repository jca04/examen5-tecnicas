package com.api.rutas.presentacion.controladores;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.api.rutas.aplicacion.servicios.CiudadServicio;
import com.api.rutas.dominio.dto.CiudadRequestDto;
import com.api.rutas.dominio.entidades.Ciudad;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/ciudades")
@CrossOrigin(origins = "*")
public class CiudadController {

    @Autowired
    private CiudadServicio ciudadServicio;

    @GetMapping(value = "/")
    public List<Ciudad> listar() {
        return ciudadServicio.listar();
    }

    @GetMapping("/{id}")
    public Ciudad get(@PathVariable int id) {
        return ciudadServicio.obtenerCiudadPorId(id);
    }

    @PostMapping("/")
    public Ciudad guardarCiudad(@RequestBody CiudadRequestDto ciudad) {
        return ciudadServicio.guardarCiudad(ciudad);
    }

    @PutMapping(value = "/{id}")
    public Ciudad modificar(@PathVariable int id, @RequestBody CiudadRequestDto ciudad) {
        return ciudadServicio.actualizarCiudad(id, ciudad);
    }

    @DeleteMapping(value = "/{id}")
    public boolean eliminar(@PathVariable int id) {
        return ciudadServicio.eliminarCiudad(id);
    }

}
