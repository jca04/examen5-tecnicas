package com.api.rutas.aplicacion.servicios;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.api.rutas.dominio.dto.RutaRequestDto;
import com.api.rutas.dominio.entidades.Ciudad;
import com.api.rutas.dominio.entidades.Ruta;
import com.api.rutas.dominio.entidades.Tipo;
import com.api.rutas.infraestructura.ICiudadRepositorio;
import com.api.rutas.infraestructura.IParadaRepositorio;
import com.api.rutas.infraestructura.IRutaRepositorio;
import com.api.rutas.infraestructura.ITipoRepositorio;

@Service
public class RutaServicio {

    @Autowired
    private IRutaRepositorio repositorio;

    @Autowired
    private ICiudadRepositorio ciudadRepositorio;

    @Autowired
    private ITipoRepositorio tipoRepositorio;

    @Autowired
    private IParadaRepositorio paradaRepositorio;

    public List<Ruta> listar() {
        return repositorio.findAll(Sort.by(Sort.Direction.ASC, "nombre"));
    }

    public List<Ruta> listarCiudad(int idCiudad) {
        return repositorio.findByCiudadId(idCiudad);
    }

    public Ruta get(int id) {
        return repositorio.findById(id).orElse(null);
    }

    public Ruta agregar(RutaRequestDto rutaDto) {
        Ciudad ciudad = ciudadRepositorio.findById(rutaDto.getIdciudad())
                .orElseThrow(
                        () -> new RuntimeException("No se encontró la ciudad con el id: " + rutaDto.getIdciudad()));

        Tipo tipo = tipoRepositorio.findById(rutaDto.getIdtipo())
                .orElseThrow(() -> new RuntimeException("No se encontró el tipo con el id: " + rutaDto.getIdtipo()));

        Ruta nuevaRuta = new Ruta();
        nuevaRuta.setNombre(rutaDto.getNombre());
        nuevaRuta.setDescripcion(rutaDto.getDescripcion());
        nuevaRuta.setCiudad(ciudad);
        nuevaRuta.setTipo(tipo);
        return repositorio.save(nuevaRuta);
    }

    public Ruta modificar(int id, RutaRequestDto ruta) {
        Ruta rutaExistente = repositorio.findById(id)
                .orElseThrow(() -> new RuntimeException("No se encontró la ruta con el id: " + id));

        rutaExistente.setNombre(ruta.getNombre());
        rutaExistente.setDescripcion(ruta.getDescripcion());

        if (ruta.getIdciudad() != null) {
            Ciudad ciudad = ciudadRepositorio.findById(ruta.getIdciudad())
                    .orElseThrow(
                            () -> new RuntimeException("No se encontró la ciudad con el id: " + ruta.getIdciudad()));

            rutaExistente.setCiudad(ciudad);
        }

        if (ruta.getIdtipo() != null) {
            Tipo tipo = tipoRepositorio.findById(ruta.getIdtipo())
                    .orElseThrow(() -> new RuntimeException("No se encontró el tipo con el id: " + ruta.getIdtipo()));
            rutaExistente.setTipo(tipo);
        }

        return repositorio.save(rutaExistente);
    }

    @Transactional
    public boolean eliminar(int id) {
        try {
            // Primero se eliminan las paradas de la ruta para no violar la llave foránea
            paradaRepositorio.deleteByRutaId(id);
            repositorio.deleteById(id);
            return true;
        } catch (Exception ex) {
            return false;
        }
    }
}
