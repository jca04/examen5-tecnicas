package com.api.rutas.presentacion.controladores;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.api.rutas.aplicacion.servicios.PaisServicio;
import com.api.rutas.dominio.dto.PaisRequestDto;
import com.api.rutas.dominio.entidades.Pais;

@RestController
@RequestMapping("/api/paises")
@CrossOrigin(origins = "*")
public class PaisController {

    @Autowired
    private PaisServicio servicio;

    @GetMapping("/")
    public List<Pais> listar() {
        return servicio.listar();
    }

    @GetMapping("/{id}")
    public Pais get(@PathVariable int id) {
        return servicio.get(id);
    }

    @PostMapping("/")
    public Pais agregar(@RequestBody PaisRequestDto pais) {
        return servicio.agregar(pais);
    }

    @PutMapping("/{id}")
    public Pais modificar(@PathVariable int id, @RequestBody PaisRequestDto pais) {
        return servicio.modificar(id, pais);
    }

    @DeleteMapping("/{id}")
    public boolean eliminar(@PathVariable int id) {
        return servicio.eliminar(id);
    }
}
