package com.api.rutas.presentacion.controladores;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.api.rutas.aplicacion.servicios.ParadaServicio;
import com.api.rutas.dominio.dto.ParadaRequestDto;
import com.api.rutas.dominio.entidades.Parada;

@RestController
@RequestMapping("/api/paradas")
@CrossOrigin(origins = "*")
public class ParadaController {

    @Autowired
    private ParadaServicio servicio;

    @GetMapping("/")
    public List<Parada> listar() {
        return servicio.listar();
    }

    @GetMapping("/{id}")
    public Parada get(@PathVariable int id) {
        return servicio.get(id);
    }

    @GetMapping("/ruta/{idRuta}")
    public List<Parada> listarRuta(@PathVariable int idRuta) {
        return servicio.listarRuta(idRuta);
    }

    @PostMapping("/")
    public Parada agregar(@RequestBody ParadaRequestDto paradaDto) {
        return servicio.agregar(paradaDto);
    }

    @PutMapping("/{id}")
    public Parada modificar(@PathVariable int id, @RequestBody ParadaRequestDto paradaDto) {
        return servicio.modificar(id, paradaDto);
    }

    @DeleteMapping("/{id}")
    public boolean eliminar(@PathVariable int id) {
        return servicio.eliminar(id);
    }
}
