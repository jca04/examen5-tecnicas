package com.api.rutas.presentacion.controladores;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.api.rutas.aplicacion.servicios.TipoServicio;
import com.api.rutas.dominio.dto.TipoRequestDto;
import com.api.rutas.dominio.entidades.Tipo;

@RestController
@RequestMapping("/api/tipos")
@CrossOrigin(origins = "*")
public class TipoController {

    @Autowired
    private TipoServicio servicio;

    @GetMapping("/")
    public List<Tipo> listar() {
        return servicio.listar();
    }

    @GetMapping("/{id}")
    public Tipo get(@PathVariable int id) {
        return servicio.get(id);
    }

    @PostMapping("/")
    public Tipo agregar(@RequestBody TipoRequestDto tipoDto) {
        return servicio.agregar(tipoDto);
    }

    @PutMapping("/{id}")
    public Tipo modificar(@PathVariable int id, @RequestBody TipoRequestDto tipoDto) {
        return servicio.modificar(id, tipoDto);
    }

    @DeleteMapping("/{id}")
    public boolean eliminar(@PathVariable int id) {
        return servicio.eliminar(id);
    }
}
